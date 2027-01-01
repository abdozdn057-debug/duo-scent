import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { ensureDbReady } from "@/db/bootstrap";

export const dynamic = "force-dynamic";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbxTHOF1s6UwwtkOiTYH8i-4eRNItrBS_hHiPw-ve0AGP1rLY1jGmamRGCrFdkSF2ufG1Q/exec";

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

    // 1. حفظ فـ قاعدة البيانات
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

    // 2. إرسال لصفحة Messages Duo Scent فـ Google Sheets
    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
    } catch (sheetError) {
      console.error("Google Sheet sync error:", sheetError);
    }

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
