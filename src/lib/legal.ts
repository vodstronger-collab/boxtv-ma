export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

export type LegalPage = {
  path: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  sections: LegalSection[];
};

export const legalPages: LegalPage[] = [
  {
    path: "mentions-legales",
    title: "Mentions légales",
    metaTitle: "Mentions légales | Boxtv.ma",
    metaDescription:
      "Informations légales relatives au site boxtv.ma (marque Boxtv.ma).",
    sections: [
      {
        heading: "Éditeur du site",
        paragraphs: [
          "Le site boxtv.ma est édité sous la marque Boxtv.ma, service d'abonnement IPTV destiné principalement au marché marocain.",
          "Contact : support@boxtv.ma — WhatsApp indiqué sur le site.",
        ],
      },
      {
        heading: "Hébergement",
        paragraphs: [
          "Le site est hébergé par un prestataire cloud compatible avec un déploiement Vercel / CDN mondial pour assurer disponibilité et performances.",
        ],
      },
      {
        heading: "Propriété intellectuelle",
        paragraphs: [
          "L'ensemble des éléments graphiques, textes et marques présents sur boxtv.ma sont protégés. Toute reproduction non autorisée est interdite.",
        ],
      },
      {
        heading: "Responsabilité",
        paragraphs: [
          "Boxtv.ma s'efforce d'assurer l'exactitude des informations publiées. L'éditeur ne saurait être tenu responsable des interruptions indépendantes de sa volonté.",
        ],
      },
    ],
  },
  {
    path: "conditions-utilisation",
    title: "Conditions d'utilisation",
    metaTitle: "Conditions d'utilisation | Boxtv.ma",
    metaDescription:
      "Conditions générales d'utilisation du service Boxtv.ma.",
    sections: [
      {
        heading: "Objet",
        paragraphs: [
          "Les présentes conditions régissent l'accès au site boxtv.ma et l'utilisation du service d'abonnement Boxtv.ma.",
        ],
      },
      {
        heading: "Services proposés",
        paragraphs: [
          "Boxtv.ma propose des abonnements IPTV annuels (Pro, Ultra, VIP) avec activation et support via WhatsApp, selon les caractéristiques décrites sur les pages tarifs.",
        ],
      },
      {
        heading: "Obligations de l'utilisateur",
        paragraphs: [
          "L'utilisateur s'engage à fournir des informations exactes, à respecter la politique d'utilisation acceptable et à ne pas partager ses identifiants au-delà des limites du forfait.",
        ],
      },
      {
        heading: "Durée et résiliation",
        paragraphs: [
          "L'abonnement est conclu pour la durée indiquée lors de la commande. Les conditions de remboursement sont détaillées dans la page dédiée.",
        ],
      },
    ],
  },
  {
    path: "politique-utilisation-acceptable",
    title: "Politique d'utilisation acceptable",
    metaTitle: "Politique d'utilisation acceptable | Boxtv.ma",
    metaDescription:
      "Règles d'usage acceptable du service IPTV Boxtv.ma.",
    sections: [
      {
        heading: "Usage autorisé",
        paragraphs: [
          "Usage personnel et familial dans la limite des appareils inclus au forfait (non simultanés lorsque précisé).",
        ],
      },
      {
        heading: "Usages interdits",
        paragraphs: [
          "Redistribution commerciale, revente d'accès, partage massif d'identifiants, attaques ou abus techniques sur l'infrastructure.",
        ],
      },
      {
        heading: "Sanctions",
        paragraphs: [
          "Tout manquement peut entraîner la suspension ou la résiliation de l'abonnement sans remboursement hors cadre de la garantie légale/commerciale applicable.",
        ],
      },
    ],
  },
  {
    path: "conformite-rgpd",
    title: "Conformité RGPD",
    metaTitle: "Conformité RGPD | Boxtv.ma",
    metaDescription:
      "Politique de conformité au Règlement Général sur la Protection des Données — Boxtv.ma.",
    sections: [
      {
        heading: "Responsable du traitement",
        paragraphs: [
          "Boxtv.ma est responsable du traitement des données collectées via le site et les canaux de support.",
        ],
      },
      {
        heading: "Données collectées",
        paragraphs: [
          "Données de contact (WhatsApp, e-mail), informations nécessaires à l'activation de l'abonnement et données techniques de navigation le cas échéant.",
        ],
      },
      {
        heading: "Base légale et finalités",
        paragraphs: [
          "Exécution du contrat d'abonnement, support client, obligations légales et amélioration du service.",
        ],
      },
      {
        heading: "Droits des personnes",
        paragraphs: [
          "Vous pouvez demander accès, rectification ou suppression de vos données via support@boxtv.ma ou WhatsApp.",
        ],
      },
    ],
  },
  {
    path: "politique-dmca",
    title: "Politique DMCA",
    metaTitle: "Politique DMCA | Boxtv.ma",
    metaDescription:
      "Procédure de notification et retrait de contenu — Boxtv.ma.",
    sections: [
      {
        heading: "Engagement Boxtv.ma",
        paragraphs: [
          "Boxtv.ma traite avec sérieux les notifications relatives aux droits d'auteur conformément aux procédures applicables.",
        ],
      },
      {
        heading: "Procédure de notification",
        paragraphs: [
          "Adressez une notification précise (œuvre concernée, URL, coordonnées, bonne foi) à support@boxtv.ma.",
        ],
      },
      {
        heading: "Contre-notification",
        paragraphs: [
          "Une contre-notification motivée peut être examinée selon le cadre légal applicable.",
        ],
      },
    ],
  },
  {
    path: "politique-confidentialite",
    title: "Politique de confidentialité",
    metaTitle: "Politique de confidentialité | Boxtv.ma",
    metaDescription:
      "Protection et traitement de vos données personnelles sur boxtv.ma.",
    sections: [
      {
        heading: "Collecte des informations",
        paragraphs: [
          "Nous collectons les informations nécessaires à la commande, à l'activation et au support (coordonnées, appareil, forfait).",
        ],
      },
      {
        heading: "Conservation",
        paragraphs: [
          "Les données sont conservées pendant la durée de la relation commerciale et les délais légaux applicables.",
        ],
      },
      {
        heading: "Sécurité",
        paragraphs: [
          "Mesures techniques et organisationnelles raisonnables pour protéger vos données contre l'accès non autorisé.",
        ],
      },
      {
        heading: "Transferts internationaux",
        paragraphs: [
          "Selon l'hébergement et les outils utilisés, des transferts peuvent avoir lieu avec des garanties appropriées.",
        ],
      },
    ],
  },
  {
    path: "remboursement-et-retour",
    title: "Remboursement et retour",
    metaTitle: "Remboursement et retour | Boxtv.ma",
    metaDescription:
      "Politique de garantie satisfait et remboursement Boxtv.ma.",
    sections: [
      {
        heading: "Garantie 45 jours",
        paragraphs: [
          "Satisfait ou remboursé sous 45 jours — serveurs garantis durant toute la période de l'abonnement.",
        ],
      },
      {
        heading: "Conditions d'éligibilité",
        paragraphs: [
          "La demande doit être formulée dans les 45 jours suivant l'activation, via WhatsApp ou e-mail, avec les informations de commande.",
        ],
      },
      {
        heading: "Procédure et délais",
        paragraphs: [
          "Après validation, le remboursement est traité selon le moyen de paiement initial, dans des délais raisonnables communiqués par le support.",
        ],
      },
      {
        heading: "Garantie de continuité de service",
        paragraphs: [
          "Pendant la durée de l'abonnement actif, Boxtv.ma s'engage à maintenir la continuité de service dans les conditions du forfait souscrit.",
        ],
      },
    ],
  },
];

export function getLegalPage(path: string): LegalPage | undefined {
  return legalPages.find((p) => p.path === path);
}
