import React from "react";
import { getCatalogProducts } from "@/db/bootstrap";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { DualGenderBanners } from "@/components/DualGenderBanners";
import { ProductCatalog } from "@/components/ProductCatalog";
import { NotesExplorer } from "@/components/NotesExplorer";
import { SignatureBanner } from "@/components/SignatureBanner";
import { TrustAndFooter } from "@/components/TrustAndFooter";
import { QuickViewModal } from "@/components/QuickViewModal";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";
import { OrderConfirmationModal } from "@/components/OrderConfirmationModal";
import { OrderTrackerModal } from "@/components/OrderTrackerModal";

export const dynamic = "force-dynamic";

export default async function DuoScentHomePage() {
  const products = await getCatalogProducts();

  return (
    <StoreProvider initialProducts={products}>
      <div className="min-h-screen flex flex-col bg-[#F8F8F8] text-[#111113]">
        {/* Sticky Obsidian & Gold Navigation */}
        <Navbar />

        <main className="flex-1">
          {/* 3-Slide Luxury Dark-Mode Hero Carousel */}
          <HeroCarousel />

          {/* Dual Gender Split Banners: Pour Lui & Pour Elle */}
          <DualGenderBanners />

          {/* Tabbed Best Sellers & New Arrivals 4-Column Grid */}
          <ProductCatalog />

          {/* Interactive "Recherche par Notes" Bar */}
          <NotesExplorer />

          {/* Marques Showcase + Duo Scent Signature Banner */}
          <SignatureBanner />
        </main>

        {/* Conciergerie Contact, Trust Bar, Newsletter, Footer & WhatsApp Quick-Order */}
        <TrustAndFooter />

        {/* Drawers & Modals */}
        <QuickViewModal />
        <CartDrawer />
        <WishlistDrawer />
        <CheckoutModal />
        <OrderConfirmationModal />
        <OrderTrackerModal />
      </div>
    </StoreProvider>
  );
}
