import { createLead } from "@/lib/directus";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message, phone, budget } = body;

    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json(
        { error: "Имя и email обязательны" },
        { status: 400 }
      );
    }

    if (!process.env.DIRECTUS_TOKEN) {
      console.warn("DIRECTUS_TOKEN не задан — заявка не сохранена в CRM");
      return NextResponse.json({
        ok: true,
        warning: "CRM не настроен, заявка принята локально",
      });
    }

    const lead = await createLead({
      name: name.trim(),
      email: email.trim(),
      message: message?.trim(),
      phone: phone?.trim(),
      budget: budget ? Number(budget) : undefined,
      source: "website",
    });

    return NextResponse.json({ ok: true, lead });
  } catch (error) {
    console.error("Lead create error:", error);
    return NextResponse.json(
      { error: "Не удалось сохранить заявку" },
      { status: 500 }
    );
  }
}
