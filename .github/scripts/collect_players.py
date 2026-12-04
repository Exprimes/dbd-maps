"""Ajoute les appareils vus sur les relais ntfy (PC + mobile) à players.json.

ntfy ne garde les messages que quelques heures : ce script, lancé toutes les 15 min
par GitHub Actions, garde la liste complète des appareils depuis toujours.
Format identique au cache de l'admin : [{"ClientId", "Version", "Os", "Timestamp", "FirstSeen", "DaysActive", "LastDay"}].
FirstSeen = 0 : appareil déjà connu avant le début de ce suivi (04/12/2026), date réelle inconnue.
DaysActive : nombre de jours différents (heure de Paris) où l'appareil a utilisé le logiciel depuis ce suivi.
"""
import json
import re
import sys
import urllib.request
from datetime import datetime, timezone

try:
    from zoneinfo import ZoneInfo
    PARIS = ZoneInfo("Europe/Paris")
except Exception:  # pas de base de fuseaux : on compte les jours en UTC
    PARIS = timezone.utc

SERVERS = ["https://ntfy.tedomum.fr/", "https://ntfy.envs.net/", "https://ntfy.adminforge.de/"]
TOPICS = ["dbdmaps731-ACTIVE_USERS", "dbdmaps731-ACTIVE_USERS_MOB"]
# Les topics ntfy sont publics : on ne garde que des valeurs au format attendu, et on plafonne la taille.
FIELD = re.compile(r"^[A-Za-z0-9._\-]{1,64}$")
MAX_DEVICES = 50000


def parse(text, server_time):
    parts = [p.strip() for p in (text or "").split(":")]
    if len(parts) < 2 or not FIELD.match(parts[0]) or not FIELD.match(parts[1]):
        return None
    os_name = parts[2] if len(parts) >= 3 and FIELD.match(parts[2]) else "win"
    # Heure du serveur ntfy et non celle envoyée par le client, qui peut être fausse.
    return {"ClientId": parts[0], "Version": parts[1], "Os": os_name, "Timestamp": int(server_time)}


def fetch(server, topic):
    req = urllib.request.Request(f"{server}{topic}/json?poll=1&since=all", headers={"User-Agent": "dbdmaps-players"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        for line in resp.read().decode("utf-8").splitlines():
            try:
                ev = json.loads(line)
            except ValueError:
                continue
            if ev.get("event") == "message":
                yield parse(ev.get("message"), ev.get("time", 0))


def day_of(ts):
    return datetime.fromtimestamp(ts, PARIS).strftime("%Y-%m-%d")


def load(devices, entry):
    """Appareil lu dans players.json (anciennes entrées sans FirstSeen/DaysActive/LastDay)."""
    entry.setdefault("FirstSeen", 0)
    entry.setdefault("DaysActive", 0)
    entry.setdefault("LastDay", "")
    devices[entry["ClientId"].lower()] = entry


def apply(devices, msg):
    """Connexion lue sur ntfy. Les messages doivent arriver du plus ancien au plus récent :
    ntfy renvoie les mêmes à chaque passage, un jour déjà compté (<= LastDay) ne l'est pas deux fois."""
    key = msg["ClientId"].lower()
    day = day_of(msg["Timestamp"])
    old = devices.get(key)
    if old is None:
        if len(devices) < MAX_DEVICES:
            devices[key] = dict(msg, FirstSeen=msg["Timestamp"], DaysActive=1, LastDay=day)
        return
    if day > old["LastDay"]:
        old["DaysActive"] += 1
        old["LastDay"] = day
    if msg["Timestamp"] > old["Timestamp"]:
        old.update(Version=msg["Version"], Os=msg["Os"], Timestamp=msg["Timestamp"])


def main(path):
    try:
        with open(path, encoding="utf-8") as f:
            existing = json.load(f)
    except FileNotFoundError:
        existing = []
    devices = {}
    for e in existing:
        load(devices, e)

    messages = []
    reached = 0
    for server in SERVERS:
        for topic in TOPICS:
            try:
                messages.extend(m for m in fetch(server, topic) if m)
                reached += 1
            except Exception as ex:  # un serveur en panne ne doit pas bloquer les autres
                print(f"::warning::{server}{topic} : {ex}")
    if reached == 0:
        sys.exit("Aucun serveur ntfy joignable, players.json non modifié.")
    for m in sorted(messages, key=lambda m: m["Timestamp"]):
        apply(devices, m)

    out = sorted(devices.values(), key=lambda e: e["Timestamp"], reverse=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=1)
    print(f"{len(existing)} -> {len(out)} appareils")


if __name__ == "__main__":
    assert parse("PC-abc12:2.2.1.0:win:1700000000", 5) == {"ClientId": "PC-abc12", "Version": "2.2.1.0", "Os": "win", "Timestamp": 5}
    assert parse("x", 5) is None and parse("bad id!:1.0", 5) is None
    d = {}
    load(d, {"ClientId": "PC-OLD", "Version": "1", "Os": "win", "Timestamp": 100})
    day1, day2 = 1764864000, 1764864000 + 86400  # deux jours différents
    for ts in (day1, day1 + 60, day1, day2):  # mêmes messages relus + un nouveau jour
        apply(d, {"ClientId": "PC-NEW", "Version": "2", "Os": "win", "Timestamp": ts})
    apply(d, {"ClientId": "PC-OLD", "Version": "2", "Os": "win", "Timestamp": day1})
    assert d["pc-new"]["FirstSeen"] == day1 and d["pc-new"]["DaysActive"] == 2 and d["pc-new"]["Timestamp"] == day2
    assert d["pc-old"]["FirstSeen"] == 0 and d["pc-old"]["DaysActive"] == 1 and d["pc-old"]["Version"] == "2"
    main(sys.argv[1])
