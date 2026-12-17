import { NextRequest, NextResponse } from "next/server";
import { getCatalogProducts } from "@/db/bootstrap";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const gender = searchParams.get("gender");
    const brand = searchParams.get("brand");
    const note = searchParams.get("note");
    const tab = searchParams.get("tab");
    const q = searchParams.get("q")?.trim().toLowerCase();

    let list = await getCatalogProducts();

    if (gender && gender !== "all") {
      list = list.filter(
        (p) => p.gender.toLowerCase() === gender.toLowerCase()
      );
    }

    if (brand && brand !== "all") {
      list = list.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
    }

    if (note && note !== "all") {
      list = list.filter((p) =>
        p.notesTags.some((tag) => tag.toLowerCase() === note.toLowerCase())
      );
    }

    if (tab === "new") {
      list = list.filter((p) => p.isNewArrival);
    } else if (tab === "bestsellers") {
      list = list.filter((p) => p.isBestSeller);
    }

    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortTagline.toLowerCase().includes(q) ||
          p.notesTags.some((tag) => tag.toLowerCase().includes(q)) ||
          p.topNotes.toLowerCase().includes(q) ||
          p.heartNotes.toLowerCase().includes(q) ||
          p.baseNotes.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ products: list });
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json(
      { error: "Erreur lors du chargement des parfums." },
      { status: 500 }
    );
  }
}
