import { asc, sql } from "drizzle-orm";
import { db } from "./index";
import { products, type Product } from "./schema";
import { INITIAL_PRODUCTS } from "@/lib/catalog-data";

let initPromise: Promise<void> | null = null;

async function initializeTablesAndSeed(): Promise<void> {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      brand TEXT NOT NULL,
      gender TEXT NOT NULL,
      price_mad INTEGER NOT NULL,
      original_price_mad INTEGER NOT NULL,
      discount_percent INTEGER NOT NULL,
      volume_ml INTEGER NOT NULL DEFAULT 100,
      concentration TEXT NOT NULL DEFAULT 'Eau de Parfum',
      short_tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      notes_tags JSONB NOT NULL,
      top_notes TEXT NOT NULL,
      heart_notes TEXT NOT NULL,
      base_notes TEXT NOT NULL,
      image_primary TEXT NOT NULL,
      image_secondary TEXT NOT NULL,
      backdrop_tone TEXT NOT NULL DEFAULT 'light',
      is_best_seller BOOLEAN NOT NULL DEFAULT true,
      is_new_arrival BOOLEAN NOT NULL DEFAULT false,
      stock INTEGER NOT NULL DEFAULT 25,
      rating TEXT NOT NULL DEFAULT '4.9',
      review_count INTEGER NOT NULL DEFAULT 120,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      order_number TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      city TEXT NOT NULL,
      address TEXT NOT NULL,
      notes TEXT,
      items JSONB NOT NULL,
      subtotal_mad INTEGER NOT NULL,
      shipping_mad INTEGER NOT NULL,
      total_mad INTEGER NOT NULL,
      payment_method TEXT NOT NULL DEFAULT 'COD',
      status TEXT NOT NULL DEFAULT 'confirmée',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id SERIAL PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);

  // Keep the products table strictly in sync with the official 43-perfume catalog.
  const signature = (
    rows: { slug: string; name: string; priceMad: number; imagePrimary: string }[]
  ) =>
    rows
      .map((r) => `${r.slug}|${r.name}|${r.priceMad}|${r.imagePrimary}`)
      .sort()
      .join("§");

  const expected = signature(
    INITIAL_PRODUCTS.map((p) => ({
      slug: p.slug,
      name: p.name,
      priceMad: p.priceMad,
      imagePrimary: p.imagePrimary,
    }))
  );

  await db.transaction(async (tx) => {
    await tx.execute(sql`SELECT pg_advisory_xact_lock(7340211)`);
    const existing = await tx
      .select({
        slug: products.slug,
        name: products.name,
        priceMad: products.priceMad,
        imagePrimary: products.imagePrimary,
      })
      .from(products);

    if (signature(existing) !== expected) {
      await tx.delete(products);
      await tx.insert(products).values(INITIAL_PRODUCTS);
    }
  });
}

export async function ensureDbReady(): Promise<void> {
  if (!initPromise) {
    initPromise = initializeTablesAndSeed().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

export async function getCatalogProducts(): Promise<Product[]> {
  try {
    await ensureDbReady();
    const rows = await db
      .select()
      .from(products)
      .orderBy(asc(products.sortOrder), asc(products.id));
    if (rows.length > 0) {
      return rows;
    }
  } catch {
    // Fallback if database is temporarily unavailable during build-time prerender
  }

  return INITIAL_PRODUCTS.map((item, idx) => ({
    id: idx + 1,
    slug: item.slug,
    name: item.name,
    brand: item.brand,
    gender: item.gender,
    priceMad: item.priceMad,
    originalPriceMad: item.originalPriceMad,
    discountPercent: item.discountPercent,
    volumeMl: item.volumeMl ?? 100,
    concentration: item.concentration ?? "Eau de Parfum",
    shortTagline: item.shortTagline,
    description: item.description,
    notesTags: item.notesTags as string[],
    topNotes: item.topNotes,
    heartNotes: item.heartNotes,
    baseNotes: item.baseNotes,
    imagePrimary: item.imagePrimary,
    imageSecondary: item.imageSecondary,
    backdropTone: item.backdropTone ?? "light",
    isBestSeller: item.isBestSeller ?? true,
    isNewArrival: item.isNewArrival ?? false,
    stock: item.stock ?? 25,
    rating: item.rating ?? "4.9",
    reviewCount: item.reviewCount ?? 120,
    sortOrder: item.sortOrder ?? idx + 1,
    createdAt: new Date(),
  }));
}
