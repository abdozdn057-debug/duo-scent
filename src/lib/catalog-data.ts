import type { NewProduct } from "@/db/schema";

export const BRAND_NAME = "Duo Scent";
export const BRAND_TAGLINE = "Two Minds, One Signature.";
export const BRAND_TAGLINE_FR = "Deux esprits, une seule signature.";

export const FREE_SHIPPING_THRESHOLD_MAD = 400;
export const STANDARD_SHIPPING_MAD = 35;

/* ------------------------------------------------------------------ */
/* WhatsApp ordering (+212 6 60 51 57 24)                              */
/* ------------------------------------------------------------------ */
export const WHATSAPP_PHONE = "212660515724";
export const WHATSAPP_DISPLAY = "06 60 51 57 24";
export const WHATSAPP_INTERNATIONAL_DISPLAY = "+212 6 60 51 57 24";
export const WHATSAPP_INFO_URL =
  "https://wa.me/212660515724?text=Bonjour%20Duo%20Scent%2C%20j'aimerais%20avoir%20plus%20d'informations%20sur%20vos%20parfums.";

export const GOOGLE_SHEETS_WEBAPP_URL =
  "https://script.google.com/macros/s/AKfycbywGvbfrrd_7EoYe9ILAswTIzyAJNqFLVVJJ-alTxN0uiCnwbQJkh60G8UbbeIAQxHV/exec";

export function buildProductWhatsAppUrl(
  name: string,
  priceMad: number,
  quantity = 1
): string {
  let message = `Bonjour Duo Scent, je souhaite commander : ${name} - ${priceMad} MAD`;
  if (quantity > 1) {
    message += ` (Quantité : ${quantity} — Total : ${priceMad * quantity} MAD)`;
  }
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export interface WhatsAppCartLine {
  name: string;
  brand: string;
  priceMad: number;
  quantity: number;
}

export function buildCartWhatsAppUrl(
  lines: WhatsAppCartLine[],
  subtotalMad: number,
  shippingMad: number,
  totalMad: number
): string {
  const itemsText = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.name} (${l.brand}) x${l.quantity} = ${
          l.priceMad * l.quantity
        } MAD`
    )
    .join("\n");
  const message =
    `Bonjour Duo Scent, je souhaite finaliser ma commande :\n\n${itemsText}\n\n` +
    `Sous-total : ${subtotalMad} MAD\n` +
    `Livraison : ${shippingMad === 0 ? "Gratuite" : `${shippingMad} MAD`}\n` +
    `TOTAL : ${totalMad} MAD\n\n` +
    `Mode de paiement : Paiement à la livraison.\nNom :\nVille :\nAdresse :`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export interface SubmittedOrderSummary {
  orderNumber?: string;
  nom: string;
  telephone: string;
  ville: string;
  adresse: string;
  note: string;
  produits: string;
  items: WhatsAppCartLine[];
  subtotalMad: number;
  shippingMad: number;
  totalMad: number;
  total: string;
}

export function buildOrderConfirmationWhatsAppUrl(
  order: SubmittedOrderSummary
): string {
  const lines: string[] = [
    "Bonjour Duo Scent, voici le récapitulatif de ma commande :",
    "",
  ];
  if (order.orderNumber) {
    lines.push(`Référence : ${order.orderNumber}`);
  }
  lines.push(
    `Nom : ${order.nom}`,
    `Téléphone : ${order.telephone}`,
    `Ville : ${order.ville}`,
    `Adresse : ${order.adresse}`
  );
  if (order.note) {
    lines.push(`Note : ${order.note}`);
  }
  lines.push(
    "",
    "Produits :",
    ...order.items.map(
      (l, i) =>
        `${i + 1}. ${l.name} (x${l.quantity}) - ${l.priceMad * l.quantity} MAD`
    ),
    "",
    `Sous-total : ${order.subtotalMad} MAD`,
    `Livraison : ${
      order.shippingMad === 0 ? "Gratuite" : `${order.shippingMad} MAD`
    }`,
    `Total : ${order.total}`,
    "Mode de paiement : Paiement à la livraison (COD)"
  );
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

/* ------------------------------------------------------------------ */
/* Catalog tabs, brands, notes                                         */
/* ------------------------------------------------------------------ */
export type CatalogTab = "all" | "bestsellers" | "promos" | "new";

export const FEATURED_BRANDS = [
  { name: "Lattafa", origin: "Dubaï, É.A.U." },
  { name: "French Avenue", origin: "Paris • Dubaï" },
  { name: "Maison Alhambra", origin: "Dubaï, É.A.U." },
  { name: "Paris Corner", origin: "Paris • É.A.U." },
  { name: "Fragrance World", origin: "Dubaï, É.A.U." },
  { name: "Rayhaan", origin: "É.A.U." },
  { name: "Riiffs", origin: "Dubaï, É.A.U." },
  { name: "Geparlys", origin: "Paris, France" },
  { name: "Afnan", origin: "Dubaï, É.A.U." },
];

const px = (id: number, w = 800, h = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=${h}&w=${w}`;

export interface OlfactoryNoteCard {
  id: string;
  label: string;
  subtitle: string;
  arabicHint: string;
  image: string;
  accentGradient: string;
}

export const OLFACTORY_NOTES: OlfactoryNoteCard[] = [
  {
    id: "Vanille",
    label: "Vanille",
    subtitle: "Douce, chaude & enveloppante",
    arabicHint: "فانيليا",
    image: px(12701196, 600, 600),
    accentGradient: "from-[#2D1E12]/90 via-[#19110B]/60 to-transparent",
  },
  {
    id: "Oud",
    label: "Oud",
    subtitle: "Précieux, mystique & résineux",
    arabicHint: "عود ملكي",
    image: px(38721543, 600, 600),
    accentGradient: "from-[#261A12]/90 via-[#120D0A]/65 to-transparent",
  },
  {
    id: "Boisé",
    label: "Boisé",
    subtitle: "Cèdre, santal, cuir & épices",
    arabicHint: "أخشاب دافئة",
    image: px(7829483, 600, 600),
    accentGradient: "from-[#1F1915]/90 via-[#120E0C]/65 to-transparent",
  },
  {
    id: "Floral",
    label: "Floral",
    subtitle: "Rose, jasmin, tubéreuse & pivoine",
    arabicHint: "زهور فاخرة",
    image: px(13546349, 600, 600),
    accentGradient: "from-[#281A22]/85 via-[#140D11]/55 to-transparent",
  },
  {
    id: "Frais",
    label: "Frais & Agrumes",
    subtitle: "Bergamote, citron vert & embruns",
    arabicHint: "انتعاش حمضي",
    image: px(14474484, 600, 600),
    accentGradient: "from-[#0E222E]/90 via-[#09151D]/60 to-transparent",
  },
  {
    id: "Gourmand",
    label: "Gourmand",
    subtitle: "Caramel, pistache, chocolat & coco",
    arabicHint: "حلويات عطرية",
    image: px(8482368, 600, 600),
    accentGradient: "from-[#2B1A10]/90 via-[#160E09]/60 to-transparent",
  },
];

/* ------------------------------------------------------------------ */
/* Hero slides – flagship perfumes                                     */
/* ------------------------------------------------------------------ */
export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  secondaryCtaText: string;
  featuredSlugs: string[];
  highlightLine: string;
  primaryAction: "collection" | "add-to-cart";
  secondaryAction: "bestsellers" | "quick-view";
  image: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-urban-man",
    eyebrow: "ARMAF • FRAÎCHEUR & PUISSANCE",
    headline: "Urban Man Elixir :\nBergamote, Lavande & Ambroxan",
    subheadline:
      "Un parfum masculin moderne au sillage affirmé, mêlant fraîcheur d’agrumes et fond boisé intense. Tenue remarquable du matin jusqu’au soir.",
    ctaText: "ACHETER MAINTENANT",
    secondaryCtaText: "APERÇU RAPIDE",
    featuredSlugs: ["urban-man-elixir"],
    highlightLine: "299 MAD • Livraison rapide 24h–48h partout au Maroc",
    primaryAction: "add-to-cart",
    secondaryAction: "quick-view",
    image: "/images/products/urban-man-hero.jpg",
  },
  {
    id: "slide-musamam-black",
    eyebrow: "LATTAFA • SIGNATURE SOMBRE & INTENSE",
    headline: "Musamam Black Intense :\nLavande, Fève Tonka & Cèdre",
    subheadline:
      "Une création magnétique et raffinée aux accents aromatiques et boisés profonds. Pensée pour ceux qui aiment laisser une empreinte inoubliable.",
    ctaText: "ACHETER MAINTENANT",
    secondaryCtaText: "APERÇU RAPIDE",
    featuredSlugs: ["musamam-black-intense"],
    highlightLine: "399 MAD • Fragrances 100% Authentiques • COD",
    primaryAction: "add-to-cart",
    secondaryAction: "quick-view",
    image: "/images/products/musamam-black-hero.jpg",
  },
  {
    id: "slide-prohibit-rouge",
    eyebrow: "FRAGRANCE WORLD • ÉLIXIR FÉMININ",
    headline: "Prohibit Rouge :\nTubéreuse, Fleur d’Oranger & Patchouli",
    subheadline:
      "Un floral boisé audacieux et sensuel, où la fleur d’oranger et la tubéreuse se fondent dans un sillage chaleureux et captivant.",
    ctaText: "ACHETER MAINTENANT",
    secondaryCtaText: "APERÇU RAPIDE",
    featuredSlugs: ["prohibit-rouge"],
    highlightLine: "180 MAD • Paiement à la livraison partout au Maroc",
    primaryAction: "add-to-cart",
    secondaryAction: "quick-view",
    image: "/images/products/prohibit-rouge-hero.jpg",
  },
  {
    id: "slide-proud-of-you",
    eyebrow: "FRAGRANCE WORLD • CHALEUR & ADDICTION",
    headline: "Proud of You Intense :\nChâtaigne, Vanille & Ambre",
    subheadline:
      "Une fragrance enveloppante et gourmande aux notes de châtaigne grillée, vanille douce et ambre chaleureux. Idéale pour les soirées.",
    ctaText: "ACHETER MAINTENANT",
    secondaryCtaText: "APERÇU RAPIDE",
    featuredSlugs: ["proud-of-you-intense"],
    highlightLine: "200 MAD • Livraison rapide 24h–48h partout au Maroc",
    primaryAction: "add-to-cart",
    secondaryAction: "quick-view",
    image: "/images/products/proud-of-you-hero.jpg",
  },
];

export const MOROCCAN_CITIES = [
  "Casablanca",
  "Rabat",
  "Marrakech",
  "Tanger",
  "Fès",
  "Agadir",
  "Meknès",
  "Oujda",
  "Kénitra",
  "Tétouan",
  "Salé",
  "Mohammédia",
  "El Jadida",
  "Temara",
  "Béni Mellal",
  "Nador",
  "Safi",
  "Essaouira",
  "Khouribga",
  "Settat",
  "Laâyoune",
  "Dakhla",
  "Autre ville au Maroc",
];

/* ------------------------------------------------------------------ */
/* Catalog                                                             */
/* ------------------------------------------------------------------ */
type Gender = "Homme" | "Femme" | "Unisex";
type Family = "Vanille" | "Oud" | "Boisé" | "Floral" | "Frais" | "Gourmand";

type Row = [
  string,
  string,
  Gender,
  number,
  number | null,
  number | null,
  Family[],
  [string, string, string],
  number | string,
  number | string,
  string
];

const ROWS: Row[] = [
  // --- MEN & UNISEX COLLECTION ---
  ["9pm Night Out / Rebel", "Afnan", "Homme", 600, null, null, ["Boisé", "Frais"], ["Épicé", "Boisé", "Agrumes"], "/images/products/9pm-rebel.jpg", 12556542, "bn"],
  ["Liquid Brun", "French Avenue", "Unisex", 400, 600, 33, ["Vanille", "Gourmand"], ["Vanille", "Chocolat", "Épices chaudes"], "/images/products/liquid-brun.jpg", "/images/products/liquid-brun-2.jpg", "bn"],
  ["Voux Turquoise", "Paris Corner", "Unisex", 230, 320, 28, ["Frais"], ["Frais", "Fruité", "Ambre"], "/images/products/Voux-Turquoise.jpg", "/images/products/Voux-Turquoise2.jpg", "b"],
  ["Your Touch Intense", "Maison Alhambra", "Homme", 190, null, null, ["Vanille", "Gourmand"], ["Épices chaudes", "Châtaigne", "Vanille"], "/images/products/your-touch-intense.jpg", "/images/products/your-touch-intense2.jpg", "b"],
  ["Mawj Moscow Mule", "Paris Corner", "Unisex", 290, 390, 26, ["Frais", "Boisé"], ["Gingembre", "Citron vert", "Boisé"],"/images/products/Mawj-Moscow.jpg", "/images/products/Mawj-Moscow.jpg", "n"],
  ["Qaed Al Fursan Unlimited", "Lattafa", "Unisex", 200, 290, 31, ["Vanille", "Gourmand"], ["Noix de coco", "Ananas", "Vanille"],"/images/products/qaed-al-fursan-unlimited.jpg", "/images/products/qaed-al-fursan-unlimited2.jpg", "b"],
  ["Jean Lowe Verde Aura", "Maison Alhambra", "Homme", 290, null, null, ["Frais", "Boisé"], ["Vert frais", "Agrumes", "Boisé"], "/images/products/Jean_Lowe_Verde_Aura.jpg", "/images/products/Jean_Lowe_Verde_Aura2.jpg", "n"],
  ["Rayhaan Ocean Rush", "Rayhaan", "Homme", 450, 600, 25, ["Frais"], ["Aquatique", "Marin", "Agrumes"], "/images/products/Ocean-Rush-Rayhaan.jpg", "/images/products/Ocean-Rush-Rayhaan.jpg", "b"],
  ["Rayhaan Lion", "Rayhaan", "Homme", 450, 600, 25, ["Boisé"], ["Épicé", "Ambre", "Boisé"],"/images/products/Rayhaan-Lion.jpg", "/images/products/Rayhaan-Lion.jpg", ""],
  ["Rayhaan Imperia Intense", "Rayhaan", "Homme", 400, null, null, ["Boisé"], ["Fruité", "Boisé", "Fumé"], "/images/products/Rayhaan-Imperia-Intense.jpg", "/images/products/Rayhaan-Imperia-Intense.jpg", "n"],
  ["Rayhaan Corium", "Rayhaan", "Homme", 400, null, null, ["Boisé"], ["Cuir", "Épices", "Ambre"], "/images/products/Rayhaan-Corium.jpg", "/images/products/Rayhaan-Corium.jpg", ""],
  ["Pacific Rayhaan Parfum Homme 100ml", "Rayhaan", "Homme", 400, null, null, ["Frais", "Boisé"], ["Frais", "Agrumes", "Boisé"], "/images/products/Pacific-Rayhaan-Parfum.jpg", "/images/products/Pacific-Rayhaan-Parfum.jpg", ""],
  ["Proud of You Amber", "Fragrance World", "Homme", 180, null, null, ["Vanille"], ["Ambre", "Vanille", "Lavande"], "/images/products/proud-of-you-amber.jpg", "/images/products/proud-of-you-amber2.jpg", ""],
  ["Venti", "Fragrance World", "Homme", 180, null, null, ["Frais", "Boisé"], ["Frais", "Aromatique", "Boisé"], "/images/products/Venti-Fragrance-World.jpg", "/images/products/Venti-Fragrance-World.jpg", ""],
  ["Bois De Bois", "Fragrance World", "Unisex", 280, null, null, ["Oud", "Boisé"], ["Oud", "Boisé", "Épicé"], "/images/products/Bois-De-Bois.jpg", "/images/products/Bois-De-Bois2.jpg", ""],
  ["Fantasme Jean Lowe", "Maison Alhambra", "Homme", 280, null, null, ["Frais", "Boisé"], ["Agrumes", "Boisé", "Musc"], "/images/products/Fantasme-Jean-Lowe.jpg", "/images/products/Fantasme-Jean-Lowe.jpg", ""],
  ["Summer Vibes Jean Lowe", "Maison Alhambra", "Unisex", 280, null, null, ["Frais"], ["Tropical", "Agrumes", "Frais"], "/images/products/Summer-Vibes-Jean-Lowe.jpg", "/images/products/Summer-Vibes-Jean-Lowe.jpg", "n"],
  ["Aether", "French Avenue", "Unisex", 320, null, null, ["Frais", "Boisé"], ["Pomme verte", "Bergamote", "Cèdre"], "/images/products/Aether.jpg", "/images/products/Aether.jpg", "n"],
  ["Ebene", "Maison Alhambra", "Unisex", 250, null, null, ["Boisé"], ["Bois d’ébène", "Encens", "Ambre"], "/images/products/Ebene.jpg", "/images/products/Ebene.jpg", ""],
  ["Optimystic", "Fragrance World", "Homme", 190, null, null, ["Frais", "Boisé"], ["Frais", "Épicé", "Boisé"], "/images/products/Optimystic.jpg", "/images/products/Optimystic.jpg", ""],
  ["The Kingdom Pour Homme", "Lattafa", "Homme", 280, 400, 38, ["Vanille", "Boisé"], ["Lavande", "Tabac", "Vanille"], "/images/products/the-kingdom-pour-homme.jpg", "/images/products/the-kingdom-pour-homme2.jpg", "b"],
  ["The Kingdom (المملكة)", "Lattafa", "Homme", 280, 439, 36, ["Boisé"], ["Oriental", "Boisé", "Ambre"], "/images/products/the-kingdom.jpg", "/images/products/the-kingdom.jpg", "b"],
  ["Qaed Al Fursan", "Lattafa", "Homme", 180, 280, 46, ["Oud"], ["Ananas", "Safran", "Oud"], "/images/products/qaed-al-fursan.jpg", "/images/products/qaed-al-fursan2.jpg", "b"],
  ["Now Rave", "Lattafa", "Homme", 190, 299, 43, ["Gourmand", "Boisé"], ["Fruité", "Sucré", "Boisé"], "/images/products/now-rave.jpg", "/images/products/now-rave2.jpg", "n"],
  ["His Confession", "Lattafa", "Homme", 300, null, null, ["Vanille", "Gourmand"], ["Cannelle", "Iris", "Vanille"], "/images/products/His-Confession.jpg", "/images/products/His-Confession2.jpg", "bn"],
  ["Proud of You Intense", "Fragrance World", "Homme", 200, null, null, ["Vanille", "Boisé"], ["Châtaigne", "Vanille", "Ambre"], "/images/products/Proud-Of-You-Intense.jpg", "/images/products/Proud-Of-You-Intense2.jpg", "n"],
  ["Musamam White Intense", "Lattafa", "Unisex", 399, null, null, ["Boisé", "Frais"], ["Épices", "Noix de coco", "Bois de santal"], "/images/products/Musamam-White-Intense.jpg", "/images/products/Musamam-White-Intense2.jpg", "n"],
  ["Musamam", "Lattafa", "Unisex", 399, null, null, ["Boisé", "Oud"], ["Safran", "Cuir", "Bois d'agar"], "/images/products/Musamam-Lattafa-Unisexe.jpg", "/images/products/Musamam-Lattafa-Unisexe2.jpg", "n"],
  ["Musamam Black Intense", "Lattafa", "Unisex", 399, null, null, ["Boisé", "Vanille"], ["Lavande", "Fève tonka", "Cèdre"], "/images/products/Musamam-Black-Intense.jpg", "/images/products/Musamam-Black-Intense2.jpg", "n"],
  ["Urban Man Elixir", "Armaf", "Homme", 299, null, null, ["Frais", "Boisé"], ["Bergamote", "Lavande", "Ambroxan"], "/images/products/Urban-Man-Elixir.jpg", "/images/products/Urban-Man-Elixir.jpg", "n"],
  // --- WOMEN COLLECTION ---
  ["Atheeri", "Lattafa", "Femme", 320, null, null, ["Floral"], ["Floral", "Fruité", "Oriental"], "/images/products/Atheeri.jpg", "/images/products/Atheeri2.jpg", "b"],
  ["Nora", "Lattafa", "Femme", 220, null, null, ["Floral", "Vanille"], ["Floral sucré", "Vanille", "Musc"], "/images/products/Nora.jpg", "/images/products/Nora.jpg", ""],
  ["Lattafa Haya", "Lattafa", "Femme", 230, null, null, ["Gourmand", "Vanille"], ["Champagne", "Fraise", "Vanille"], "/images/products/lattafa-haya.jpg", "/images/products/lattafa-haya2.jpg", "bn"],
  ["Eclaire Banoffi", "Lattafa", "Femme", 250, null, null, ["Gourmand", "Vanille"], ["Caramel", "Banane", "Vanille gourmande"], "/images/products/Eclaire-Banoffi.jpg", "/images/products/Eclaire-Banoffi2.jpg", "n"],
  ["Yara Elixir", "Lattafa", "Femme", 220, null, null, ["Floral", "Gourmand"], ["Floral sucré", "Fruits tropicaux", "Musc"], "/images/products/yara-elixir.jpg", "/images/products/yara-elixir2.jpg", "b"],
  ["Ana Abiyedh Coral", "Lattafa", "Femme", 180, null, null, ["Floral", "Frais"], ["Pastèque", "Floral", "Musc"], "/images/products/Ana-Abiyedh-Coral.jpg", "/images/products/Ana-Abiyedh-Coral2.jpg", ""],
  ["Rayhaan Floriana", "Rayhaan", "Femme", 400, null, null, ["Floral", "Frais"], ["Fleurs blanches", "Agrumes", "Musc"], "/images/products/Rayhaan-Floriana.jpg", "/images/products/Rayhaan-Floriana.jpg", ""],
  ["Rayhaan Ayka", "Rayhaan", "Femme", 400, null, null, ["Floral", "Vanille"], ["Floral sucré", "Ambre", "Vanille"], "/images/products/Rayhaan-Ayka.jpg", "/images/products/Rayhaan-Ayka.jpg", ""],
  ["Rayhaan Pretty In Pink", "Rayhaan", "Femme", 400, null, null, ["Floral"], ["Rose", "Pivoine", "Fruité"], "/images/products/Rayhaan-Pretty-In-Pink.jpg", "/images/products/Rayhaan-Pretty-In-Pink.jpg", "n"],
  ["Jouri", "Lattafa", "Femme", 220, null, null, ["Floral", "Oud"], ["Rose de Damas", "Oud", "Ambre"], "/images/products/Jouri.jpg", "/images/products/Jouri.jpg", "b"],
  ["Inizio for Her EDP 100ml", "Fragrance World", "Femme", 280, null, null, ["Floral", "Boisé"], ["Floral", "Boisé", "Musc"], "/images/products/Inizio-for-Her-EDP.jpg", "/images/products/Inizio-for-Her-EDP.jpg", ""],
  ["Yes I Am The Queen Lady", "Geparlys", "Femme", 320, null, null, ["Floral", "Vanille"], ["Fruité", "Floral", "Vanille"], "/images/products/Yes-I-Am-The-Queen-Lady-geparlys.jpg", "/images/products/Yes-I-Am-The-Queen-Lady-geparlys2.jpg", ""],
  ["Prohibit Rouge", "Fragrance World", "Femme", 180, null, null, ["Floral", "Boisé"], ["Tubéreuse", "Fleur d’oranger", "Patchouli"], "/images/products/prohibit-rouge.jpg", "/images/products/prohibit-rouge2.jpg", ""],
  ["Eclat De Lune", "Maison Alhambra", "Femme", 200, null, null, ["Floral", "Vanille"], ["Fleurs blanches", "Vanille", "Musc"], "/images/products/eclat-de-lune.jpg", "/images/products/eclat-de-lune2.jpg", ""],
  ["Ideal L'intense", "Fragrance World", "Femme", 180, null, null, ["Gourmand", "Floral", "Vanille"], ["Amande", "Rose", "Vanille"], "/images/products/Ideal-intense.jpg", "/images/products/Ideal-intense.jpg", ""],
  ["Noor", "Riiffs", "Femme", 450, null, null, ["Floral"], ["Floral oriental", "Safran", "Ambre"], "/images/products/noor-riiffs.jpg", "/images/products/noor-riiffs2.jpg", "n"],
  ["Eclaire Pistache", "Lattafa", "Femme", 250, null, null, ["Gourmand", "Vanille"], ["Pistache", "Crème", "Vanille"], "/images/products/Eclaire-Pistache.jpg", "/images/products/Eclaire-Pistache2.jpg", "n"],
  ["Her Confession", "Lattafa", "Femme", 300, null, null, ["Floral", "Vanille"], ["Jasmin", "Tubéreuse", "Vanille"], "/images/products/her-confession.jpg", "/images/products/her-confession2.jpg", "bn"],
  ["Irida Extrait", "French Avenue", "Unisex", 399, null, null, ["Floral", "Frais"], ["Cerise", "Jasmin", "Vanille"], "/images/products/irida-extrait.jpg", "/images/products/irida-extrait2.jpg", "n"],
];

const DARK_IMAGES = new Set<number | string>([
  "/images/products/9pm-rebel.jpg",
  30981935, 11216317, 16239693, 21008941, 11482468, 6958875, 3059609,
  13767420, 37885619, 30618765, 10924522, 14402559, 13767418,
]);

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const GENDER_PHRASE: Record<Gender, string> = {
  Homme: "masculine",
  Femme: "féminine",
  Unisex: "mixte",
};

export const INITIAL_PRODUCTS: NewProduct[] = ROWS.map((row, idx) => {
  const [name, brand, gender, price, original, discount, families, notes, img1, img2, flags] = row;
  const i = idx + 1;
  const [top, heart, base] = notes;
  return {
    slug: slugify(name),
    name,
    brand,
    gender,
    priceMad: price,
    originalPriceMad: original ?? price,
    discountPercent: discount ?? 0,
    volumeMl: 100,
    concentration: "Eau de Parfum",
    shortTagline: notes.join(" • "),
    description: `${name} de ${brand} : une création ${GENDER_PHRASE[gender]} au caractère affirmé. Elle s’ouvre sur des accents de ${top.toLowerCase()}, révèle un cœur de ${heart.toLowerCase()} et s’installe sur un fond de ${base.toLowerCase()} pour un sillage remarquable et une excellente tenue. Flacon authentique, livré partout au Maroc avec paiement à la livraison.`,
    notesTags: families,
    topNotes: top,
    heartNotes: heart,
    baseNotes: base,
    imagePrimary: typeof img1 === "string" ? img1 : `/images/${slugify(name)}.jpg`,
    imageSecondary: typeof img2 === "string" ? img2 : (typeof img1 === "string" ? img1 : `/images/${slugify(name)}-detail.jpg`),
    backdropTone: typeof img1 === "number" && DARK_IMAGES.has(img1) ? "dark" : "light",
    isBestSeller: flags.includes("b"),
    isNewArrival: flags.includes("n"),
    stock: 8 + ((i * 13) % 30),
    rating: (4.7 + ((i * 7) % 4) / 10).toFixed(1),
    reviewCount: 48 + ((i * 37) % 260),
    sortOrder: i,
  };
});

/* ------------------------------------------------------------------ */
/* Fiches olfactives : notes détaillées + « Inspiré de »               */
/* ------------------------------------------------------------------ */
export interface PerfumeNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface PerfumeExtras {
  notes?: PerfumeNotes;
  inspiredBy?: string;
  similarity?: number;
}

export interface PerfumeInsight {
  notes: PerfumeNotes;
  inspiredBy?: string;
  similarity?: number;
}

export const PERFUME_EXTRAS: Record<string, PerfumeExtras> = {
  // --- MEN & UNISEX COLLECTION ---
  "9pm-night-out-rebel": {
    inspiredBy: "Jean Paul Gaultier Ultra Male",
    similarity: 95,
  },
  "liquid-brun": {
    inspiredBy: "Parfums de Marly Althaïr",
    similarity: 97,
  },
  "voux-turquoise": {
    inspiredBy: "Xerjoff Erba Pura",
    similarity: 95,
  },
  "your-touch-intense": {
    inspiredBy: "Stronger With You Intensely",
    similarity: 94,
  },
  "mawj-moscow-mule": {
    inspiredBy: "Kilian Blue Moon Ginger Dash",
    similarity: 93,
  },
  "qaed-al-fursan-unlimited": {
    inspiredBy: "Creed Virgin Island Water / Coco Vanille",
    similarity: 92,
  },
  "jean-lowe-verde-aura": {
    inspiredBy: "Louis Vuitton Pacific Chill",
    similarity: 94,
  },
  "rayhaan-ocean-rush": {
    inspiredBy: "Versace Eau Fraîche / Invictus Aqua",
    similarity: 93,
  },
  "rayhaan-lion": {
    inspiredBy: "Jean Paul Gaultier Ultra Male",
    similarity: 95,
  },
  "rayhaan-imperia-intense": {
    inspiredBy: "Creed Aventus Absolu",
    similarity: 95,
  },
  "rayhaan-corium": {
    inspiredBy: "Stronger With You Leather",
    similarity: 94,
  },
  "pacific-rayhaan-parfum-homme-100ml": {
    inspiredBy: "Paco Rabanne Invictus Aqua",
    similarity: 93,
  },
  "proud-of-you-amber": {
    inspiredBy: "Stronger With You Amber",
    similarity: 95,
  },
  "venti": {
    inspiredBy: "Valentino Uomo Born In Roma",
    similarity: 92,
  },
  "bois-de-bois": {
    inspiredBy: "Tom Ford Oud Wood",
    similarity: 94,
  },
  "fantasme-jean-lowe": {
    inspiredBy: "Louis Vuitton L'Immensité",
    similarity: 94,
  },
  "summer-vibes-jean-lowe": {
    inspiredBy: "Louis Vuitton Afternoon Swim",
    similarity: 95,
  },
  "aether": {
    inspiredBy: "Parfums de Marly Greenley",
    similarity: 96,
  },
  "ebene": {
    inspiredBy: "Tom Ford Ébène Fumé",
    similarity: 95,
  },
  "optimystic": {
    inspiredBy: "YSL Y Eau de Parfum",
    similarity: 93,
  },
  "the-kingdom-pour-homme": {
    inspiredBy: "Jean Paul Gaultier Le Male Elixir",
    similarity: 96,
  },
  "the-kingdom": {
    inspiredBy: "Jean Paul Gaultier Le Male Elixir",
    similarity: 95,
  },
  "qaed-al-fursan": {
    inspiredBy: "Hacivat / Aventus Twist Ananas",
    similarity: 93,
  },
  "now-rave": {
    inspiredBy: "Paco Rabanne Invictus Victory / 1 Million",
    similarity: 92,
  },
  "his-confession": {
    inspiredBy: "Celine Black Tie / Givenchy Gentleman Réserve Privée",
    similarity: 95,
  },
  "proud-of-you-intense": {
    inspiredBy: "Stronger With You Intensely",
    similarity: 95,
  },
  "musamam-white-intense": {
    inspiredBy: "BDK Gris Charnel / Soleil Blanc",
    similarity: 94,
  },
  "musamam": {
    inspiredBy: "Bvlgari Tygar / YSL Tuxedo Twist",
    similarity: 93,
  },
  "musamam-black-intense": {
    inspiredBy: "Armani Code Parfum / Sauvage Elixir",
    similarity: 94,
  },
  "urban-man-elixir": {
    inspiredBy: "Dior Sauvage × Creed Aventus",
    similarity: 96,
  },
  // --- WOMEN COLLECTION ---
  "atheeri": {
    inspiredBy: "Gucci Flora Gorgeous Orchid",
    similarity: 94,
  },
  "nora": {
    inspiredBy: "Lancôme La Vie Est Belle",
    similarity: 93,
  },
  "lattafa-haya": {
    inspiredBy: "Viva La Juicy / Burbery Her Elixir",
    similarity: 93,
  },
  "eclaire-banoffi": {
    inspiredBy: "Giardini Di Toscana Bianco Latte Twist",
    similarity: 95,
  },
  "yara-elixir": {
    inspiredBy: "Dior Poison Girl / Sweet Vanilla Floral",
    similarity: 94,
  },
  "ana-abiyedh-coral": {
    inspiredBy: "Kayali Eden Sparkling Lychee",
    similarity: 93,
  },
  "rayhaan-floriana": {
    inspiredBy: "Parfums de Marly Valaya",
    similarity: 94,
  },
  "rayhaan-ayka": {
    inspiredBy: "YSL Libre Intense",
    similarity: 95,
  },
  "rayhaan-pretty-in-pink": {
    inspiredBy: "Parfums de Marly Delina",
    similarity: 95,
  },
  "jouri": {
    inspiredBy: "Maison Francis Kurkdjian Oud Satin Mood",
    similarity: 94,
  },
  "inizio-for-her-edp-100ml": {
    inspiredBy: "Initio Musk Therapy / Rehab",
    similarity: 93,
  },
  "yes-i-am-the-queen-lady": {
    inspiredBy: "Jean Paul Gaultier Scandal",
    similarity: 94,
  },
  "prohibit-rouge": {
    inspiredBy: "Givenchy L'Interdit Rouge",
    similarity: 96,
  },
  "eclat-de-lune": {
    inspiredBy: "Lancôme La Nuit Trésor",
    similarity: 93,
  },
  "ideal-l-intense": {
    inspiredBy: "Guerlain La Petite Robe Noire Intense",
    similarity: 94,
  },
  "noor": {
    inspiredBy: "Maison Francis Kurkdjian Baccarat Rouge 540",
    similarity: 95,
  },
  "eclaire-pistache": {
    inspiredBy: "Kayali Yum Pistachio Gelato",
    similarity: 96,
  },
  "her-confession": {
    inspiredBy: "Liquides Imaginaires Blanche Bête",
    similarity: 96,
  },
  "irida-extrait": {
    inspiredBy: "Mind Games French Defense",
    similarity: 95,
  },
};

const splitNotes = (value?: string | null): string[] =>
  (value ?? "")
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean);

export function getPerfumeInsight(p: {
  slug: string;
  topNotes?: string | null;
  heartNotes?: string | null;
  baseNotes?: string | null;
}): PerfumeInsight {
  const extra = PERFUME_EXTRAS[p.slug];
  const similarity =
    typeof extra?.similarity === "number"
      ? Math.min(100, Math.max(0, Math.round(extra.similarity)))
      : undefined;

  return {
    notes: extra?.notes ?? {
      top: splitNotes(p.topNotes),
      heart: splitNotes(p.heartNotes),
      base: splitNotes(p.baseNotes),
    },
    inspiredBy: extra?.inspiredBy,
    similarity,
  };
}
