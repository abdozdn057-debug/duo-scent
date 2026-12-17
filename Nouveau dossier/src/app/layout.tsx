import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Duo Scent | Two Minds, One Signature. – Parfums de luxe au Maroc",
  description:
    "Duo Scent – 43 parfums authentiques Lattafa, French Avenue, Maison Alhambra, Paris Corner, Fragrance World, Rayhaan, Riiffs, Geparlys & Afnan. Prix en MAD (د.م.), paiement à la livraison, livraison rapide partout au Maroc et commande WhatsApp au 06 60 51 57 24.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="bg-[#F8F8F8] text-[#111113] font-sans antialiased selection:bg-[#C5A059] selection:text-[#0F0F0F]">
        {children}
      </body>
    </html>
  );
}
