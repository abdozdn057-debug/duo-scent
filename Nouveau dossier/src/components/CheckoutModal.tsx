"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ProductImage } from "./ProductImage";
import {
  X,
  Banknote,
  Truck,
  ShieldCheck,
  Loader2,
  MapPin,
  Phone,
  User,
  Home,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  GOOGLE_SHEETS_WEBAPP_URL,
  MOROCCAN_CITIES,
  type SubmittedOrderSummary,
} from "@/lib/catalog-data";

export function CheckoutModal() {
  const {
    cart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    setOrderConfirmation,
    subtotalMad,
    shippingMad,
    totalMad,
    clearCart,
  } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Casablanca");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleClose = useCallback(() => {
    if (submitting) return;
    setErrorMsg(null);
    setIsCheckoutOpen(false);
  }, [submitting, setIsCheckoutOpen]);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCheckoutOpen, handleClose]);

  if (!isCheckoutOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();
    const trimmedNote = notes.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Veuillez saisir votre nom complet.");
      return;
    }

    const cleanedDigits = trimmedPhone.replace(/\D/g, "");
    if (cleanedDigits.length < 9) {
      setErrorMsg(
        "Veuillez saisir un numéro de téléphone marocain valide (ex: 06 12 34 56 78)."
      );
      return;
    }

    if (!city) {
      setErrorMsg("Veuillez sélectionner votre ville de livraison.");
      return;
    }

    if (trimmedAddress.length < 5) {
      setErrorMsg("Veuillez préciser votre adresse complète de livraison.");
      return;
    }

    if (cart.length === 0) {
      setErrorMsg("Votre panier est vide.");
      return;
    }

    const produits = cart
      .map(({ product, quantity }) => `${product.name} (x${quantity})`)
      .join(", ");
    const total = `${totalMad} MAD`;

    const sheetPayload = {
      nom: trimmedName,
      telephone: trimmedPhone,
      ville: city,
      adresse: trimmedAddress,
      note: trimmedNote,
      produits,
      total,
    };

    const snapshotItems = cart.map(({ product, quantity }) => ({
      name: product.name,
      brand: product.brand,
      priceMad: product.priceMad,
      quantity,
    }));

    const dbPayload = {
      fullName: trimmedName,
      phone: trimmedPhone,
      city,
      address: trimmedAddress,
      notes: trimmedNote,
      items: cart.map(({ product, quantity }) => ({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brand: product.brand,
        priceMad: product.priceMad,
        quantity,
        imagePrimary: product.imagePrimary,
        volumeMl: product.volumeMl,
      })),
    };

    setSubmitting(true);

    try {
      // Send order row to Google Sheets Web App (returns an opaque response under no-cors)
      await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sheetPayload),
      });

      // Also persist locally for order tracking ("Suivre ma commande") without blocking Google Sheets confirmation
      let orderNumber: string | undefined;
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dbPayload),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.order?.orderNumber) {
            orderNumber = String(data.order.orderNumber);
          }
        }
      } catch {
        // Keep confirmation flowing since Google Sheets submission already succeeded
      }

      const summary: SubmittedOrderSummary = {
        orderNumber,
        nom: trimmedName,
        telephone: trimmedPhone,
        ville: city,
        adresse: trimmedAddress,
        note: trimmedNote,
        produits,
        items: snapshotItems,
        subtotalMad,
        shippingMad,
        totalMad,
        total,
      };

      // Reset form, clear cart, close checkout modal, and show luxury confirmation
      setFullName("");
      setPhone("");
      setCity("Casablanca");
      setAddress("");
      setNotes("");
      setErrorMsg(null);
      clearCart();
      setIsCheckoutOpen(false);
      setOrderConfirmation(summary);
    } catch {
      setErrorMsg(
        "Impossible d’envoyer votre commande pour le moment. Vérifiez votre connexion internet et réessayez."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F8F8F8] rounded-2xl border border-[#C5A059]/45 shadow-[0_30px_90px_rgba(0,0,0,0.75)] overflow-hidden my-auto max-h-[94vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Obsidian Header */}
        <div className="bg-[#0F0F0F] text-[#F8F8F8] px-6 sm:px-8 py-5 flex items-center justify-between border-b border-[#C5A059]/35">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#D9BD7F] font-semibold block">
              Commande Rapide Maroc • Paiement à la livraison
            </span>
            <h2
              id="checkout-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold"
            >
              Finaliser ma Commande (COD)
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            disabled={submitting}
            aria-label="Fermer"
            className="p-2 rounded-full text-[#E8E2D5]/80 hover:text-[#D9BD7F] hover:bg-white/10 disabled:opacity-40 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ONE-PAGE CASH ON DELIVERY FORM */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Form Inputs */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium"
              >
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Nom complet */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="cod-nom"
                  className="block text-xs font-bold uppercase tracking-wider text-[#2B2926] mb-1.5"
                >
                  Nom complet *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#9F7D3A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="cod-nom"
                    name="nom"
                    type="text"
                    required
                    autoComplete="name"
                    disabled={submitting}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex : Yassine El Mansouri"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#0F0F0F]/15 focus:border-[#C5A059] outline-none text-sm text-[#0F0F0F] disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Téléphone */}
              <div>
                <label
                  htmlFor="cod-telephone"
                  className="block text-xs font-bold uppercase tracking-wider text-[#2B2926] mb-1.5"
                >
                  Téléphone (Maroc) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#9F7D3A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="cod-telephone"
                    name="telephone"
                    type="tel"
                    required
                    autoComplete="tel"
                    disabled={submitting}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="06 61 23 45 67"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#0F0F0F]/15 focus:border-[#C5A059] outline-none text-sm text-[#0F0F0F] tabular-nums disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Ville */}
              <div>
                <label
                  htmlFor="cod-ville"
                  className="block text-xs font-bold uppercase tracking-wider text-[#2B2926] mb-1.5"
                >
                  Ville *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#9F7D3A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="cod-ville"
                    name="ville"
                    required
                    disabled={submitting}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#0F0F0F]/15 focus:border-[#C5A059] outline-none text-sm text-[#0F0F0F] cursor-pointer disabled:opacity-60"
                  >
                    {MOROCCAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Adresse complète */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="cod-adresse"
                  className="block text-xs font-bold uppercase tracking-wider text-[#2B2926] mb-1.5"
                >
                  Adresse complète *
                </label>
                <div className="relative">
                  <Home className="w-4 h-4 text-[#9F7D3A] absolute left-3.5 top-3.5" />
                  <textarea
                    id="cod-adresse"
                    name="adresse"
                    required
                    rows={2}
                    autoComplete="street-address"
                    disabled={submitting}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Quartier, boulevard/rue, n° d’immeuble ou point de repère..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#0F0F0F]/15 focus:border-[#C5A059] outline-none text-sm text-[#0F0F0F] resize-none disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Note optionnelle */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="cod-note"
                  className="block text-xs font-medium text-[#55524D] mb-1"
                >
                  Note pour le livreur (optionnel)
                </label>
                <input
                  id="cod-note"
                  name="note"
                  type="text"
                  disabled={submitting}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex : Livraison souhaitée l’après-midi, emballage cadeau..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0F0F0F]/12 focus:border-[#C5A059] outline-none text-xs text-[#0F0F0F] disabled:opacity-60"
                />
              </div>
            </div>

            {/* COD Payment Method Box */}
            <div className="p-4 rounded-xl bg-[#F1F1F1] border border-[#C5A059]/45 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#0F0F0F] text-[#D9BD7F] flex items-center justify-center shrink-0">
                <Banknote className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center flex-wrap gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0F0F0F]">
                    Paiement à la livraison (Cash on Delivery)
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#C5A059]/25 text-[#7A5E26] text-[10px] font-bold">
                    SÉLECTIONNÉ
                  </span>
                </div>
                <p className="text-xs text-[#55524D] mt-0.5 leading-relaxed">
                  Payez uniquement en espèces (MAD / د.م.) lorsque le livreur
                  vous remet votre colis en main propre.
                </p>
              </div>
            </div>
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-5 bg-[#F1F1F1] p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-[#0F0F0F]/10 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F0F0F] mb-4">
                Votre Sélection ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h3>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map(({ product, quantity }) => (
                  <div
                    key={product.slug}
                    className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-[#0F0F0F]/[0.07]"
                  >
                    <ProductImage
                      src={product.imagePrimary}
                      alt={product.name}
                      className="w-12 h-14 object-cover rounded-lg shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-sm font-semibold text-[#0F0F0F] truncate">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-[#6E6962]">
                        Qté : {quantity} × {product.priceMad} MAD
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#0F0F0F] tabular-nums shrink-0">
                      {product.priceMad * quantity} MAD
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[#0F0F0F]/10 space-y-2 text-xs">
                <div className="flex justify-between text-[#55524D]">
                  <span>Sous-total</span>
                  <span className="font-semibold text-[#0F0F0F] tabular-nums">
                    {subtotalMad} MAD
                  </span>
                </div>
                <div className="flex justify-between text-[#55524D]">
                  <span>Livraison ({city})</span>
                  {shippingMad === 0 ? (
                    <span className="font-bold text-emerald-700">GRATUITE</span>
                  ) : (
                    <span className="font-semibold text-[#0F0F0F] tabular-nums">
                      {shippingMad} MAD
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-[#0F0F0F]/15">
                  <span className="text-sm font-bold text-[#0F0F0F]">
                    Total à payer
                  </span>
                  <span className="text-2xl font-bold text-[#0F0F0F] tabular-nums">
                    {totalMad} MAD{" "}
                    <span className="text-xs font-semibold text-[#7A5E26]">
                      (د.م.)
                    </span>
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="submit"
                disabled={submitting || cart.length === 0}
                aria-busy={submitting}
                className="w-full py-4 px-6 rounded-xl bg-brushed-gold text-[#0F0F0F] text-xs sm:text-sm font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-2 shadow-[0_12px_30px_rgba(197,160,89,0.38)] hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>Confirmer la commande ({totalMad} MAD)</>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-[#55524D] pt-1">
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-[#9F7D3A]" />
                  Expédition 24h–48h
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9F7D3A]" />
                  100% Authentique
                </span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
