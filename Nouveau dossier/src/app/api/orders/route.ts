import { NextRequest, NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { orders, products, type OrderItemPayload } from "@/db/schema";
import { ensureDbReady } from "@/db/bootstrap";
import {
  FREE_SHIPPING_THRESHOLD_MAD,
  STANDARD_SHIPPING_MAD,
} from "@/lib/catalog-data";

export const dynamic = "force-dynamic";

function generateOrderNumber(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `DS-MA-${digits}`;
}

export async function GET(req: NextRequest) {
  try {
    await ensureDbReady();
    const { searchParams } = new URL(req.url);
    const orderNumber = searchParams.get("orderNumber")?.trim().toUpperCase();

    if (orderNumber) {
      const [found] = await db
        .select()
        .from(orders)
        .where(eq(orders.orderNumber, orderNumber))
        .limit(1);

      if (!found) {
        return NextResponse.json(
          { error: "Aucune commande trouvée avec cette référence." },
          { status: 404 }
        );
      }

      return NextResponse.json({ order: found });
    }

    return NextResponse.json({ message: "Duo Scent Orders API active" });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { error: "Impossible de vérifier la commande." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDbReady();
    const body = await req.json();

    const fullName = String(body.fullName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const city = String(body.city ?? "").trim();
    const address = String(body.address ?? "").trim();
    const notes = body.notes ? String(body.notes).trim() : null;
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Veuillez saisir votre nom complet." },
        { status: 400 }
      );
    }

    const cleanedDigits = phone.replace(/\D/g, "");
    if (cleanedDigits.length < 9) {
      return NextResponse.json(
        {
          error:
            "Veuillez saisir un numéro de téléphone marocain valide (ex: 06 12 34 56 78).",
        },
        { status: 400 }
      );
    }

    if (!city) {
      return NextResponse.json(
        { error: "Veuillez sélectionner votre ville de livraison." },
        { status: 400 }
      );
    }

    if (address.length < 5) {
      return NextResponse.json(
        { error: "Veuillez préciser votre adresse complète de livraison." },
        { status: 400 }
      );
    }

    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "Votre panier est vide." },
        { status: 400 }
      );
    }

    const sanitizedItems: OrderItemPayload[] = [];
    let subtotalMad = 0;

    for (const item of rawItems) {
      const qty = Math.max(1, Math.min(20, Number(item.quantity) || 1));
      const priceMad = Math.max(1, Number(item.priceMad) || 0);
      subtotalMad += priceMad * qty;

      sanitizedItems.push({
        productId: Number(item.productId) || 0,
        slug: String(item.slug ?? ""),
        name: String(item.name ?? "Parfum Duo Scent"),
        brand: String(item.brand ?? "Duo Scent"),
        priceMad,
        quantity: qty,
        imagePrimary: String(item.imagePrimary ?? ""),
        volumeMl: Number(item.volumeMl) || 100,
      });
    }

    const shippingMad =
      subtotalMad >= FREE_SHIPPING_THRESHOLD_MAD ? 0 : STANDARD_SHIPPING_MAD;
    const totalMad = subtotalMad + shippingMad;
    const orderNumber = generateOrderNumber();

    const [created] = await db
      .insert(orders)
      .values({
        orderNumber,
        fullName,
        phone,
        city,
        address,
        notes,
        items: sanitizedItems,
        subtotalMad,
        shippingMad,
        totalMad,
        paymentMethod: "COD",
        status: "confirmée",
      })
      .returning();

    // Update stock counts gently where matching slug exists
    for (const item of sanitizedItems) {
      if (item.slug) {
        await db
          .update(products)
          .set({
            stock: sql`GREATEST(1, ${products.stock} - ${item.quantity})`,
          })
          .where(eq(products.slug, item.slug));
      }
    }

    return NextResponse.json({ order: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors de l’enregistrement de votre commande. Veuillez réessayer.",
      },
      { status: 500 }
    );
  }
}
