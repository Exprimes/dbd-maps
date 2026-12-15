// ==========================================================================
// OMNI Multi-Language System (i18n: FR / EN)
// ==========================================================================

const OMNI_TRANSLATIONS = {
  fr: {
    // Nav & General
    "nav.home": "Accueil",
    "nav.software": "Nos Logiciels",
    "nav.discord": "Discord",
    "nav.btn_software": "NOS LOGICIELS",
    "nav.btn_discord": "DISCORD",

    // Index - Hero
    "index.tag": "OMNI SUITE • CRÉATIONS LOGICIELLES INDÉPENDANTES",
    "index.hero_title_sub": "L'excellence logicielle. Sans compromis.",
    "index.hero_desc": "Des outils interactifs puissants taillés pour les joueurs et les utilisateurs Windows : compagnons tactiques immersifs, utilitaires système ultra-légers et zéro artifice.",
    "cat.dbd_desc": "DBDMapsOmni, DBD Winstreak et filtres ReShade",
    "cat.pc": "Outils PC",
    "cat.pc_desc": "OmniShield, OmniVencord, Uninstaller",
    "index.cta_software": "NOS LOGICIELS",
    "index.cta_discord": "REJOINDRE LE DISCORD",

    // Index - 3 Pillars
    "index.pillar1_tag": "01 // PERFORMANCE",
    "index.pillar1_title": "Développé en Natif",
    "index.pillar1_desc": "Applications légères pour Windows sans surconsommation de mémoire ni bloatware.",

    "index.pillar2_tag": "02 // INDÉPENDANCE",
    "index.pillar2_title": "Créations Autonomes",
    "index.pillar2_desc": "Compagnons tactiques et utilitaires système conçus avec passion pour la communauté.",

    "index.pillar3_tag": "03 // SÉCURITÉ",
    "index.pillar3_title": "100% Sûr & Transparent",
    "index.pillar3_desc": "Aucune injection de code risquée, respect total des jeux et des utilisateurs.",

    // Logiciels - Header
    "software.tag": "CATALOGUE OFFICIEL DES LOGICIELS OMNI",
    "software.title": "Nos Logiciels & Outils",
    "software.desc": "Explorez l'ensemble de notre suite indépendante : compagnons de jeu officiels, outils in-game transparents et utilitaires système pour Windows.",

    // Logiciels - Media Tabs & Preview
    "software.tab_video": "▶ Vidéo Démo (v2)",
    "software.tab_image": "📸 Capture d'Écran HD",
    "software.zoom_btn": "Agrandir en 2K",
    "software.video_desc": "Vidéo de présentation officielle avec musique & aperçu en direct de l'overlay transparent.",
    "software.label_video": "Démonstration en Jeu",
    "software.label_image": "Capture d'Écran Officielle 2K",

    // DBDMapsOmni Card
    "dbd.tag": "Gaming Companion",
    "dbd.desc": "Le compagnon officiel Dead by Daylight. Affichez les 44 cartes HD officielles en surimpression transparente directe pendant votre partie ou utilisez le lobby d'équipe synchronisé sur mobile.",
    "dbd.feat1": "44 Cartes HD avec repérages & callouts 1 à 12",
    "dbd.feat2": "Transparence réglable & Clic à travers le jeu",
    "dbd.feat3": "100% Léger, 0% drop de FPS & sans risque EAC",
    "dbd.dl_title": "⬇ Télécharger selon votre appareil :",
    "dbd.btn_win_sub": "Overlay transparent in-game",
    "dbd.btn_apk_title": "Android (.APK)",
    "dbd.btn_apk_sub": "Nouvelle appli : désinstallez « DBD MAP » avant",
    "dbd.btn_ios_title": "iPhone & iPad (iOS)",
    "dbd.btn_ios_sub": "Installer via Safari (PWA)",
    "dbd.btn_web_title": "Lancer la Web App",
    "dbd.btn_web_sub": "Sur navigateur / 2nd écran",

    // OmniShield Card & Modal
    "omnishield.tab_video": "▶ Vidéo de Présentation",
    "omnishield.tag": "Extension Web • Chrome / Brave / Edge",
    "omnishield.status": "v1.7.3 Disponible",
    "dbd.status": "v2.2.7 Disponible",
    "omnishield.title": "OmniShield AdBlocker",
    "omnishield.desc": "Le bloqueur ultime pour YouTube et Twitch. Saut automatique des publicités YouTube à vitesse x16, contournement total des publicités Twitch via le moteur VAFT (v37.0.0) pour continuer le live sans coupure ni écran noir, et amplificateur audio jusqu'à 300%.",
    "omnishield.feat1": "Twitch VAFT : contournement des pubs sans coupure de flux",
    "omnishield.feat2": "Saut automatique x16 & anti-détection YouTube",
    "omnishield.feat3": "Suppression des bannières verticales Twitch (SDA)",
    "omnishield.feat4": "Mode inconnu Twitch, bloqueur de popups & Boost de volume jusqu'à 300%",
    "omnishield.dl_btn": "Télécharger OmniShield (.zip)",
    "omnishield.guide_btn": "📖 Guide d'installation (30 sec)",
    "omnishield.modal_title": "Comment installer OmniShield",
    "omnishield.modal_sub": "Installation facile sur Google Chrome, Brave, Edge & Opera",
    "omnishield.modal_step1": "Téléchargez et extrayez le fichier <strong>OmniShield.zip</strong> dans un dossier de votre choix.",
    "omnishield.modal_step2": "Ouvrez votre navigateur et rendez-vous sur <strong>chrome://extensions/</strong> (ou <strong>edge://extensions/</strong> / <strong>brave://extensions/</strong>).",
    "omnishield.modal_step3": "Activez le bouton <strong>« Mode développeur »</strong> situé en haut à droite.",
    "omnishield.modal_step4": "Cliquez sur <strong>« Charger l'extension non empaquetée »</strong> en haut à gauche et sélectionnez le dossier extrait.",
    "omnishield.modal_ready": "🎉 C'est tout ! L'extension est active et bloque immédiatement les pubs sur YouTube et Twitch.",
    "omnishield.modal_dl_now": "Télécharger le .ZIP maintenant",
    "omnishield.modal_close": "Fermer",

    // OMNI Uninstaller Card
    "unin.tag": "Utilitaire Windows",
    "unin.status": "En développement",
    "unin.desc": "Le nettoyeur et désinstallateur radical pour votre PC. Supprimez définitivement les logiciels impossibles à désinstaller, éradiquez les résidus de clés dans le registre et gardez un Windows ultra-rapide.",
    "unin.mockup_title": "OMNI Uninstaller Pro",
    "unin.mockup_badge": "NETTOYAGE PROFOND",
    "unin.mockup_search": "⚡ Recherche d'applications & fichiers résiduels...",
    "unin.mockup_force": "FORCAGE ACTIF",
    "unin.mockup_item1_title": "Logiciel Récalcitrant Exemple",
    "unin.mockup_item1_sub": "32 clés de registre orphelines • 2.1 Go libérables",
    "unin.mockup_item1_btn": "Désinstaller & Purger",
    "unin.mockup_item2_title": "Ancien Antivirus Résiduel",
    "unin.mockup_item2_sub": "Processus bloqué en arrière-plan détecté",
    "unin.mockup_item2_btn": "Suppression Forcée",
    "unin.feat1": "Désinstallation forcée des programmes corrompus",
    "unin.feat2": "Nettoyage profond sans toucher aux fichiers système",
    "unin.feat3": "Zéro pub, zéro abonnement, légèreté absolue",
    "unin.beta_btn": "BÊTA PRIVÉE BIENTÔT DISPONIBLE",

    // OmniVencord
    "ovc.mockup_title": "Discord • Paramètres → Plugins",
    "ovc.mockup_p1": "Emojis & stickers partout • Stream 1080p 60 FPS • Aura néon",
    "ovc.mockup_p2": "Tes images & GIF en fond d'écran Discord",
    "ovc.mockup_p3": "Ta note sur la personne à côté de son profil",
    "tbm.tag": "Outil Tournoi • Dead by Daylight",
    "tbm.status": "En ligne",
    "tbm.desc": "L'outil officiel pour vérifier ton build avant nos tournois. Choisis tes perks et add-ons : chaque case passe au vert si elle est autorisée, au rouge si elle est bannie. Plus besoin de relire le règlement.",
    "tbm.feat1": "Survivant et Killer : perks, objet et add-ons",
    "tbm.feat2": "Verdict instantané : validé ou refusé",
    "tbm.feat3": "Copie le verdict et envoie-le à l'organisateur",
    "tbm.step4": "Clique sur « Copier le verdict » et colle-le à l'organisateur sur Discord.",
    "tbm.step3": "Clique sur « Vérifier mon build » : tout est vert, ton build est validé ; une case rouge, change-la.",
    "tbm.step2": "Choisis Survivant ou Killer, puis clique sur chaque case pour choisir tes perks, ton objet et tes add-ons.",
    "tbm.step1": "Ouvre le lien du tournoi donné par l'organisateur sur Discord : il charge la liste des bans de ce tournoi.",
    "tbm.howto_title": "Comment l'utiliser",
    "tbm.img2": "Recherche tes perks en français ou en anglais : les bannis sont en rouge.",
    "tbm.img1": "Chaque case passe au vert si elle est autorisée, puis le verdict tombe.",
    "tbm.open_btn": "Ouvrir le Build Maker",
    "fpack.tag": "Filtres ReShade • Dead by Daylight",
    "fpack.status": "Disponible",
    "fpack.desc": "Un filtre ReShade réglé à la main pour chaque map de Dead by Daylight : rouges vifs pour le sang et les auras, scratch marks turquoise bien visibles, ombres lisibles sur les maps sombres.",
    "fpack.feat1": "24 maps + un filtre Lobby et un filtre Stream",
    "fpack.feat2": "Rouge renforcé : sang, auras et crochets ressortent",
    "fpack.feat3": "Scratch marks turquoise mises en valeur",
    "fpack.install_title": "Installation",
    "fpack.step1": "Installe <a href=\"https://reshade.me/downloads/ReShade_Setup_6.1.1.exe\" class=\"text-fuchsia-300 underline\">ReShade 6.1.1</a> sur Dead by Daylight. Utilise bien cette version : c'est la plus optimisée et celle qui ne fait pas crasher le jeu avec ce pack.",
    "fpack.step2": "Pendant l'installation de ReShade, coche ces packs d'effets (ce sont ceux dont le pack a besoin) :",
    "fpack.step2_tip": "Si tu as un bon PC, tu peux tout cocher. Sinon, coche seulement ceux de la liste ci-dessus.",
    "fpack.step3": "Décompresse le pack dans DeadByDaylight\\Binaries\\Win64, puis choisis le filtre de la map dans le menu ReShade (touche Début).",
    "fpack.step4": "Dans Steam : clic droit sur Dead by Daylight → Propriétés → Général → Options de lancement, puis colle une de ces lignes :",
    "fpack.step4_or": "ou, si tu ne veux pas forcer le plein écran :",
    "fpack.omni_title": "OmniFilter : le filtre change tout seul",
    "fpack.omni_desc": "En partie, appuie sur TAB (ou Afficher à la manette) : OmniFilter lit le nom de la map et met son filtre. À la fin de la partie, il remet le filtre Lobby. Il se met à jour tout seul.",
    "fpack.omni_req": "À lancer après avoir installé ReShade et le pack. Windows 10 ou 11.",
    "fpack.omni_first": "⚠️ <strong>La première fois, active OmniFilter avec le jeu fermé</strong>, puis lance Dead by Daylight. Sinon, les filtres ne changeront pas. Ensuite, tu peux le lancer même quand le jeu est ouvert.",
    "fpack.omni_dl": "Télécharger OmniFilter (.exe)",
    "fpack.dl_reshade": "Télécharger ReShade 6.1.1",
    "fpack.dl_btn": "Télécharger le pack (.zip)",
    "wstreak.mockup_caption": "L'overlay posé sur le jeu : même sans streamer",
    "wstreak.tag": "Winstreak • Dead by Daylight",
    "wstreak.status": "Nouveau",
    "wstreak.desc": "Compte tes winstreaks sur Dead by Daylight : une série et un record pour chaque killer, et en survivant en solo ou avec ton équipe. Affiche-la sur ton stream ou directement sur ton écran. Gratuit, sans compte.",
    "wstreak.feat1": "Les 45 killers avec leur portrait, Art the Clown compris",
    "wstreak.feat6": "Survivants en Solo, Duo, Trio ou Squad, avec tes équipes et le portrait de ton choix parmi 55",
    "wstreak.feat7": "Bouton Event : une winstreak d'event à part de la normale",
    "wstreak.feat2": "10 designs d'overlay pour OBS, avec animations de victoire et de record",
    "wstreak.feat3": "Overlay à l'écran pour ceux qui ne streament pas",
    "wstreak.feat4": "Raccourcis clavier en jeu et touches Stream Deck",
    "wstreak.feat5": "En français et en anglais, avec mises à jour automatiques",
    "wstreak.install_title": "Utilisation",
    "wstreak.step1": "Télécharge DBDWinstreak.exe et lance-le : rien à installer. Si Windows affiche « Windows a protégé votre ordinateur » : Informations complémentaires → Exécuter quand même.",
    "wstreak.step2": "Choisis ton killer, ou Solo / Duo / Trio / Squad en survivant, puis clique Victoire ou Défaite après chaque partie.",
    "wstreak.step3": "Stream : Studio OBS → Copier l'URL OBS, puis dans OBS Sources → + → Navigateur. Sans stream : bouton « Overlay à l'écran » (jeu en Plein écran fenêtré).",
    "wstreak.dl_btn": "Télécharger DBD Winstreak (.exe)",
    "ovc.tag": "Mod Discord • Windows",
    "ovc.status": "Disponible",
    "ovc.desc": "Vencord avec les plugins Omni déjà inclus, installé en un clic. Les mises à jour arrivent directement dans Discord (Paramètres → Updater), pour les plugins Omni comme pour Vencord.",
    "ovc.feat1": "Installateur automatique : rien d'autre à installer",
    "ovc.feat2": "Mises à jour depuis Discord, réglages conservés",
    "ovc.feat3": "Code source public sur GitHub",
    "ovc.note": "Lance le fichier et tape 1 pour installer (ou 2 pour désinstaller). Si Windows affiche « Windows a protégé votre ordinateur » : Informations complémentaires → Exécuter quand même. Ensuite, active les plugins Omni dans Paramètres → Plugins. Les mods Discord sont contraires aux conditions d'utilisation de Discord : à utiliser à tes risques.",
    "ovc.dl_btn": "Télécharger OmniInstaller (.exe)",

    // Modal iOS
    "ios.title": "Installer sur iPhone & iPad",
    "ios.subtitle": "Apple iOS • Application Plein Écran",
    "ios.desc": "Sur iPhone, Apple ne permet pas de télécharger un fichier APK, mais vous pouvez installer l'application officielle directement sur votre écran d'accueil en 3 étapes :",
    "ios.step1": "Ouvrez cette page dans le navigateur <strong>Safari</strong> sur votre iPhone/iPad.",
    "ios.step2": "Appuyez sur le bouton <strong>Partager</strong> en bas de Safari (l'icône carrée avec la flèche vers le haut ⬆️).",
    "ios.step3": "Faites défiler et appuyez sur <strong>« Sur l'écran d'accueil » ➕</strong> puis validez avec <strong>Ajouter</strong>.",
    "ios.launch_btn": "Lancer l'Application sur Safari maintenant →",
    "ios.close_btn": "Fermer",

    // Footer
    "footer.tagline": "Créateur de solutions logicielles indépendantes",
    "footer.home": "Accueil",
    "footer.software": "Nos Logiciels",
    "footer.discord": "Serveur Discord"
  },

  en: {
    // Nav & General
    "nav.home": "Home",
    "nav.software": "Our Software",
    "nav.discord": "Discord",
    "nav.btn_software": "OUR SOFTWARE",
    "nav.btn_discord": "DISCORD",

    // Index - Hero
    "index.tag": "OMNI SUITE • INDEPENDENT SOFTWARE CREATIONS",
    "index.hero_title_sub": "Software excellence. No compromise.",
    "index.hero_desc": "Powerful interactive tools built for gamers and Windows users: immersive tactical companions, ultra-lightweight system utilities and zero bloat.",
    "cat.dbd_desc": "DBDMapsOmni, DBD Winstreak and ReShade filters",
    "cat.pc": "PC Tools",
    "cat.pc_desc": "OmniShield, OmniVencord, Uninstaller",
    "index.cta_software": "OUR SOFTWARE",
    "index.cta_discord": "JOIN DISCORD",

    // Index - 3 Pillars
    "index.pillar1_tag": "01 // PERFORMANCE",
    "index.pillar1_title": "Native Development",
    "index.pillar1_desc": "Ultra-lightweight Windows applications with zero bloatware and minimal memory footprint.",

    "index.pillar2_tag": "02 // INDEPENDENCE",
    "index.pillar2_title": "Autonomous Creations",
    "index.pillar2_desc": "Tactical companions and system utilities crafted with passion for the community.",

    "index.pillar3_tag": "03 // SECURITY",
    "index.pillar3_title": "100% Safe & Transparent",
    "index.pillar3_desc": "No risky code injection, full compliance with game anti-cheat and user privacy.",

    // Logiciels - Header
    "software.tag": "OFFICIAL OMNI SOFTWARE CATALOG",
    "software.title": "Our Software & Tools",
    "software.desc": "Explore our independent software suite: official gaming companions, transparent in-game tools, and lightweight Windows utilities.",

    // Logiciels - Media Tabs & Preview
    "software.tab_video": "▶ Demo Video (v2)",
    "software.tab_image": "📸 HD Screenshot",
    "software.zoom_btn": "Enlarge in 2K",
    "software.video_desc": "Official presentation video with music & live preview of the transparent overlay.",
    "software.label_video": "In-Game Demonstration",
    "software.label_image": "Official 2K Screenshot",

    // DBDMapsOmni Card
    "dbd.tag": "Gaming Companion",
    "dbd.desc": "The official Dead by Daylight companion. Display all 44 official HD maps in transparent in-game overlay while playing or use the synchronized team lobby on mobile.",
    "dbd.feat1": "44 HD Maps with markings & callouts 1 to 12",
    "dbd.feat2": "Adjustable transparency & Click-through gaming mode",
    "dbd.feat3": "100% Lightweight, 0% FPS drop & EAC anti-cheat safe",
    "dbd.dl_title": "⬇ Download for your device:",
    "dbd.btn_win_sub": "In-game transparent overlay",
    "dbd.btn_apk_title": "Android (.APK)",
    "dbd.btn_apk_sub": "New app: uninstall « DBD MAP » first",
    "dbd.btn_ios_title": "iPhone & iPad (iOS)",
    "dbd.btn_ios_sub": "Install via Safari (PWA)",
    "dbd.btn_web_title": "Launch Web App",
    "dbd.btn_web_sub": "In browser / 2nd screen",

    // OmniShield Card & Modal
    "omnishield.tab_video": "▶ Presentation Video",
    "omnishield.tag": "Web Extension • Chrome / Brave / Edge",
    "omnishield.status": "v1.7.3 Available",
    "dbd.status": "v2.2.7 Available",
    "omnishield.title": "OmniShield AdBlocker",
    "omnishield.desc": "The ultimate ad blocker for YouTube and Twitch. Instant x16 auto-skip for YouTube ads, seamless Twitch ad bypass with VAFT engine v37.0.0 (uninterrupted stream with zero blackouts), and audio booster up to 300%.",
    "omnishield.feat1": "Twitch VAFT: live stream ad bypass with zero interruption",
    "omnishield.feat2": "x16 instant auto-skip & anti-adblock bypass on YouTube",
    "omnishield.feat3": "Removal of Twitch vertical stream display ads (SDA)",
    "omnishield.feat4": "Twitch incognito mode, popup blocker & volume booster up to 300%",
    "omnishield.dl_btn": "Download OmniShield (.zip)",
    "omnishield.guide_btn": "📖 Install Guide (30 sec)",
    "omnishield.modal_title": "How to install OmniShield",
    "omnishield.modal_sub": "Quick install for Google Chrome, Brave, Edge & Opera",
    "omnishield.modal_step1": "Download and unzip <strong>OmniShield.zip</strong> into a folder on your computer.",
    "omnishield.modal_step2": "Open your browser and navigate to <strong>chrome://extensions/</strong> (or <strong>edge://extensions/</strong> / <strong>brave://extensions/</strong>).",
    "omnishield.modal_step3": "Toggle on the <strong>\"Developer mode\"</strong> switch in the top-right corner.",
    "omnishield.modal_step4": "Click <strong>\"Load unpacked\"</strong> in the top-left and select your extracted folder.",
    "omnishield.modal_ready": "🎉 You're done! OmniShield is live and blocking ads across YouTube and Twitch.",
    "omnishield.modal_dl_now": "Download .ZIP now",
    "omnishield.modal_close": "Close",

    // OMNI Uninstaller Card
    "unin.tag": "Windows Utility",
    "unin.status": "In Development",
    "unin.desc": "The radical cleaner and uninstaller for your PC. Permanently remove stubborn software, eliminate registry residues, and keep Windows running lightning-fast.",
    "unin.mockup_title": "OMNI Uninstaller Pro",
    "unin.mockup_badge": "DEEP SYSTEM CLEANING",
    "unin.mockup_search": "⚡ Scanning for leftover files & keys...",
    "unin.mockup_force": "FORCE REMOVAL ACTIVE",
    "unin.mockup_item1_title": "Stubborn Software Example",
    "unin.mockup_item1_sub": "32 orphan registry keys • 2.1 GB recoverable",
    "unin.mockup_item1_btn": "Uninstall & Purge",
    "unin.mockup_item2_title": "Old Antivirus Residue",
    "unin.mockup_item2_sub": "Locked background process detected",
    "unin.mockup_item2_btn": "Force Removal",
    "unin.feat1": "Forced removal of corrupted and locked programs",
    "unin.feat2": "Deep registry cleaning without touching core system files",
    "unin.feat3": "Zero ads, zero subscriptions, ultra-clean footprint",
    "unin.beta_btn": "PRIVATE BETA COMING SOON",

    // OmniVencord
    "ovc.mockup_title": "Discord • Settings → Plugins",
    "ovc.mockup_p1": "Emojis & stickers everywhere • 1080p 60 FPS streaming • Neon aura",
    "ovc.mockup_p2": "Your own images & GIFs as Discord background",
    "ovc.mockup_p3": "Your note on someone, right next to their profile",
    "tbm.tag": "Tournament Tool • Dead by Daylight",
    "tbm.status": "Online",
    "tbm.desc": "The official tool to check your build before our tournaments. Pick your perks and add-ons: each slot turns green if it is allowed, red if it is banned. No need to reread the rules.",
    "tbm.feat1": "Survivor and Killer: perks, item and add-ons",
    "tbm.feat2": "Instant verdict: approved or refused",
    "tbm.feat3": "Copy the verdict and send it to the organizer",
    "tbm.step4": "Click “Copy verdict” and paste it to the organizer on Discord.",
    "tbm.step3": "Click “Check my build”: all green means your build is approved; a red slot means you must change it.",
    "tbm.step2": "Pick Survivor or Killer, then click each slot to choose your perks, item and add-ons.",
    "tbm.step1": "Open the tournament link the organizer posted on Discord: it loads that tournament's ban list.",
    "tbm.howto_title": "How to use it",
    "tbm.img2": "Search your perks in French or English: banned ones are shown in red.",
    "tbm.img1": "Each slot turns green when it is allowed, then the verdict lands.",
    "tbm.open_btn": "Open the Build Maker",
    "fpack.tag": "ReShade Filters • Dead by Daylight",
    "fpack.status": "Available",
    "fpack.desc": "A hand-tuned ReShade filter for every Dead by Daylight map: vivid reds for blood and auras, clearly visible turquoise scratch marks, readable shadows on dark maps.",
    "fpack.feat1": "24 maps + a Lobby filter and a Stream filter",
    "fpack.feat2": "Boosted red: blood, auras and hooks pop out",
    "fpack.feat3": "Turquoise scratch marks stand out",
    "fpack.install_title": "Installation",
    "fpack.step1": "Install <a href=\"https://reshade.me/downloads/ReShade_Setup_6.1.1.exe\" class=\"text-fuchsia-300 underline\">ReShade 6.1.1</a> on Dead by Daylight. Use this exact version: it is the most optimized one and the one that does not crash the game with this pack.",
    "fpack.step2": "While installing ReShade, tick these effect packages (the ones the pack needs):",
    "fpack.step2_tip": "If you have a good PC, you can tick them all. Otherwise, tick only the ones listed above.",
    "fpack.step3": "Unzip the pack into DeadByDaylight\\Binaries\\Win64, then pick the map's filter in the ReShade menu (Home key).",
    "fpack.step4": "In Steam: right-click Dead by Daylight → Properties → General → Launch options, then paste one of these lines:",
    "fpack.step4_or": "or, if you don't want to force full screen:",
    "fpack.omni_title": "OmniFilter: the filter switches by itself",
    "fpack.omni_desc": "During a match, press TAB (or View on the controller): OmniFilter reads the map name and applies its filter. When the match ends, it brings back the Lobby filter. It updates itself.",
    "fpack.omni_req": "Run it after installing ReShade and the pack. Windows 10 or 11.",
    "fpack.omni_first": "⚠️ <strong>The first time, turn OmniFilter on with the game closed</strong>, then start Dead by Daylight. Otherwise the filters won't change. After that, you can run it even while the game is open.",
    "fpack.omni_dl": "Download OmniFilter (.exe)",
    "fpack.dl_reshade": "Download ReShade 6.1.1",
    "fpack.dl_btn": "Download the pack (.zip)",
    "wstreak.mockup_caption": "The overlay on top of the game: no stream needed",
    "wstreak.tag": "Winstreak • Dead by Daylight",
    "wstreak.status": "New",
    "wstreak.desc": "Track your Dead by Daylight winstreaks: a streak and a record for every killer, and as a survivor solo or with your team. Show it on your stream or right on your screen. Free, no account.",
    "wstreak.feat1": "All 45 killers with their portrait, Art the Clown included",
    "wstreak.feat6": "Survivors in Solo, Duo, Trio or Squad, with your teams and the portrait of your choice among 55",
    "wstreak.feat7": "Event button: an event winstreak kept apart from the normal one",
    "wstreak.feat2": "10 OBS overlay designs, with win and record animations",
    "wstreak.feat3": "On-screen overlay for players who don't stream",
    "wstreak.feat4": "In-game keyboard shortcuts and Stream Deck keys",
    "wstreak.feat5": "In French and English, with automatic updates",
    "wstreak.install_title": "How to use",
    "wstreak.step1": "Download DBDWinstreak.exe and run it: nothing to install. If Windows shows “Windows protected your PC”: More info → Run anyway.",
    "wstreak.step2": "Pick your killer, or Solo / Duo / Trio / Squad as a survivor, then click Win or Loss after each match.",
    "wstreak.step3": "Streaming: OBS Studio → Copy the OBS URL, then in OBS Sources → + → Browser. Not streaming: “On-screen overlay” button (game in Windowed Fullscreen).",
    "wstreak.dl_btn": "Download DBD Winstreak (.exe)",
    "ovc.tag": "Discord Mod • Windows",
    "ovc.status": "Available",
    "ovc.desc": "Vencord with the Omni plugins built in, installed in one click. Updates arrive right inside Discord (Settings → Updater), for both the Omni plugins and Vencord.",
    "ovc.feat1": "Automatic installer: nothing else to install",
    "ovc.feat2": "Updates from inside Discord, settings kept",
    "ovc.feat3": "Public source code on GitHub",
    "ovc.note": "Run the file and type 1 to install (or 2 to uninstall). If Windows shows \"Windows protected your PC\": More info → Run anyway. Then enable the Omni plugins in Settings → Plugins. Discord mods break Discord's Terms of Service: use at your own risk.",
    "ovc.dl_btn": "Download OmniInstaller (.exe)",

    // Modal iOS
    "ios.title": "Install on iPhone & iPad",
    "ios.subtitle": "Apple iOS • Fullscreen Web App",
    "ios.desc": "On iPhone, Apple does not allow direct APK downloads, but you can install the official app directly to your home screen in 3 easy steps:",
    "ios.step1": "Open this page in the <strong>Safari</strong> browser on your iPhone/iPad.",
    "ios.step2": "Tap the <strong>Share</strong> button at the bottom of Safari (the square icon with an arrow pointing up ⬆️).",
    "ios.step3": "Scroll down and tap <strong>\"Add to Home Screen\" ➕</strong>, then confirm with <strong>Add</strong>.",
    "ios.launch_btn": "Launch Application on Safari now →",
    "ios.close_btn": "Close",

    // Footer
    "footer.tagline": "Creator of independent software solutions",
    "footer.home": "Home",
    "footer.software": "Our Software",
    "footer.discord": "Discord Server"
  }
};

let currentOmniLang = localStorage.getItem('omni_lang') || 'fr';

function setLanguage(lang) {
  if (lang !== 'fr' && lang !== 'en') lang = 'fr';
  currentOmniLang = lang;
  localStorage.setItem('omni_lang', lang);
  document.documentElement.lang = lang;

  // Update all elements with data-i18n
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (OMNI_TRANSLATIONS[lang] && OMNI_TRANSLATIONS[lang][key]) {
      el.innerHTML = OMNI_TRANSLATIONS[lang][key];
    }
  });

  // Update toggle buttons appearance
  const btnFr = document.getElementById('lang-btn-fr');
  const btnEn = document.getElementById('lang-btn-en');
  if (btnFr && btnEn) {
    if (lang === 'fr') {
      btnFr.className = 'px-2.5 py-1 rounded-full text-xs font-black text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-[0_0_12px_rgba(168,85,247,0.6)] transition';
      btnEn.className = 'px-2.5 py-1 rounded-full text-xs font-bold text-purple-300/70 hover:text-white transition';
    } else {
      btnEn.className = 'px-2.5 py-1 rounded-full text-xs font-black text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 shadow-[0_0_12px_rgba(168,85,247,0.6)] transition';
      btnFr.className = 'px-2.5 py-1 rounded-full text-xs font-bold text-purple-300/70 hover:text-white transition';
    }
  }
}

function toggleLanguage() {
  const nextLang = currentOmniLang === 'fr' ? 'en' : 'fr';
  setLanguage(nextLang);
}

// Auto init on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentOmniLang);
});
