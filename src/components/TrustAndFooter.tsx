"use client";

import React, { useState } from "react";
import {
  Banknote,
  Truck,
  ShieldCheck,
  MessageCircle,
  Send,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
  Loader2,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  FEATURED_BRANDS,
  WHATSAPP_INFO_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_INTERNATIONAL_DISPLAY,
  BRAND_TAGLINE,
} from "@/lib/catalog-data";
import { WhatsAppIcon, InstagramIcon, FacebookIcon, TikTokIcon } from "./icons";

export function TrustAndFooter() {
  const {
    applyCatalogFilter,
    setIsOrderTrackerOpen,
    toast,
  } = useStore();

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<{
    ok: boolean;
    msg: string;
  } | null>(null);

  // Contact Conciergerie state
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState(
    "Conseil Olfactif Personnalisé"
  );
  const [contactMessage, setContactMessage] = useState("");
  const [contactLoading, setContactLoading] = useState(false);
  const [contactStatus, setContactStatus] = useState<{
    ok: boolean;
    msg: string;
  } | null>(null);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterLoading(true);
    setNewsletterStatus(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterStatus({
          ok: false,
          msg: data.error || "Adresse e-mail invalide.",
        });
      } else {
        setNewsletterStatus({ ok: true, msg: data.message });
        setNewsletterEmail("");
      }
    } catch {
      setNewsletterStatus({
        ok: false,
        msg: "Erreur réseau. Veuillez réessayer.",
      });
    } finally {
      setNewsletterLoading(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactLoading(true);
    setContactStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          phone: contactPhone,
          email: contactEmail,
          subject: contactSubject,
          message: contactMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setContactStatus({
          ok: false,
          msg: data.error || "Veuillez vérifier vos informations.",
        });
      } else {
        setContactStatus({ ok: true, msg: data.message });
        setContactName("");
        setContactPhone("");
        setContactEmail("");
        setContactMessage("");
      }
    } catch {
      setContactStatus({
        ok: false,
        msg: "Impossible d’envoyer le message pour le moment.",
      });
    } finally {
      setContactLoading(false);
    }
  };


  return (
    <>
      {/* Conciergerie & Contact Section */}
      <section
        id="contact-conciergerie"
        className="py-16 sm:py-24 bg-[#F8F8F8] border-t border-[#0F0F0F]/[0.08] scroll-mt-24"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Concierge Details */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#9F7D3A] font-semibold block mb-2">
                  Conciergerie Duo Scent Maroc
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F0F0F] leading-tight">
                  Besoin d’un Conseil Olfactif sur Mesure ?
                </h2>
                <p className="text-sm text-[#55524D] mt-3 leading-relaxed">
                  Vous hésitez entre <em>Liquid Brun</em>, <em>9PM Rebel</em> ou{" "}
                  <em>Atheeri</em> ? Nos conseillers basés à Casablanca vous
                  accompagnent pour choisir votre sillage idéal ou composer un
                  coffret cadeau d’exception.
                </p>
              </div>

              <div className="space-y-3.5 text-xs sm:text-sm text-[#2B2926]">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0F0F0F] text-[#D9BD7F] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-[#0F0F0F]">
                      Atelier & Expédition Maroc
                    </strong>
                    <span className="text-[#6E6962]">
                      Quartier Racine / Maarif, Casablanca — Livraison nationale
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0F0F0F] text-[#D9BD7F] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-[#0F0F0F]">
                      Ligne Directe & WhatsApp
                    </strong>
                    <span className="text-[#6E6962] tabular-nums">
                      {WHATSAPP_DISPLAY} • Réponse rapide 7j/7
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0F0F0F] text-[#D9BD7F] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-[#0F0F0F]">
                      Délais de Livraison
                    </strong>
                    <span className="text-[#6E6962]">
                      24h Casablanca & Rabat • 24h–48h toutes villes du Maroc
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={WHATSAPP_INFO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold uppercase tracking-widest shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Commande Rapide sur WhatsApp
              </a>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="bg-white rounded-2xl border border-[#0F0F0F]/10 p-6 sm:p-8 shadow-[0_14px_45px_rgba(11,11,13,0.06)] space-y-4"
              >
                <h3 className="font-serif text-2xl font-semibold text-[#0F0F0F]">
                  Écrire à la Maison Duo Scent
                </h3>

                {contactStatus && (
                  <div
                    className={`p-3.5 rounded-xl text-xs font-medium border ${
                      contactStatus.ok
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-red-50 border-red-200 text-red-700"
                    }`}
                  >
                    {contactStatus.msg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2926] mb-1.5">
                      Votre Nom *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ex : Salma Bennani"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F8F8] border border-[#0F0F0F]/12 focus:border-[#C5A059] outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2926] mb-1.5">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="06 61 00 00 00"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F8F8] border border-[#0F0F0F]/12 focus:border-[#C5A059] outline-none text-sm tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2926] mb-1.5">
                      E-mail (optionnel)
                    </label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="votre@email.ma"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F8F8] border border-[#0F0F0F]/12 focus:border-[#C5A059] outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold uppercase tracking-wider text-[#2B2926] mb-1.5"
                    >
                      Sujet
                    </label>
                    <select
                      id="contact-subject"
                      aria-label="Sujet de la demande"
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F8F8F8] border border-[#0F0F0F]/12 focus:border-[#C5A059] outline-none text-sm cursor-pointer"
                    >
                      <option value="Conseil Olfactif Personnalisé">
                        Conseil Olfactif Personnalisé
                      </option>
                      <option value="Suivi de Commande">
                        Suivi de Commande
                      </option>
                      <option value="Coffret Cadeau / Mariage">
                        Coffret Cadeau / Événement
                      </option>
                      <option value="Autre demande">Autre demande</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#2B2926] mb-1.5">
                    Votre Message *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Dites-nous quelles notes ou quel parfum vous recherchez..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F8F8F8] border border-[#0F0F0F]/12 focus:border-[#C5A059] outline-none text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactLoading}
                  className="px-7 py-3.5 rounded-xl bg-[#0F0F0F] hover:bg-[#C5A059] text-[#D9BD7F] hover:text-[#0F0F0F] text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {contactLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Envoyer ma demande
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Moroccan E-Commerce Trust Bar */}
      <section className="bg-[#141418] border-t border-[#C5A059]/30 py-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <div className="w-11 h-11 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#D9BD7F] flex items-center justify-center shrink-0">
                <Banknote className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#F8F8F8]">
                  Paiement à la livraison
                </h3>
                <p className="text-xs text-[#E8E2D5]/70 mt-0.5 leading-relaxed">
                  Cash on Delivery en MAD (د.م.) — réglez en espèces à la
                  réception de votre colis.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <div className="w-11 h-11 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#D9BD7F] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#F8F8F8]">
                  Livraison rapide au Maroc
                </h3>
                <p className="text-xs text-[#E8E2D5]/70 mt-0.5 leading-relaxed">
                  Expédition soignée sous 24h–48h partout au Royaume. Gratuite
                  dès 400 MAD.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <div className="w-11 h-11 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#D9BD7F] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#F8F8F8]">
                  100% Authentique Garanti
                </h3>
                <p className="text-xs text-[#E8E2D5]/70 mt-0.5 leading-relaxed">
                  Flacons originaux scellés importés des maisons officielles de
                  Dubaï & Paris.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <div className="w-11 h-11 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#D9BD7F] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#F8F8F8]">
                  Commande Express WhatsApp
                </h3>
                <p className="text-xs text-[#E8E2D5]/70 mt-0.5 leading-relaxed">
                  Assistance client dédiée 7j/7 pour commander ou suivre votre
                  colis en direct.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Obsidian Luxury Footer */}
      <footer className="bg-[#0F0F0F] text-[#E8E2D5] border-t border-[#C5A059]/25 pt-16 pb-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Newsletter Row */}
          <div className="rounded-2xl bg-gradient-to-r from-[#151310] via-[#1A1610] to-[#121216] border border-[#C5A059]/35 p-6 sm:p-10 mb-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#D9BD7F] font-semibold mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Cercle Privé Duo Scent
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F8F8]">
                Recevez nos Nouveautés & Offres Privées au Maroc
              </h3>
              <p className="text-xs sm:text-sm text-[#E8E2D5]/70 mt-1">
                Soyez informé en avant-première des réassorts Liquid Brun, Yara
                Elixir et des éditions limitées.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[420px]">
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Votre adresse e-mail..."
                  className="flex-1 px-4 py-3.5 rounded-xl bg-black/55 border border-[#C5A059]/35 focus:border-[#D9BD7F] outline-none text-sm text-[#F8F8F8] placeholder:text-[#E8E2D5]/45"
                />
                <button
                  type="submit"
                  disabled={newsletterLoading}
                  className="px-6 py-3.5 rounded-xl bg-brushed-gold text-[#0F0F0F] text-xs font-bold uppercase tracking-[0.15em] hover:opacity-95 transition-opacity shrink-0 cursor-pointer"
                >
                  {newsletterLoading ? "Inscription..." : "S’inscrire"}
                </button>
              </form>
              {newsletterStatus && (
                <p
                  className={`text-xs mt-2 flex items-center gap-1.5 ${
                    newsletterStatus.ok ? "text-[#D9BD7F]" : "text-red-400"
                  }`}
                >
                  {newsletterStatus.ok && (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  {newsletterStatus.msg}
                </p>
              )}
            </div>
          </div>

          {/* 4-Column Footer Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div className="space-y-4">
              <div>
                <span className="font-serif text-2xl font-semibold tracking-[0.18em] text-[#F8F8F8]">
                  DUO SCENT
                </span>
                <span className="block text-[9px] uppercase tracking-[0.32em] text-[#C5A059] mt-1">
                  {BRAND_TAGLINE}
                </span>
              </div>
              <p className="text-xs text-[#E8E2D5]/70 leading-relaxed">
                Votre destination de référence au Maroc pour les parfums de
                niche orientaux et d’inspiration française. Prix affichés en
                Dirham Marocain (MAD / د.م.).
              </p>
              <a
                href={WHATSAPP_INFO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/40 text-white hover:bg-[#25D366]/20 transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                <span className="leading-tight">
                  <span className="block text-[10px] uppercase tracking-widest text-white/60">WhatsApp & Téléphone</span>
                  <span className="block text-base font-bold tabular-nums">{WHATSAPP_DISPLAY}</span>
                </span>
              </a>
              <div className="flex items-center gap-2.5 pt-1">
                {[
                  { label: "Instagram", href: "https://www.instagram.com/duoscent.parfums", Icon: InstagramIcon },
                  { label: "Facebook", href: "https://www.facebook.com/duoscent.ma", Icon: FacebookIcon },
                  { label: "TikTok", href: "https://www.tiktok.com/@duoscent.ma", Icon: TikTokIcon },
                  { label: "WhatsApp", href: WHATSAPP_INFO_URL, Icon: WhatsAppIcon },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-[#C5A059]/35 text-[#D9BD7F] hover:bg-[#C5A059] hover:text-[#0F0F0F] flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9BD7F] mb-4">
                Collections
              </h4>
              <ul className="space-y-2.5 text-xs text-[#E8E2D5]/75">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      applyCatalogFilter({
                        gender: "Homme",
                        tab: "all",
                        scrollToGrid: true,
                      })
                    }
                    className="hover:text-[#D9BD7F] transition-colors cursor-pointer"
                  >
                    Parfums Pour Homme
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      applyCatalogFilter({
                        gender: "Femme",
                        tab: "all",
                        scrollToGrid: true,
                      })
                    }
                    className="hover:text-[#D9BD7F] transition-colors cursor-pointer"
                  >
                    Parfums Pour Femme
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      applyCatalogFilter({
                        gender: "Unisex",
                        tab: "all",
                        scrollToGrid: true,
                      })
                    }
                    className="hover:text-[#D9BD7F] transition-colors cursor-pointer"
                  >
                    Créations Unisexes
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      applyCatalogFilter({
                        tab: "new",
                        gender: "all",
                        brand: "all",
                        note: "all",
                        scrollToGrid: true,
                      })
                    }
                    className="hover:text-[#D9BD7F] transition-colors cursor-pointer"
                  >
                    Nouveautés 2026
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9BD7F] mb-4">
                Maisons Officielles
              </h4>
              <ul className="space-y-2.5 text-xs text-[#E8E2D5]/75">
                {FEATURED_BRANDS.map((b) => (
                  <li key={b.name}>
                    <button
                      type="button"
                      onClick={() =>
                        applyCatalogFilter({
                          brand: b.name,
                          tab: "all",
                          scrollToGrid: true,
                        })
                      }
                      className="hover:text-[#D9BD7F] transition-colors cursor-pointer"
                    >
                      {b.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9BD7F] mb-4">
                Service Client Maroc
              </h4>
              <ul className="space-y-2.5 text-xs text-[#E8E2D5]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => setIsOrderTrackerOpen(true)}
                    className="hover:text-[#D9BD7F] transition-colors cursor-pointer"
                  >
                    Suivre ma commande (COD)
                  </button>
                </li>
                <li>Livraison : Casablanca, Rabat, Marrakech, Tanger, Agadir…</li>
                <li>Paiement : Espèces à la livraison (MAD / د.م.)</li>
                <li>
                  <a
                    href={WHATSAPP_INFO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D9BD7F] hover:underline inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Commander via WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#E8E2D5]/55">
            <p>
              © {new Date().getFullYear()} DUO SCENT MAROC. Tous droits
              réservés. Deux esprits, une seule signature.
            </p>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#D9BD7F]">
                Paiement à la livraison 🇲🇦
              </span>
              <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10">
                Devise : MAD (د.م.)
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Order Pill */}
      <a
        href={WHATSAPP_INFO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Contacter Duo Scent sur WhatsApp (${WHATSAPP_INTERNATIONAL_DISPLAY})`}
        className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5"
      >
        <span className="hidden sm:block opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 px-3.5 py-2 rounded-full bg-[#0F0F0F] text-white text-xs font-semibold border border-[#C5A059]/40 shadow-lg whitespace-nowrap">
          Besoin d’aide ? {WHATSAPP_DISPLAY}
        </span>
        <span className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-[0_14px_35px_rgba(37,211,102,0.5)] group-hover:scale-105 transition-transform">
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          <WhatsAppIcon className="relative w-7 h-7 sm:w-8 sm:h-8" />
        </span>
      </a>

      {/* Luxury Micro-Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#0F0F0F] text-[#F8F8F8] border border-[#C5A059]/60 shadow-[0_18px_40px_rgba(0,0,0,0.55)] flex items-center gap-2.5 text-xs font-medium whitespace-nowrap">
          <CheckCircle2 className="w-4 h-4 text-[#D9BD7F] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
