export type InstallStep = {
  title: string;
  content: string;
};

export type DeviceGuide = {
  device: string;
  steps: InstallStep[];
};

/** Official Nino Player listing on Google Play. */
export const NINO_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.nino.player";

export const recommendedApps = [
  {
    name: "Nino Player",
    description: "Lecteur IPTV recommandé pour stabilité 4K et interface claire.",
    logo: "/nino-player.png",
    storeUrl: NINO_PLAY_STORE_URL,
  },
  {
    name: "IPTV Smarters",
    description: "Compatible multi-appareils, idéal pour démarrer rapidement.",
  },
  {
    name: "TiviMate",
    description: "Excellent pour EPG et gestion des listes sur Android / Firestick.",
  },
  {
    name: "GSE Smart IPTV",
    description: "Option solide pour Apple TV et iOS.",
  },
] as const;

export const deviceGuides: DeviceGuide[] = [
  {
    device: "Smart TV (Samsung / LG)",
    steps: [
      {
        title: "Installer l'application",
        content:
          "Ouvrez le store de votre TV et installez NetIPTV, SetIPTV ou Nino Player selon le modèle.",
      },
      {
        title: "Recevoir vos identifiants",
        content:
          "Après commande WhatsApp, Boxtv.ma vous envoie URL, utilisateur et mot de passe (ou fichier playlist).",
      },
      {
        title: "Configurer et lire",
        content:
          "Saisissez les infos dans l'app, validez, puis parcourez chaînes live et VOD.",
      },
    ],
  },
  {
    device: "Android / Box Android",
    steps: [
      {
        title: "Télécharger le player",
        content:
          "Installez Nino Player, Smarters ou TiviMate depuis le Play Store ou le lien fourni par le support.",
      },
      {
        title: "Ajouter l'abonnement",
        content:
          "Choisissez « Login with Xtream Codes API » ou chargez le fichier M3U fourni.",
      },
      {
        title: "Optimiser",
        content:
          "Activez le buffer adapté et l'EPG. Pour la 4K, privilégiez le Wi-Fi 5 GHz ou l'Ethernet.",
      },
    ],
  },
  {
    device: "Firestick / Fire TV",
    steps: [
      {
        title: "Autoriser les sources inconnues",
        content:
          "Dans Paramètres → Ma Fire TV → Options développeur, activez les apps provenant de sources inconnues si besoin.",
      },
      {
        title: "Installer via Downloader",
        content:
          "Installez Downloader, saisissez le code/lien fourni par Boxtv.ma, puis ouvrez Nino Player ou Smarters.",
      },
      {
        title: "Connexion",
        content:
          "Entrez vos identifiants Xtream Codes et profitez des chaînes HD/4K.",
      },
    ],
  },
  {
    device: "IPTV Smarters / MAG",
    steps: [
      {
        title: "Smarters",
        content:
          "Ajoutez un nouvel utilisateur Xtream Codes avec le portail, le login et le mot de passe Boxtv.ma.",
      },
      {
        title: "MAG / Infomir",
        content:
          "Communiquez votre adresse MAC au support WhatsApp pour l'activation sur le portail.",
      },
      {
        title: "Redémarrer",
        content:
          "Redémarrez le boîtier après activation pour charger les chaînes et l'EPG.",
      },
    ],
  },
];

export const universalSteps: InstallStep[] = [
  {
    title: "Choisir votre forfait",
    content: "Sélectionnez Pack Pro, Ultra ou VIP selon le nombre d'appareils et la qualité souhaitée.",
  },
  {
    title: "Commander via WhatsApp",
    content: "Contactez Boxtv.ma sur WhatsApp. Activation guidée 24/7.",
  },
  {
    title: "Installer le player",
    content: "Suivez le guide adapté à votre appareil (Smart TV, Android, Firestick, MAG).",
  },
  {
    title: "Profiter du streaming",
    content: "Chaînes live, VOD et EPG prêts. Support disponible si besoin.",
  },
];
