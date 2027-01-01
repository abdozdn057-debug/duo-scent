"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Sparkles,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import { HERO_SLIDES, buildProductWhatsAppUrl } from "@/lib/catalog-data";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/db/schema";
import { WhatsAppIcon } from "./icons";

const SLIDE_THEMES: Record<
  string,
  {
    bgFallback: string;
    bigWord: string;
    notes: string[];
    decantPrice: number;
    bottlePng: string;
    decantPng: string;
    video360: string;
  }
> = {
  "slide-urban-man": {
    bgFallback: "bg-[#140F06]",
    bigWord: "URBAN MAN",
    notes: ["Bergamote", "Lavande", "Ambroxan"],
    decantPrice: 55,
    bottlePng: "/images/products/urban-man-bottle.png",
    decantPng: "/images/decants/urban-man-elixir.png",
    video360: "/videos/urban-man-360.mp4",
  },
  "slide-musamam-black": {
    bgFallback: "bg-[#0D0E10]",
    bigWord: "MUSAMAM",
    notes: ["Lavande", "Fève Tonka", "Cèdre"],
    decantPrice: 65,
    bottlePng: "/images/products/musamam-black-bottle.png",
    decantPng: "/images/decants/musamam-black-intense.png",
    video360: "/videos/musamam-black-360.mp4",
  },
  "slide-prohibit-rouge": {
    bgFallback: "bg-[#160508]",
    bigWord: "PROHIBIT",
    notes: ["Tubéreuse", "Fleur d'oranger", "Patchouli"],
    decantPrice: 45,
    bottlePng: "/images/products/prohibit-rouge-bottle.png",
    decantPng: "/images/decants/prohibit-rouge.png",
    video360: "/videos/prohibit-rouge-360.mp4",
  },
  "slide-proud-of-you": {
    bgFallback: "bg-[#190D06]",
    bigWord: "PROUD",
    notes: ["Châtaigne", "Vanille", "Ambre"],
    decantPrice: 45,
    bottlePng: "/images/products/proud-of-you-bottle.png",
    decantPng: "/images/decants/proud-of-you-intense.png",
    video360: "/videos/proud-of-you-360.mp4",
  },
};

const DEFAULT_THEME = {
  bgFallback: "bg-[#111315]",
  bigWord: "DUO SCENT",
  notes: ["Boisé", "Ambré", "Intense"],
  decantPrice: 55,
  bottlePng: "",
  decantPng: "",
  video360: "",
};

export function HeroCarousel() {
  const { products, addToCart, setQuickViewProduct } = useStore();
  const [current, setCurrent] = useState(0);
  const [selectedSize, setSelectedSize] = useState<"100ml" | "10ml">("100ml");
  const [qty, setQty] = useState(1);

  const desktopMediaRef = useRef<HTMLDivElement | null>(null);
  const mobileMediaRef = useRef<HTMLDivElement | null>(null);
  const desktopVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const mobileVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const nextSlide = useCallback(
    () => setCurrent((p) => (p + 1) % HERO_SLIDES.length),
    []
  );
  const prevSlide = useCallback(
    () => setCurrent((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length),
    []
  );

  // تحميل مسبق لتصاور القرعي الكبار والـ 10ml باش يتهزو من أول كليك
  useEffect(() => {
    Object.values(SLIDE_THEMES).forEach((t) => {
      if (t.bottlePng) {
        const preloadBottle = new Image();
        preloadBottle.src = t.bottlePng;
      }
      if (t.decantPng) {
        const preloadDecant = new Image();
        preloadDecant.src = t.decantPng;
      }
    });
  }, []);

  const slide = HERO_SLIDES[current];
  const theme = SLIDE_THEMES[slide.id] ?? DEFAULT_THEME;

  // دالة كتفرض التشغيل التلقائي (Autoplay) حتى فـ iOS / Android
  const forcePlayVideo = useCallback((video: HTMLVideoElement | null) => {
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // إلى كان المتصفح حابس Autoplay (بحال Low Power Mode)، كنعاودو نجربو مع أول لمسة
      });
    }
  }, []);

  // تشغيل الفيديو الحالي من البداية وإيقاف الفيديوهات الأخرى
  useEffect(() => {
    HERO_SLIDES.forEach((s, idx) => {
      const dVid = desktopVideoRefs.current[s.id];
      const mVid = mobileVideoRefs.current[s.id];

      if (idx === current) {
        if (dVid) {
          dVid.currentTime = 0;
          forcePlayVideo(dVid);
        }
        if (mVid) {
          mVid.currentTime = 0;
          forcePlayVideo(mVid);
        }
      } else {
        if (dVid) dVid.pause();
        if (mVid) mVid.pause();
      }
    });
  }, [current, forcePlayVideo]);

  // إلى كان Low Power Mode فـ iPhone حابس الفيديو، كيتشغل غير يلمس الكليان الشاشة
  useEffect(() => {
    const unlockAutoplay = () => {
      const activeSlide = HERO_SLIDES[current];
      if (!activeSlide) return;
      forcePlayVideo(desktopVideoRefs.current[activeSlide.id]);
      forcePlayVideo(mobileVideoRefs.current[activeSlide.id]);
    };

    window.addEventListener("touchstart", unlockAutoplay, {
      once: true,
      passive: true,
    });
    window.addEventListener("click", unlockAutoplay, { once: true });

    return () => {
      window.removeEventListener("touchstart", unlockAutoplay);
      window.removeEventListener("click", unlockAutoplay);
    };
  }, [current, forcePlayVideo]);

  // مؤقت احتياطي طويل (15 ثانية) غير إلى شي فيديو ما بغاش يخدم أبداً
  useEffect(() => {
    const t = setTimeout(nextSlide, 15000);
    return () => clearTimeout(t);
  }, [current, nextSlide]);

  useEffect(() => {
    setQty(1);
    setSelectedSize("100ml");
  }, [current]);

  const featured = slide.featuredSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is Product => Boolean(p));

  const activeProduct = featured[0];
  const unitPrice =
    selectedSize === "100ml"
      ? activeProduct?.priceMad ?? 299
      : theme.decantPrice;
  const totalPrice = unitPrice * qty;

  // أنيماسيون العرض البطيء: كتهز 100ml أو 10ml حسب الاختيار
  const triggerFlyToCart = (
    primarySrc: string,
    secondaryFallbackSrc: string,
    finalFallbackSrc: string,
    isDecant: boolean,
    onStarted?: () => void
  ) => {
    const isDesktop = window.innerWidth >= 1024;
    const startEl = isDesktop ? desktopMediaRef.current : mobileMediaRef.current;
    if (!startEl) {
      onStarted?.();
      return;
    }

    const startRect = startEl.getBoundingClientRect();
    const cartEl =
      document.getElementById("cart-icon") ||
      document.querySelector('[aria-label*="panier" i]') ||
      document.querySelector('[aria-label*="cart" i]');

    const endRect = cartEl
      ? cartEl.getBoundingClientRect()
      : {
          left: window.innerWidth - 52,
          top: 24,
          width: 32,
          height: 32,
        };

    const bottleWidth = isDecant
      ? isDesktop
        ? 110
        : 78
      : isDesktop
      ? 210
      : 125;
    const bottleHeight = isDecant
      ? isDesktop
        ? 220
        : 155
      : isDesktop
      ? 280
      : 165;

    const startX = startRect.left + startRect.width / 2 - bottleWidth / 2;
    const startY = startRect.top + startRect.height / 2 - bottleHeight / 2;
    const endX = endRect.left + endRect.width / 2 - bottleWidth / 2;
    const endY = endRect.top + endRect.height / 2 - bottleHeight / 2;

    const deltaX = endX - startX;
    const deltaY = endY - startY;

    const img = document.createElement("img");
    img.alt = "";
    Object.assign(img.style, {
      position: "fixed",
      left: `${startX}px`,
      top: `${startY}px`,
      width: `${bottleWidth}px`,
      height: `${bottleHeight}px`,
      objectFit: "contain",
      objectPosition: "center",
      background: "transparent",
      border: "none",
      filter: "drop-shadow(0 24px 32px rgba(0, 0, 0, 0.72))",
      zIndex: "9999",
      pointerEvents: "none",
      transformOrigin: "center center",
      willChange: "transform, opacity",
      opacity: "0",
    });

    let started = false;
    const startAnimation = () => {
      if (started) return;
      started = true;
      document.body.appendChild(img);
      onStarted?.();

      const animation = img.animate(
        [
          {
            transform: "translate3d(0px, 0px, 0) scale(0.95) rotate(0deg)",
            opacity: 0.98,
            offset: 0,
          },
          {
            transform: `translate3d(0px, ${isDesktop ? "-48px" : "-28px"}, 0) scale(1.18) rotate(-2deg)`,
            opacity: 1,
            offset: 0.3,
          },
          {
            transform: `translate3d(${deltaX * 0.25}px, ${deltaY * 0.22 - (isDesktop ? 70 : 38)}px, 0) scale(1.04) rotate(2deg)`,
            opacity: 1,
            offset: 0.52,
          },
          {
            transform: `translate3d(${deltaX * 0.75}px, ${deltaY * 0.72 - 22}px, 0) scale(0.52) rotate(6deg)`,
            opacity: 0.9,
            offset: 0.82,
          },
          {
            transform: `translate3d(${deltaX}px, ${deltaY}px, 0) scale(0.14) rotate(8deg)`,
            opacity: 0.1,
            offset: 1,
          },
        ],
        {
          duration: 1850,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );

      animation.onfinish = () => {
        img.remove();
        if (cartEl) {
          cartEl.animate(
            [
              { transform: "scale(1)" },
              { transform: "scale(1.3)" },
              { transform: "scale(0.94)" },
              { transform: "scale(1)" },
            ],
            { duration: 420, easing: "ease-out" }
          );
        }
      };
    };

    let fallbackStep = 0;
    img.onload = startAnimation;
    img.onerror = () => {
      if (
        fallbackStep === 0 &&
        secondaryFallbackSrc &&
        img.src !== secondaryFallbackSrc
      ) {
        fallbackStep = 1;
        img.src = secondaryFallbackSrc;
      } else if (
        fallbackStep <= 1 &&
        finalFallbackSrc &&
        img.src !== finalFallbackSrc
      ) {
        fallbackStep = 2;
        img.src = finalFallbackSrc;
      } else {
        startAnimation();
      }
    };

    img.src = primarySrc || secondaryFallbackSrc || finalFallbackSrc;
    if (img.complete && img.naturalWidth > 0) {
      startAnimation();
    }
  };

  const handleAdd = () => {
    if (activeProduct) {
      const isDecant = selectedSize === "10ml";
      const primaryImg = isDecant
        ? theme.decantPng || `/images/decants/${activeProduct.slug}.png`
        : theme.bottlePng;

      const productToAdd = isDecant
        ? {
            ...activeProduct,
            slug: `${activeProduct.slug}-decant-10ml`,
            name: `${activeProduct.name} — Décant 10 ml`,
            volumeMl: 10,
            priceMad: theme.decantPrice,
            imagePrimary: `/images/decants/${activeProduct.slug}.png`,
          }
        : activeProduct;

      triggerFlyToCart(
        primaryImg,
        theme.bottlePng,
        slide.image,
        isDecant,
        () => {
          setTimeout(() => {
            addToCart(productToAdd, qty, false);
          }, 1500);
        }
      );
    } else {
      document
        .getElementById("catalogue")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className={`relative w-full lg:h-[580px] ${theme.bgFallback} overflow-hidden select-none flex flex-col justify-between pt-0 pb-4 sm:pb-6 lg:py-12 transition-colors duration-700`}
    >
      {/* نسخة التيليفون: كل الفيديوهات محملين مسبقاً وكيبان غير الحالي */}
      <div
        ref={mobileMediaRef}
        onClick={() => activeProduct && setQuickViewProduct(activeProduct)}
        className="lg:hidden relative w-full aspect-[16/9] overflow-hidden cursor-pointer"
      >
        {HERO_SLIDES.map((s, idx) => {
          const sTheme = SLIDE_THEMES[s.id] ?? DEFAULT_THEME;
          const isActive = idx === current;
          return sTheme.video360 ? (
            <video
              key={`vid-mobile-${s.id}`}
              ref={(el) => {
                mobileVideoRefs.current[s.id] = el;
              }}
              src={sTheme.video360}
              poster={s.image}
              preload="auto"
              autoPlay
              loop
              muted
              playsInline
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
              onEnded={() => {
                if (isActive) nextSlide();
              }}
              className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-opacity duration-500 ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            />
          ) : (
            <img
              key={`bg-mobile-${s.id}`}
              src={s.image}
              alt={s.headline}
              className={`absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-opacity duration-500 ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            />
          );
        })}
      </div>

      {/* نسخة البيسي: كل الفيديوهات محملين مسبقاً وكيبان غير الحالي */}
      <div
        ref={desktopMediaRef}
        onClick={() => activeProduct && setQuickViewProduct(activeProduct)}
        className="hidden lg:block absolute inset-0 w-full h-full cursor-pointer"
      >
        {HERO_SLIDES.map((s, idx) => {
          const sTheme = SLIDE_THEMES[s.id] ?? DEFAULT_THEME;
          const isActive = idx === current;
          return sTheme.video360 ? (
            <video
              key={`vid-desktop-${s.id}`}
              ref={(el) => {
                desktopVideoRefs.current[s.id] = el;
              }}
              src={sTheme.video360}
              poster={s.image}
              preload="auto"
              autoPlay
              loop
              muted
              playsInline
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
              onEnded={() => {
                if (isActive) nextSlide();
              }}
              className={`absolute inset-0 w-full h-full object-contain object-center pointer-events-none transition-opacity duration-700 ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            />
          ) : (
            <img
              key={`bg-desktop-${s.id}`}
              src={s.image}
              alt={s.headline}
              className={`absolute inset-0 w-full h-full object-contain object-center pointer-events-none transition-opacity duration-700 ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            />
          );
        })}
      </div>

      {/* تظليل خفيف غير فـ الجناب فـ البيسي */}
      <div className="hidden lg:block pointer-events-none absolute inset-0 z-15 bg-gradient-to-r from-black/65 via-black/10 to-black/65" />
      <div className="hidden lg:block pointer-events-none absolute inset-0 z-15 bg-gradient-to-t from-black/55 via-transparent to-black/30" />

      {/* المحتوى الرئيسي */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-3 sm:px-6 lg:px-10 pt-3 lg:pt-0 my-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-2.5 sm:gap-4 lg:gap-4">
          {/* العمود الأيسر: الاسم، النوتات، الثمن */}
          <div
            key={`info-${slide.id}`}
            className="w-full lg:w-[340px] space-y-1.5 sm:space-y-3 lg:space-y-5 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 lg:px-3.5 lg:py-1 rounded-full bg-black/35 border border-[#C5A059]/45 backdrop-blur-md">
              <Sparkles
                className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#D9BD7F]"
                strokeWidth={1.6}
              />
              <span className="text-[9px] lg:text-[10px] font-semibold uppercase tracking-[0.16em] lg:tracking-[0.2em] text-[#D9BD7F]">
                {slide.eyebrow}
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-5xl font-semibold text-white leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)]">
              {activeProduct?.name ?? slide.headline}
            </h1>

            <div className="flex flex-wrap justify-center lg:justify-start gap-1.5 lg:gap-2">
              {theme.notes.map((note) => (
                <span
                  key={note}
                  className="px-2 py-0.5 lg:px-3 lg:py-1 rounded-full text-[9px] lg:text-[10px] uppercase tracking-[0.14em] lg:tracking-[0.16em] font-semibold bg-black/35 border border-white/20 text-white/90 backdrop-blur-md"
                >
                  {note}
                </span>
              ))}
            </div>

            <div className="flex items-baseline justify-center lg:block gap-2 pt-0 lg:pt-1">
              <span className="text-[9px] lg:text-[10px] uppercase tracking-[0.18em] text-white/70 lg:block">
                À partir de
              </span>
              <span className="font-serif text-2xl sm:text-3xl lg:text-5xl font-bold text-[#D9BD7F] tabular-nums drop-shadow-[0_4px_18px_rgba(0,0,0,0.7)]">
                {theme.decantPrice}{" "}
                <span className="text-sm lg:text-xl">MAD</span>
              </span>
            </div>
          </div>

          {/* فراغ فـ الوسط فـ البيسي */}
          <div className="hidden lg:block flex-1" aria-hidden="true" />

          {/* العمود الأيمن: اختيار الحجم 100ml / 10ml */}
          <div className="w-full max-w-[360px] lg:max-w-[330px] rounded-2xl lg:rounded-3xl bg-black/40 backdrop-blur-xl border border-white/15 p-3 sm:p-5 lg:p-6 shadow-[0_25px_70px_rgba(0,0,0,0.55)] space-y-2.5 sm:space-y-4 lg:space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5 lg:pb-3">
              <h2 className="font-serif text-sm sm:text-base lg:text-lg uppercase tracking-[0.12em] lg:tracking-[0.14em] text-white">
                Choisissez le format
              </h2>
              <span className="text-[9px] lg:text-[10px] uppercase tracking-wider text-[#D9BD7F] font-semibold">
                100% Authentique
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 lg:gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedSize("100ml")}
                className={`relative rounded-xl lg:rounded-2xl p-2 lg:p-3 text-left border transition-all cursor-pointer ${
                  selectedSize === "100ml"
                    ? "bg-[#C5A059] border-[#D9BD7F] text-[#0F0F0F] shadow-lg"
                    : "bg-black/35 border-white/15 text-white hover:border-[#C5A059]/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs lg:text-sm font-bold">100 ml</span>
                  {selectedSize === "100ml" && (
                    <Check className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                  )}
                </div>
                <span
                  className={`text-[10px] lg:text-[11px] block mt-0.5 ${
                    selectedSize === "100ml"
                      ? "text-[#0F0F0F]/80"
                      : "text-white/65"
                  }`}
                >
                  Flacon • {activeProduct?.priceMad ?? 299} MAD
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedSize("10ml")}
                className={`relative rounded-xl lg:rounded-2xl p-2 lg:p-3 text-left border transition-all cursor-pointer ${
                  selectedSize === "10ml"
                    ? "bg-[#C5A059] border-[#D9BD7F] text-[#0F0F0F] shadow-lg"
                    : "bg-black/35 border-white/15 text-white hover:border-[#C5A059]/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs lg:text-sm font-bold">10 ml</span>
                  {selectedSize === "10ml" && (
                    <Check className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                  )}
                </div>
                <span
                  className={`text-[10px] lg:text-[11px] block mt-0.5 ${
                    selectedSize === "10ml"
                      ? "text-[#0F0F0F]/80"
                      : "text-white/65"
                  }`}
                >
                  Décant • {theme.decantPrice} MAD
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2 lg:gap-2.5">
              <div className="flex items-center gap-1.5 lg:gap-2 rounded-full bg-black/45 border border-white/15 px-2 py-1.5 lg:px-2.5 lg:py-2 text-white">
                <button
                  type="button"
                  aria-label="Diminuer"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-5 h-5 lg:w-6 lg:h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                </button>
                <span className="w-4 lg:w-5 text-center text-xs lg:text-sm font-bold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Augmenter"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-5 h-5 lg:w-6 lg:h-6 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3 h-3 lg:w-3.5 lg:h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-1.5 lg:gap-2 py-2 lg:py-3 px-3 lg:px-4 rounded-full bg-brushed-gold text-[#0F0F0F] text-[11px] lg:text-xs font-bold uppercase tracking-[0.12em] hover:-translate-y-0.5 active:scale-95 transition-all shadow-lg cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                <span>{totalPrice} MAD</span>
              </button>
            </div>

            {activeProduct && (
              <a
                href={buildProductWhatsAppUrl(
                  `${activeProduct.name} (${selectedSize})`,
                  totalPrice
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 lg:gap-2 py-2 lg:py-2.5 rounded-full bg-[#25D366]/90 hover:bg-[#25D366] text-white text-[11px] lg:text-xs font-semibold uppercase tracking-[0.1em] lg:tracking-[0.12em] transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                Commander sur WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>

      {/* شريط الدوائر للتبديل بين العطور */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-3 sm:px-6 lg:px-10 pt-3 lg:pt-6 flex items-center justify-center gap-2 lg:gap-4">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Précédent"
          className="w-8 h-8 lg:w-9 lg:h-9 rounded-full border border-white/25 bg-black/40 backdrop-blur-md hover:bg-[#C5A059] hover:text-[#0F0F0F] text-white flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = idx === current;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={s.headline}
                className={`relative rounded-full overflow-hidden border-2 transition-all duration-500 cursor-pointer ${
                  isActive
                    ? "w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16 border-[#C5A059] scale-110 shadow-[0_0_25px_rgba(197,160,89,0.65)]"
                    : "w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 border-white/30 opacity-70 hover:opacity-100 hover:scale-105"
                }`}
              >
                <img
                  src={s.image}
                  alt={s.headline}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Suivant"
          className="w-8 h-8 lg:w-9 lg:h-9 rounded-full border border-white/25 bg-black/40 backdrop-blur-md hover:bg-[#C5A059] hover:text-[#0F0F0F] text-white flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
