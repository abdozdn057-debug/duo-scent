"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface Scene3DProps {
  children: React.ReactNode;
  /** Extra classes for the perspective stage wrapper. */
  className?: string;
  /** Max pointer-tilt in degrees (mouse interaction). Default 7. */
  intensity?: number;
  /** Amplitude of the slow cinematic auto-rotation in degrees. Default 5. */
  autoAmplitude?: number;
  /** Studio lighting overlays. "studio" = highlight + vignette, "subtle" = light highlight only. */
  lighting?: "studio" | "subtle" | "none";
}

/**
 * PerfumeStage3D — lightweight cinematic 3D presentation built on pure
 * CSS 3D (perspective + rotateX/rotateY) driven by a single rAF loop.
 *
 * - Slow, soft auto-rotation (sinusoidal, ~10s breathing cycle) → luxury ad vibe.
 * - Subtle mouse tilt layered on top with smooth lerp (pointerType "mouse" only,
 *   so touch scrolling is never hijacked).
 * - Soft studio lighting (specular highlight + vignette) and a depth shadow
 *   under the floating card.
 * - Plain-image fallback only when `prefers-reduced-motion: reduce` is set.
 *   Mobile and desktop get the exact same behaviour/ratios — no bottle ever
 *   changes size (rotation only, zero scaling of the card).
 * - rAF paused while the card is off-screen or the tab is hidden
 *   (IntersectionObserver), so grid cards cost ~nothing when idle.
 *
 * No data, links, names or cart logic is touched — this is a pure visual wrapper.
 */
export function PerfumeStage3D({
  children,
  className = "",
  intensity = 7,
  autoAmplitude = 5,
  lighting = "studio",
}: Scene3DProps) {
  const [enabled, setEnabled] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(true);
  const pointerRef = useRef({ active: false, x: 0, y: 0 });
  const stateRef = useRef({ rx: 0, ry: 0 });
  const rafRef = useRef<number | null>(null);

  // Disable entirely (plain-image fallback) only if the user asked for
  // reduced motion. Mobile keeps the same 3D treatment as desktop.
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!motionQuery.matches);
    update();
    motionQuery.addEventListener("change", update);
    return () => motionQuery.removeEventListener("change", update);
  }, []);

  // Single rAF loop: slow cinematic rotation + smooth pointer tilt.
  useEffect(() => {
    if (!enabled) return;
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;

    // Pause all work while the card is off-screen.
    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "160px" }
    );
    io.observe(stage);

    const loop = (t: number) => {
      rafRef.current = requestAnimationFrame(loop);
      if (!visibleRef.current || document.hidden) return;

      const p = pointerRef.current;
      const s = stateRef.current;
      const targetY =
        Math.sin(t * 0.00055) * autoAmplitude + (p.active ? p.x * intensity : 0);
      const targetX =
        Math.sin(t * 0.00085 + 1.6) * (autoAmplitude * 0.4) -
        (p.active ? p.y * intensity : 0);

      s.ry += (targetY - s.ry) * 0.06;
      s.rx += (targetX - s.rx) * 0.06;
      // Rotation only — NO scaling, so every card keeps the exact same size.
      card.style.transform = `rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg)`;
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      io.disconnect();
    };
  }, [enabled, intensity, autoAmplitude]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return; // touch scroll stays untouched
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current = {
      active: true,
      x: Math.max(-1, Math.min(1, x)),
      y: Math.max(-1, Math.min(1, y)),
    };
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.active = false;
  }, []);

  // Fallback: plain image, exactly as before (mobile / reduced-motion / no JS).
  if (!enabled) return <>{children}</>;

  return (
    <div
      ref={stageRef}
      // NOTE: no positioning classes here — the caller fully controls the
      // stage's size/position via `className` (e.g. "absolute inset-0"),
      // so it can never shrink to auto-height and swallow the image.
      className={`[perspective:1200px] ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Soft depth shadow floating under the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[6%] bottom-0 h-[16%] translate-y-[8%] bg-[radial-gradient(50%_100%_at_50%_100%,rgba(0,0,0,0.45),transparent_72%)] blur-md"
      />

      {/* The rotating layer always fills the stage exactly — same box as the
          plain fallback, so bottle sizes never change between cards. */}
      <div
        ref={cardRef}
        className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
        style={{ transform: "rotateX(0deg) rotateY(0deg)" }}
      >
        {children}

        {/* Soft studio lighting — specular highlight */}
        {lighting !== "none" && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 mix-blend-soft-light bg-[radial-gradient(120%_90%_at_28%_16%,rgba(255,246,224,0.38),transparent_55%)] ${
              lighting === "subtle" ? "opacity-60" : ""
            }`}
          />
        )}
        {/* Cinematic vignette for depth */}
        {lighting === "studio" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(140%_110%_at_50%_125%,rgba(8,6,2,0.45),transparent_58%)]"
          />
        )}
      </div>
    </div>
  );
}
