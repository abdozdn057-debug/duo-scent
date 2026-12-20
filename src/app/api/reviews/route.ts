import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviews } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

async function ensureReviewsTable() {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY,
      product_slug TEXT NOT NULL,
      author TEXT NOT NULL,
      city TEXT,
      rating INTEGER NOT NULL,
      comment TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW() NOT NULL
    );
  `);
}

export async function GET(req: Request) {
  try {
    await ensureReviewsTable();
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug")?.trim();

    if (!slug) {
      return NextResponse.json(
        { error: "Paramètre 'slug' manquant." },
        { status: 400 }
      );
    }

    const items = await db
      .select()
      .from(reviews)
      .where(eq(reviews.productSlug, slug))
      .orderBy(desc(reviews.createdAt));

    return NextResponse.json({ reviews: items });
  } catch (err) {
    console.error("GET /api/reviews error:", err);
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { error: `Erreur GET: ${message}` },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await ensureReviewsTable();
    const body = await req.json();
    const productSlug = String(body.productSlug ?? "").trim();
    const author = String(body.author ?? "").trim();
    const city = body.city ? String(body.city).trim() : null;
    const rating = Number(body.rating);
    const comment = String(body.comment ?? "").trim();

    if (!productSlug || !author || !comment) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "La note doit être comprise entre 1 et 5." },
        { status: 400 }
      );
    }

    const [created] = await db
      .insert(reviews)
      .values({
        productSlug,
        author: author.slice(0, 60),
        city: city ? city.slice(0, 40) : null,
        rating,
        comment: comment.slice(0, 600),
      })
      .returning();

    return NextResponse.json({ review: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/reviews error:", err);
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { error: `Erreur: ${message}` },
      { status: 500 }
    );
  }
}
