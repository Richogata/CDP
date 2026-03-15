import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { contactSchema } from "@/lib/validation";
import { sendMail } from "@/lib/mailer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = contactSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "contacts.json");

    await fs.mkdir(dataDir, { recursive: true });

    let current: unknown[] = [];
    try {
      const file = await fs.readFile(filePath, "utf-8");
      current = JSON.parse(file);
      if (!Array.isArray(current)) current = [];
    } catch {
      current = [];
    }

    const record = {
      ...parsed.data,
      createdAt: new Date().toISOString()
    };

    current.push(record);
    await fs.writeFile(filePath, JSON.stringify(current, null, 2), "utf-8");

    await sendMail(
      "Nouveau message contact - CDPS Togo",
      `<h2>Nouveau message</h2>
       <p><strong>Nom:</strong> ${record.fullName}</p>
       <p><strong>Email:</strong> ${record.email}</p>
       <p><strong>Telephone:</strong> ${record.phone}</p>
       <p><strong>Message:</strong> ${record.message}</p>`
    );

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}