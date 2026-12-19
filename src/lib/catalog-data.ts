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
  /** "collection" scrolls to the full catalogue; "add-to-cart" adds the featured bottle(s). */
  primaryAction: "collection" | "add-to-cart";
  /** "bestsellers" filters the catalogue to best-sellers; "quick-view" opens the featured bottle. */
  secondaryAction: "bestsellers" | "quick-view";
  image: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-9pm",
    eyebrow: "DUO SCENT • SÉLECTION PRIVÉE MAROC",
    headline: "L'Art du Sillage, Votre Signature.",
    subheadline:
      "Découvrez notre collection exclusive de parfums authentiques. Des créations intenses et raffinées, pensées pour sublimer votre présence à chaque instant.",
    ctaText: "DÉCOUVRIR LA COLLECTION →",
    secondaryCtaText: "NOS BEST-SELLERS",
    featuredSlugs: ["9pm-night-out-rebel"],
    highlightLine:
      "Fragrances 100% Authentiques • Paiement à la livraison partout au Maroc",
    primaryAction: "collection",
    secondaryAction: "bestsellers",
    image: px(16239693, 1920, 1080),
  },
  {
    id: "slide-liquid-brun",
    eyebrow: "FRENCH AVENUE • ÉLIXIR GOURMAND CULTE",
    headline: "Liquid Brun :\nVanille, Chocolat & Épices d’Or",
    subheadline:
      "Une signature chaude et addictive où la vanille fondante rencontre le cacao et les épices précieuses. Tenue exceptionnelle sur peau et vêtements.",
    ctaText: "ACHETER MAINTENANT",
    secondaryCtaText: "APERÇU RAPIDE",
    featuredSlugs: ["liquid-brun"],
    highlightLine: "320 MAD • Livraison rapide 24h–48h",
    primaryAction: "add-to-cart",
    secondaryAction: "quick-view",
    image: px(37127787, 1920, 1080),
  },
  {
    id: "slide-confessions",
    eyebrow: "LATTAFA • LE DUO DES AMOUREUX",
    headline: "His & Her Confessions :\nDeux Esprits, Une Signature",
    subheadline:
      "Lui : cannelle, iris et vanille. Elle : jasmin, tubéreuse et vanille. Un duo complice pensé pour être porté ensemble.",
    ctaText: "ACHETER MAINTENANT",
    secondaryCtaText: "DÉCOUVRIR LE DUO",
    featuredSlugs: ["his-confession", "her-confession"],
    highlightLine: "280 MAD chacun • Livraison gratuite pour le duo",
    primaryAction: "add-to-cart",
    secondaryAction: "quick-view",
    image: px(30618765, 1920, 1080),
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
/* EXACT 43-perfume catalog                                            */
/* ------------------------------------------------------------------ */
type Gender = "Homme" | "Femme" | "Unisex";
type Family = "Vanille" | "Oud" | "Boisé" | "Floral" | "Frais" | "Gourmand";

// [name, brand, gender, price, original|null, discount|null, families, notes(3), primaryImg, secondaryImg, flags]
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
    // Local studio shots served from /public/images/<slug>.jpg (detail angle: <slug>-detail.jpg).
    // If a file is missing, <ProductImage> shows the DUO SCENT placeholder card.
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
  /** Notes détaillées (optionnel). Sinon : dérivées de topNotes / heartNotes / baseNotes. */
  notes?: PerfumeNotes;
  /** Parfum de référence cité à titre de comparaison, ex. "Stronger With You Intensely". */
  inspiredBy?: string;
  /** Similarité olfactive en % (0–100). Sans valeur, seule la mention « Inspiré de » s'affiche. */
  similarity?: number;
}

export interface PerfumeInsight {
  notes: PerfumeNotes;
  inspiredBy?: string;
  similarity?: number;
}

/**
 * Données additionnelles par parfum, indexées par slug (= slugify(name)).
 * Aucun prix, stock ou image ici : uniquement `notes`, `inspiredBy` et `similarity`.
 * Un parfum absent de cette liste s'affiche normalement, sans badge « Inspiré de ».
 *
 * Modèle à copier pour chaque parfum :
 *   "slug-du-parfum": {
 *     inspiredBy: "Nom du parfum de référence",
 *     similarity: 0,            // % à renseigner (optionnel)
 *     notes: { top: ["…"], heart: ["…"], base: ["…"] }, // optionnel
 *   },
 */
export const PERFUME_EXTRAS: Record<string, PerfumeExtras> = {
  "proud-of-you-intense": {
    inspiredBy: "Stronger With You Intensely",
    similarity: 95,
  },
  "9pm-night-out-rebel": {
    inspiredBy: "Ultra Male",
  },
  // ---- À compléter (copiez une ligne hors commentaire et renseignez les valeurs) ----
  // "liquid-brun": { inspiredBy: "", similarity: 0 }, // Liquid Brun (French Avenue)
  // "voux-turquoise": { inspiredBy: "", similarity: 0 }, // Voux Turquoise (Paris Corner)
  // "your-touch-intense": { inspiredBy: "", similarity: 0 }, // Your Touch Intense (Maison Alhambra)
  // "mawj-moscow-mule": { inspiredBy: "", similarity: 0 }, // Mawj Moscow Mule (Paris Corner)
  // "qaed-al-fursan-unlimited": { inspiredBy: "", similarity: 0 }, // Qaed Al Fursan Unlimited (Lattafa)
  // "jean-lowe-verde-aura": { inspiredBy: "", similarity: 0 }, // Jean Lowe Verde Aura (Maison Alhambra)
  // "rayhaan-ocean-rush": { inspiredBy: "", similarity: 0 }, // Rayhaan Ocean Rush (Rayhaan)
  // "rayhaan-lion": { inspiredBy: "", similarity: 0 }, // Rayhaan Lion (Rayhaan)
  // "rayhaan-imperia-intense": { inspiredBy: "", similarity: 0 }, // Rayhaan Imperia Intense (Rayhaan)
  // "rayhaan-corium": { inspiredBy: "", similarity: 0 }, // Rayhaan Corium (Rayhaan)
  // "pacific-rayhaan-parfum-homme-100ml": { inspiredBy: "", similarity: 0 }, // Pacific Rayhaan Parfum Homme 100ml (Rayhaan)
  // "proud-of-you-amber": { inspiredBy: "", similarity: 0 }, // Proud of You Amber (Fragrance World)
  // "venti": { inspiredBy: "", similarity: 0 }, // Venti (Fragrance World)
  // "bois-de-bois": { inspiredBy: "", similarity: 0 }, // Bois De Bois (Fragrance World)
  // "fantasme-jean-lowe": { inspiredBy: "", similarity: 0 }, // Fantasme Jean Lowe (Maison Alhambra)
  // "summer-vibes-jean-lowe": { inspiredBy: "", similarity: 0 }, // Summer Vibes Jean Lowe (Maison Alhambra)
  // "aether": { inspiredBy: "", similarity: 0 }, // Aether (French Avenue)
  // "ebene": { inspiredBy: "", similarity: 0 }, // Ebene (Maison Alhambra)
  // "optimystic": { inspiredBy: "", similarity: 0 }, // Optimystic (Fragrance World)
  // "the-kingdom-pour-homme": { inspiredBy: "", similarity: 0 }, // The Kingdom Pour Homme (Lattafa)
  // "the-kingdom": { inspiredBy: "", similarity: 0 }, // The Kingdom (المملكة) (Lattafa)
  // "qaed-al-fursan": { inspiredBy: "", similarity: 0 }, // Qaed Al Fursan (Lattafa)
  // "now-rave": { inspiredBy: "", similarity: 0 }, // Now Rave (Lattafa)
  // "his-confession": { inspiredBy: "", similarity: 0 }, // His Confession (Lattafa)
  // "musamam-white-intense": { inspiredBy: "", similarity: 0 }, // Musamam White Intense (Lattafa)
  // "musamam": { inspiredBy: "", similarity: 0 }, // Musamam (Lattafa)
  // "musamam-black-intense": { inspiredBy: "", similarity: 0 }, // Musamam Black Intense (Lattafa)
  // "urban-man-elixir": { inspiredBy: "", similarity: 0 }, // Urban Man Elixir (Armaf)
  // "atheeri": { inspiredBy: "", similarity: 0 }, // Atheeri (Lattafa)
  // "nora": { inspiredBy: "", similarity: 0 }, // Nora (Lattafa)
  // "lattafa-haya": { inspiredBy: "", similarity: 0 }, // Lattafa Haya (Lattafa)
  // "eclaire-banoffi": { inspiredBy: "", similarity: 0 }, // Eclaire Banoffi (Lattafa)
  // "yara-elixir": { inspiredBy: "", similarity: 0 }, // Yara Elixir (Lattafa)
  // "ana-abiyedh-coral": { inspiredBy: "", similarity: 0 }, // Ana Abiyedh Coral (Lattafa)
  // "rayhaan-floriana": { inspiredBy: "", similarity: 0 }, // Rayhaan Floriana (Rayhaan)
  // "rayhaan-ayka": { inspiredBy: "", similarity: 0 }, // Rayhaan Ayka (Rayhaan)
  // "rayhaan-pretty-in-pink": { inspiredBy: "", similarity: 0 }, // Rayhaan Pretty In Pink (Rayhaan)
  // "jouri": { inspiredBy: "", similarity: 0 }, // Jouri (Lattafa)
  // "inizio-for-her-edp-100ml": { inspiredBy: "", similarity: 0 }, // Inizio for Her EDP 100ml (Fragrance World)
  // "yes-i-am-the-queen-lady": { inspiredBy: "", similarity: 0 }, // Yes I Am The Queen Lady (Geparlys)
  // "prohibit-rouge": { inspiredBy: "", similarity: 0 }, // Prohibit Rouge (Fragrance World)
  // "eclat-de-lune": { inspiredBy: "", similarity: 0 }, // Eclat De Lune (Maison Alhambra)
  // "ideal-l-intense": { inspiredBy: "", similarity: 0 }, // Ideal L'intense (Fragrance World)
  // "noor": { inspiredBy: "", similarity: 0 }, // Noor (Riiffs)
  // "eclaire-pistache": { inspiredBy: "", similarity: 0 }, // Eclaire Pistache (Lattafa)
  // "her-confession": { inspiredBy: "", similarity: 0 }, // Her Confession (Lattafa)
  // "irida-extrait": { inspiredBy: "", similarity: 0 }, // Irida Extrait (French Avenue)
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
