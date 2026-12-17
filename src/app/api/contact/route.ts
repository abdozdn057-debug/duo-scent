import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { ensureDbReady } from "@/db/bootstrap";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    await ensureDbReady();
    const body = await req.json();

    const name = String(body.name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = body.email ? String(body.email).trim() : null;
    const subject = String(body.subject ?? "Conseil Olfactif").trim();
    const message = String(body.message ?? "").trim();

    if (name.length < 2 || phone.length < 8 || message.length < 5) {
      return NextResponse.json(
        {
          error:
            "Veuillez remplir votre nom, téléphone et message afin que notre conseiller vous réponde.",
        },
        { status: 400 }
      );
    }

    const [saved] = await db
      .insert(contactMessages)
      .values({
        name,
        phone,
        email,
        subject,
        message,
      })
      .returning();

    return NextResponse.json({
      ok: true,
      id: saved.id,
      message:
        "Merci ! Notre conciergerie Duo Scent au Maroc vous recontactera sous 2 heures.",
    });
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "Erreur lors de l’envoi du message." },
      { status: 500 }
    );
  }
}
