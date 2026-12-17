"use client";

import React, { useState } from "react";
import { X, PackageSearch, Loader2, CheckCircle2, MapPin } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { Order } from "@/db/schema";

export function OrderTrackerModal() {
  const { isOrderTrackerOpen, setIsOrderTrackerOpen } = useStore();
  const [orderRef, setOrderRef] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);

  if (!isOrderTrackerOpen) return null;

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderRef.trim()) return;
    setLoading(true);
    setError(null);
    setOrder(null);

    try {
      const res = await fetch(
        `/api/orders?orderNumber=${encodeURIComponent(orderRef.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Commande introuvable.");
      } else {
        setOrder(data.order);
      }
    } catch {
      setError("Impossible de contacter le serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={() => setIsOrderTrackerOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-[#F8F8F8] rounded-2xl border border-[#C5A059]/45 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F0F0F] text-[#F8F8F8] px-6 py-5 flex items-center justify-between border-b border-[#C5A059]/30">
          <div className="flex items-center gap-2.5">
            <PackageSearch className="w-5 h-5 text-[#D9BD7F]" />
            <h2 className="font-serif text-2xl font-semibold">
              Suivre ma Commande
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOrderTrackerOpen(false)}
            aria-label="Fermer"
            className="p-1.5 rounded-full text-white/75 hover:text-[#D9BD7F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <form onSubmit={handleLookup} className="flex gap-2">
            <input
              type="text"
              value={orderRef}
              onChange={(e) => setOrderRef(e.target.value)}
              placeholder="Référence ex : DS-MA-123456"
              className="flex-1 px-4 py-3 rounded-xl bg-white border border-[#0F0F0F]/15 focus:border-[#C5A059] outline-none text-sm font-mono uppercase text-[#0F0F0F]"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-3 rounded-xl bg-[#0F0F0F] text-[#D9BD7F] text-xs font-bold uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#0F0F0F] transition-colors cursor-pointer"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Rechercher"
              )}
            </button>
          </form>

          {error && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 p-3 rounded-xl">
              {error}
            </p>
          )}

          {order && (
            <div className="p-5 rounded-xl bg-white border border-[#C5A059]/40 space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2.5 border-b border-black/10">
                <span className="font-mono font-bold text-sm text-[#0F0F0F]">
                  {order.orderNumber}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600/15 text-emerald-800 font-bold uppercase text-[10px]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Statut : {order.status}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[#55524D]">
                <MapPin className="w-3.5 h-3.5 text-[#9F7D3A]" />
                <span>
                  Destinataire : <strong>{order.fullName}</strong> —{" "}
                  {order.city}
                </span>
              </div>
              <div className="space-y-1 pt-1">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-[#2B2926]">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {item.priceMad * item.quantity} MAD
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between pt-2.5 border-t border-black/10 text-sm font-bold text-[#0F0F0F]">
                <span>Total (Paiement à la livraison)</span>
                <span className="text-[#9F7D3A] tabular-nums">
                  {order.totalMad} MAD (د.م.)
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
