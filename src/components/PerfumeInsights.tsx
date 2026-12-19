"use client";

import React, { useState } from "react";
import type { PerfumeNotes } from "@/lib/catalog-data";

const TIERS = [
  { key: "top", label: "Tête", long: "NOTE(S) DE TÊTE" },
  { key: "heart", label: "Cœur", long: "NOTE(S) DE CŒUR" },
  { key: "base", label: "Fond", long: "NOTE(S) DE FOND" },
] as const;

function getRows(notes: PerfumeNotes) {
  return TIERS.map((t) => ({ ...t, items: notes[t.key] })).filter(
    (r) => r.items.length > 0
  );
}

/* ------------------------------------------------------------------ */
/* Visuels des ingrédients (fallback icons)                            */
/* ------------------------------------------------------------------ */
type IconKey =
  | "flower"
  | "pod"
  | "stick"
  | "spice"
  | "citrus"
  | "fruit"
  | "nut"
  | "leaf"
  | "drop"
  | "leather"
  | "smoke"
  | "wood"
  | "amber"
  | "sweet"
  | "musk";

export const NOTE_VISUALS: { icon: IconKey; keywords: string[] }[] = [
  { icon: "flower", keywords: ["fleur", "floral", "rose", "jasmin", "tubereuse", "pivoine", "iris", "muguet", "lys", "neroli", "ylang"] },
  { icon: "pod", keywords: ["vanill", "tonka"] },
  { icon: "stick", keywords: ["cannelle"] },
  { icon: "spice", keywords: ["epic", "poivre", "cardamome", "safran", "gingembre", "cumin", "clou de"] },
  { icon: "citrus", keywords: ["bergamote", "citron", "agrume", "orange", "mandarine", "pamplemousse"] },
  { icon: "fruit", keywords: ["pomme", "fruit", "fraise", "cerise", "ananas", "banane", "pasteque", "peche", "poire", "framboise", "tropic"] },
  { icon: "nut", keywords: ["amande", "pistache", "chataigne", "noisette", "noix", "coco"] },
  { icon: "leaf", keywords: ["lavande", "vert", "aromatique", "menthe", "basilic", "sauge", "feuille"] },
  { icon: "drop", keywords: ["aquatique", "marin", "ocean", "frais", "ambroxan", "champagne"] },
  { icon: "leather", keywords: ["cuir", "daim"] },
  { icon: "smoke", keywords: ["fume", "tabac"] },
  { icon: "wood", keywords: ["bois", "cedre", "santal", "agar", "ebene", "vetiver", "patchouli", "oud"] },
  { icon: "amber", keywords: ["ambre", "encens", "oriental", "resine", "benjoin", "myrrhe"] },
  { icon: "sweet", keywords: ["sucre", "caramel", "chocolat", "creme", "gourmand", "miel", "praline"] },
  { icon: "musk", keywords: ["musc"] },
];

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=320&w=320`;

/**
 * Photos réelles par mot-clé normalisé (sans accents ni majuscules).
 * Si une URL échoue, l'icône or prend automatiquement le relais.
 */
const NOTE_IMAGE_RULES: { keywords: string[]; url: string }[] = [
  { keywords: ["citron", "bergamote", "agrume", "orange"], url: px(14474484) },
  { keywords: ["jasmin", "fleur", "floral", "neroli", "tubereuse"], url: px(13546349) },
  { keywords: ["rose", "pivoine"], url: px(13546349) },
  { keywords: ["vanille", "tonka"], url: px(12701196) },
  { keywords: ["cannelle"], url: px(3737594) },
  { keywords: ["epice", "safran", "poivre", "gingembre", "cardamome"], url: px(2802527) },
  { keywords: ["ambre", "encens", "oriental"], url: px(38721543) },
  { keywords: ["oud", "agar"], url: px(38721543) },
  { keywords: ["bois", "cedre", "santal", "ebene", "patchouli"], url: px(7829483) },
  { keywords: ["chocolat", "cacao", "caramel", "sucre", "gourmand", "creme"], url: px(8482368) },
  { keywords: ["noix de coco", "coco"], url: px(1030973) },
  { keywords: ["ananas", "tropical", "fruit"], url: px(947879) },
  { keywords: ["pomme"], url: px(102104) },
  { keywords: ["cerise", "fraise", "pasteque"], url: px(1153655) },
  { keywords: ["pistache", "amande", "chataigne", "noisette"], url: px(1295572) },
  { keywords: ["lavande", "vert", "aromatique"], url: px(207518) },
  { keywords: ["aquatique", "marin", "frais", "ambroxan"], url: px(1295138) },
  { keywords: ["musc"], url: px(3059609) },
  { keywords: ["cuir"], url: px(11482468) },
  { keywords: ["tabac", "fume"], url: px(38721543) },
];

const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "'")
    .toLowerCase()
    .trim();

export function getNoteVisual(name: string): {
  icon: IconKey | null;
  image?: string;
  initials: string;
} {
  const key = normalize(name);
  const rule = NOTE_VISUALS.find((r) => r.keywords.some((k) => key.includes(k)));
  const imgRule = NOTE_IMAGE_RULES.find((r) =>
    r.keywords.some((k) => key.includes(k))
  );
  const words = name.trim().split(/\s+/).filter(Boolean);
  const initials = (
    words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? "").slice(0, 2)
  ).toUpperCase();
  return { icon: rule?.icon ?? null, image: imgRule?.url, initials };
}

const ICON_PATHS: Record<IconKey, React.ReactNode> = {
  flower: (
    <>
      <circle cx="12" cy="12" r="1.8" />
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          transform={`rotate(${a} 12 12)`}
          d="M12 9.8C10.7 7.6 10.9 5 12 3.2c1.1 1.8 1.3 4.4 0 6.6Z"
        />
      ))}
    </>
  ),
  pod: (
    <>
      <path d="M5 19C9 15 15 9 19 5c.8 2-.6 4.4-3 7s-6 6-9 7.4c-1 .3-2 .2-2-.4Z" />
      <path d="M9 15l5-5" />
    </>
  ),
  stick: (
    <g transform="rotate(-45 12 12)">
      <rect x="3" y="9" width="18" height="6" rx="3" />
      <ellipse cx="18" cy="12" rx="1.5" ry="2.2" />
    </g>
  ),
  spice: (
    <path d="M12 3l2 6.2 6.5-.6-5 4.2 2.4 6.2L12 15.6 6.1 19l2.4-6.2-5-4.2 6.5.6L12 3Z" />
  ),
  citrus: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="5.4" />
      <path d="M12 6.6v10.8M6.6 12h10.8M8.2 8.2l7.6 7.6M15.8 8.2l-7.6 7.6" />
    </>
  ),
  fruit: (
    <>
      <path d="M12 8c-2-1.6-6-1-6 4 0 4 2.5 8 4.5 8 .8 0 1-.4 1.5-.4s.7.4 1.5.4c2 0 4.5-4 4.5-8 0-5-4-5.6-6-4Z" />
      <path d="M12 8c0-2 .8-3.4 2.2-4.2" />
    </>
  ),
  nut: (
    <>
      <ellipse cx="12" cy="12" rx="5" ry="8.5" transform="rotate(35 12 12)" />
      <path d="M8.5 8.5l7 7" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" />
      <path d="M5 19L14 10" />
    </>
  ),
  drop: (
    <path d="M12 3c3.5 4.2 6 7.2 6 10.5A6 6 0 0 1 6 13.5C6 10.2 8.5 7.2 12 3Z" />
  ),
  leather: (
    <>
      <rect x="4" y="6" width="16" height="12" rx="2.5" />
      <rect x="7" y="9" width="10" height="6" rx="1" strokeDasharray="2 2" />
    </>
  ),
  smoke: (
    <path d="M8 20c-2-3 2-4 0-7s2-4 0-7M13 20c-2-3 2-4 0-7s2-4 0-7M18 20c-2-3 2-4 0-7" />
  ),
  wood: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  amber: (
    <>
      <path d="M7 4h10l4 6-9 10L3 10l4-6Z" />
      <path d="M3 10h18M9 4l-2 6 5 10 5-10-2-6" />
    </>
  ),
  sweet: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M12 12l8-4.5M12 12L4 7.5M12 12v9" />
    </>
  ),
  musk: (
    <path d="M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 .5 9H7Z" />
  ),
};

function NoteIcon({ icon, className }: { icon: IconKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICON_PATHS[icon]}
    </svg>
  );
}

/** Vignette carrée : photo réelle d'ingrédient, sinon icône or, sinon initiales. */
function NoteThumb({ name }: { name: string }) {
  const visual = getNoteVisual(name);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-[#E5D8C0] bg-white shadow-sm">
      {visual.image && !failed ? (
        <img
          src={visual.image}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#9A7836]">
          {visual.icon ? (
            <NoteIcon icon={visual.icon} className="h-7 w-7" />
          ) : (
            <span className="font-serif text-sm font-semibold">
              {visual.initials}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Notes                                                               */
/* ------------------------------------------------------------------ */

export function NotesPreview({ notes }: { notes: PerfumeNotes }) {
  const rows = getRows(notes);
  if (rows.length === 0) return null;

  return (
    <dl className="mt-2.5 space-y-1">
      {rows.map((r) => (
        <div key={r.key} className="flex items-baseline gap-2">
          <dt className="w-9 shrink-0 text-[9px] font-bold uppercase tracking-[0.12em] text-[#9A7836]">
            {r.label}
          </dt>
          <dd
            className="min-w-0 flex-1 truncate text-[11px] text-[#4A4A4A]"
            title={r.items.join(", ")}
          >
            {r.items.join(", ")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Pyramide olfactive visuelle en 3 colonnes (style Elegance Emiratie). */
export function NotesPyramid({ notes }: { notes: PerfumeNotes }) {
  const rows = getRows(notes);
  if (rows.length === 0) return null;

  return (
    <div className="rounded-xl border border-[#E5D8C0] bg-[#FAF8F5] p-3.5">
      <div
        className="grid gap-3"
        style={{ gridTemplateColumns: `repeat(${rows.length}, minmax(0, 1fr))` }}
      >
        {rows.map((r) => (
          <section key={r.key} aria-label={r.long} className="space-y-2">
            <div className="space-y-2">
              {r.items.map((item) => (
                <NoteThumb key={item} name={item} />
              ))}
            </div>
            <div className="pt-0.5 text-center sm:text-left">
              <h4 className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#9A7836]">
                {r.long}
              </h4>
              <ul className="mt-1 space-y-0.5">
                {r.items.map((item) => (
                  <li
                    key={item}
                    className="text-[11px] font-medium uppercase leading-snug text-[#1A1A1A]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Badge « Inspiré de »                                                */
/* ------------------------------------------------------------------ */
function SimilarityBar({ value }: { value: number }) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-label={`Similarité olfactive : ${value}%`}
      className="h-1 w-full overflow-hidden rounded-full bg-white/10"
    >
      <div
        className="h-full rounded-full bg-brushed-gold transition-[width] duration-700 ease-out"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

interface InspiredByBadgeProps {
  inspiredBy?: string;
  similarity?: number;
  variant?: "compact" | "full";
}

export function InspiredByBadge({
  inspiredBy,
  similarity,
  variant = "compact",
}: InspiredByBadgeProps) {
  if (!inspiredBy) return null;
  const full = variant === "full";

  return (
    <div
      className={`rounded-xl border border-[#C5A059]/40 bg-gradient-to-br from-[#0F0F0F] via-[#15130E] to-[#1F1A0F] ${
        full ? "p-4" : "px-3 py-2.5"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
          Inspiré de
        </span>
        {similarity !== undefined && (
          <span className="shrink-0 rounded-full bg-brushed-gold px-2 py-0.5 text-[10px] font-bold tabular-nums text-[#0F0F0F]">
            {similarity}% similaire
          </span>
        )}
      </div>

      <p
        className={
          full
            ? "mt-1 font-serif text-xl font-semibold leading-snug text-white"
            : "mt-0.5 line-clamp-1 text-[11px] font-semibold text-[#F8F8F8]"
        }
      >
        {inspiredBy}
      </p>

      {similarity !== undefined && (
        <div className={full ? "mt-3" : "mt-2"}>
          <SimilarityBar value={similarity} />
        </div>
      )}

      {full && (
        <p className="mt-3 text-[10px] leading-relaxed text-white/50">
          Comparaison olfactive indicative. Les marques citées appartiennent à
          leurs propriétaires respectifs et ne sont pas affiliées à Duo Scent.
        </p>
      )}
    </div>
  );
}
