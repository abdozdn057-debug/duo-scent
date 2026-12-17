"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import type { Product } from "@/db/schema";
import {
  FREE_SHIPPING_THRESHOLD_MAD,
  STANDARD_SHIPPING_MAD,
  type CatalogTab,
  type SubmittedOrderSummary,
} from "@/lib/catalog-data";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CatalogFilterUpdate {
  gender?: string;
  brand?: string;
  note?: string;
  search?: string;
  tab?: CatalogTab;
  scrollToGrid?: boolean;
}

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotalMad: number;
  shippingMad: number;
  totalMad: number;
  freeShippingProgress: number;
  remainingForFreeShippingMad: number;

  wishlistSlugs: string[];
  toggleWishlist: (slug: string, productName?: string) => void;
  isWishlisted: (slug: string) => boolean;

  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isOrderTrackerOpen: boolean;
  setIsOrderTrackerOpen: (open: boolean) => void;

  orderConfirmation: SubmittedOrderSummary | null;
  setOrderConfirmation: (summary: SubmittedOrderSummary | null) => void;

  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  selectedGender: string;
  selectedBrand: string;
  selectedNote: string;
  searchQuery: string;
  activeTab: CatalogTab;
  setSearchQuery: (q: string) => void;
  applyCatalogFilter: (update: CatalogFilterUpdate) => void;
  resetFilters: () => void;

  toast: string | null;
  showToast: (msg: string) => void;
  expressBuyNow: (product: Product, quantity?: number) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "duo_scent_morocco_cart_v1";
const WISHLIST_STORAGE_KEY = "duo_scent_morocco_wishlist_v1";

export function StoreProvider({
  initialProducts,
  children,
}: {
  initialProducts: Product[];
  children: React.ReactNode;
}) {
  const [products] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistSlugs, setWishlistSlugs] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [orderConfirmation, setOrderConfirmation] =
    useState<SubmittedOrderSummary | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  const [selectedGender, setSelectedGender] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedNote, setSelectedNote] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<CatalogTab>("all");

  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Hydrate persisted cart & wishlist
  /* eslint-disable react-hooks/set-state-in-effect -- client-only localStorage hydration */
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed: { slug: string; quantity: number }[] =
          JSON.parse(savedCart);
        const restored: CartItem[] = [];
        for (const entry of parsed) {
          const matched = initialProducts.find((p) => p.slug === entry.slug);
          if (matched && entry.quantity > 0) {
            restored.push({ product: matched, quantity: entry.quantity });
          }
        }
        setCart(restored);
      }

      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        const parsedWish: string[] = JSON.parse(savedWishlist);
        if (Array.isArray(parsedWish)) {
          setWishlistSlugs(parsedWish);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, [initialProducts]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!hydrated) return;
    try {
      const serialized = cart.map((item) => ({
        slug: item.product.slug,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistSlugs));
    } catch {
      // Ignore storage errors
    }
  }, [wishlistSlugs, hydrated]);

  const addToCart = useCallback(
    (product: Product, quantity = 1, openDrawer = true) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.product.slug === product.slug
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [...prev, { product, quantity }];
      });
      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`« ${product.name} » ajouté au panier`);
      }
    },
    [showToast]
  );

  const expressBuyNow = useCallback((product: Product, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.slug === product.slug
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.max(updated[existingIndex].quantity, quantity),
        };
        return updated;
      }
      return [...prev, { product, quantity }];
    });
    setQuickViewProduct(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    setCart((prev) => prev.filter((item) => item.product.slug !== slug));
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.slug !== slug));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.slug === slug
          ? { ...item, quantity: Math.min(20, quantity) }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (slug: string, productName?: string) => {
      setWishlistSlugs((prev) => {
        const exists = prev.includes(slug);
        if (exists) {
          showToast(
            productName
              ? `« ${productName} » retiré des favoris`
              : "Retiré de votre liste d’envies"
          );
          return prev.filter((s) => s !== slug);
        } else {
          showToast(
            productName
              ? `« ${productName} » ajouté à vos favoris`
              : "Ajouté à votre liste d’envies"
          );
          return [...prev, slug];
        }
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (slug: string) => wishlistSlugs.includes(slug),
    [wishlistSlugs]
  );

  const applyCatalogFilter = useCallback((update: CatalogFilterUpdate) => {
    if (update.gender !== undefined) setSelectedGender(update.gender);
    if (update.brand !== undefined) setSelectedBrand(update.brand);
    if (update.note !== undefined) setSelectedNote(update.note);
    if (update.search !== undefined) setSearchQuery(update.search);
    if (update.tab !== undefined) setActiveTab(update.tab);

    if (update.scrollToGrid !== false) {
      const el = document.getElementById("catalogue");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, []);

  const resetFilters = useCallback(() => {
    setSelectedGender("all");
    setSelectedBrand("all");
    setSelectedNote("all");
    setSearchQuery("");
    setActiveTab("all");
  }, []);

  const totalItemsCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotalMad = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + item.product.priceMad * item.quantity,
        0
      ),
    [cart]
  );

  const shippingMad = useMemo(() => {
    if (subtotalMad === 0) return 0;
    return subtotalMad >= FREE_SHIPPING_THRESHOLD_MAD
      ? 0
      : STANDARD_SHIPPING_MAD;
  }, [subtotalMad]);

  const totalMad = subtotalMad + shippingMad;

  const freeShippingProgress = useMemo(() => {
    if (subtotalMad === 0) return 0;
    return Math.min(
      100,
      Math.round((subtotalMad / FREE_SHIPPING_THRESHOLD_MAD) * 100)
    );
  }, [subtotalMad]);

  const remainingForFreeShippingMad = useMemo(() => {
    return Math.max(0, FREE_SHIPPING_THRESHOLD_MAD - subtotalMad);
  }, [subtotalMad]);

  const value: StoreContextValue = {
    products,
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItemsCount,
    subtotalMad,
    shippingMad,
    totalMad,
    freeShippingProgress,
    remainingForFreeShippingMad,
    wishlistSlugs,
    toggleWishlist,
    isWishlisted,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    isOrderTrackerOpen,
    setIsOrderTrackerOpen,
    orderConfirmation,
    setOrderConfirmation,
    quickViewProduct,
    setQuickViewProduct,
    selectedGender,
    selectedBrand,
    selectedNote,
    searchQuery,
    activeTab,
    setSearchQuery,
    applyCatalogFilter,
    resetFilters,
    toast,
    showToast,
    expressBuyNow,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
