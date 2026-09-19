export type Review = {
  name: string;
  city: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Youssef B.",
    city: "Casablanca",
    rating: 5,
    text: "Activation en 10 minutes sur ma Smart TV. Image 4K fluide, plus de freezes comme avant. Support WhatsApp au top.",
  },
  {
    name: "Sara M.",
    city: "Rabat",
    rating: 5,
    text: "J'ai pris Ultra pour 2 appareils. Très clair sur le non-simultané, et la VOD est excellente pour toute la famille.",
  },
  {
    name: "Karim T.",
    city: "Marrakech",
    rating: 5,
    text: "Enfin un IPTV Maroc fiable. Matchs et chaînes FR sans coupure. La garantie 45 jours m'a convaincu de commander.",
  },
  {
    name: "Nadia L.",
    city: "Tanger",
    rating: 5,
    text: "Installation Firestick ultra simple avec le guide Boxtv.ma. Je recommande à tous mes amis.",
  },
  {
    name: "Amine R.",
    city: "Fès",
    rating: 5,
    text: "Pack VIP : qualité UHD impressionnante. Le VPS se sent vraiment. Support réactif même tard le soir.",
  },
  {
    name: "Hicham E.",
    city: "Agadir",
    rating: 5,
    text: "Meilleur rapport qualité/prix que j'ai testé. Anti-freeze efficace même aux heures de pointe.",
  },
];
