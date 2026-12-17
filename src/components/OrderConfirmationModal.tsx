"use client";

import React, { useEffect, useState } from "react";
import { X, CheckCircle2, Copy, Check, Sparkles, Truck, Banknote } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  BRAND_TAGLINE,
  WHATSAPP_INTERNATIONAL_DISPLAY,
  buildOrderConfirmationWhatsAppUrl,
} from "@/lib/catalog-data";
import { WhatsAppIcon } from "./icons";

export function OrderConfirmationModal() {
  const { orderConfirmation, setOrderConfirmation } = useStore();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!orderConfirmation) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOrderConfirmation(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [orderConfirmation, setOrderConfirmation]);

  if (!orderConfirmation) return null;

  const order = orderConfirmation;
  const whatsappUrl = buildOrderConfirmationWhatsAppUrl(order);

  const handleClose = () => {
    setCopied(false);
    setOrderConfirmation(null);
  };

  const handleCopyRef = () => {
    if (!order.orderNumber) return;
    navigator.clipboard?.writeText(order.orderNumber).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-confirmation-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#F8F8F8] rounded-2xl border border-[#C5A059]/55 shadow-[0_32px_100px_rgba(0,0,0,0.8)] overflow-hidden my-auto max-h-[94vh] overflow-y-auto animate-[fadeInUp_0.28s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Brushed gold accent top bar */}
        <div className="h-1 w-full bg-brushed-gold" />

        {/* Matte black luxury header */}
        <div className="relative bg-[#0F0F0F] text-[#F8F8F8] px-6 sm:px-8 pt-8 pb-7 text-center border-b border-[#C5A059]/35">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer la confirmation"
            className="absolute top-4 right-4 p-2 rounded-full text-white/70 hover:text-[#D9BD7F] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-gradient-to-br from-[#C5A059]/25 to-[#C5A059]/5 border border-[#C5A059]/70 flex items-center justify-center shadow-[0_0_35px_rgba(197,160,89,0.3)]">
            <CheckCircle2 className="w-9 h-9 text-[#D9BD7F]" strokeWidth={1.75} />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 text-[10px] uppercase tracking-[0.24em] text-[#D9BD7F] font-semibold">
            <Sparkles className="w-3 h-3" />
            Duo Scent • Commande confirmée
          </div>

          <h2
            id="order-confirmation-title"
            className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-3 leading-tight"
          >
            Merci {order.nom}
          </h2>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C5A059]/80 mt-1">
            {BRAND_TAGLINE}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-5">
          {/* Exact French confirmation message */}
          <p className="text-center text-sm sm:text-[15px] text-[#1F1F1F] leading-relaxed font-medium">
            Merci ! Votre commande a été enregistrée avec succès. Notre équipe
            vous contactera bientôt sur WhatsApp/Téléphone pour confirmer la
            livraison.
          </p>

          {/* Optional tracking reference */}
          {order.orderNumber && (
            <div className="p-4 rounded-xl bg-[#0F0F0F] text-white border border-[#C5A059]/45 flex items-center justify-between gap-3">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C5A059]">
                  Référence de suivi
                </span>
                <span className="font-mono text-lg sm:text-xl font-bold text-[#D9BD7F]">
                  {order.orderNumber}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyRef}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    Copié
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#D9BD7F]" />
                    Copier
                  </>
                )}
              </button>
            </div>
          )}

          {/* Sleek order summary card */}
          <div className="p-5 rounded-xl bg-white border border-black/10 space-y-2.5 text-xs">
            <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#9A7836] pb-1.5 border-b border-black/[0.06]">
              Récapitulatif de votre commande
            </p>

            <div className="flex justify-between gap-4">
              <span className="text-[#6A6A6A] shrink-0">Produits :</span>
              <span className="font-semibold text-[#0F0F0F] text-right">
                {order.produits}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-[#6A6A6A] shrink-0">Téléphone :</span>
              <span className="font-semibold text-[#0F0F0F] tabular-nums text-right">
                {order.telephone}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-[#6A6A6A] shrink-0">Livraison :</span>
              <span className="font-semibold text-[#0F0F0F] text-right">
                {order.adresse}, {order.ville}
              </span>
            </div>

            {order.note && (
              <div className="flex justify-between gap-4">
                <span className="text-[#6A6A6A] shrink-0">Note :</span>
                <span className="text-[#2B2B2B] italic text-right">
                  {order.note}
                </span>
              </div>
            )}

            <div className="flex justify-between gap-4">
              <span className="text-[#6A6A6A] shrink-0">Frais de port :</span>
              {order.shippingMad === 0 ? (
                <span className="font-bold text-emerald-700">GRATUITE</span>
              ) : (
                <span className="font-semibold text-[#0F0F0F] tabular-nums">
                  {order.shippingMad} MAD
                </span>
              )}
            </div>

            <div className="flex justify-between items-baseline pt-2.5 mt-1 border-t border-black/10 text-sm">
              <span className="font-bold text-[#0F0F0F]">
                Total à payer à la livraison
              </span>
              <span className="font-bold text-base text-[#9A7836] tabular-nums">
                {order.total}{" "}
                <span className="text-xs font-medium">(د.م.)</span>
              </span>
            </div>
          </div>

          {/* Primary WhatsApp CTA + Continue Shopping */}
          <div className="space-y-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1FB959] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2.5 shadow-[0_12px_28px_rgba(37,211,102,0.32)] transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Envoyer le récapitulatif sur WhatsApp
            </a>
            <p className="text-[11px] text-center text-[#6A6A6A] tabular-nums">
              WhatsApp officiel Duo Scent : {WHATSAPP_INTERNATIONAL_DISPLAY}
            </p>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3.5 px-5 rounded-xl bg-[#0F0F0F] hover:bg-[#1E1E1E] text-[#D9BD7F] text-xs font-bold uppercase tracking-[0.16em] border border-[#C5A059]/30 transition-colors cursor-pointer mt-1"
            >
              Continuer mes achats
            </button>
          </div>

          <div className="flex items-center justify-center gap-5 pt-2 text-[11px] text-[#6A6A6A] border-t border-black/[0.06]">
            <span className="inline-flex items-center gap-1.5">
              <Banknote className="w-3.5 h-3.5 text-[#9A7836]" />
              Paiement à la livraison
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#9A7836]" />
              Livraison 24h–48h
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
