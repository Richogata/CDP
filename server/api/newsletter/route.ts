import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { newsletterSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "newsletter.json");

    await fs.mkdir(dataDir, { recursive: true });

    let current: unknown[] = [];
    try {
      const file = await fs.readFile(filePath, "utf-8");
      current = JSON.parse(file);
      if (!Array.isArray(current)) current = [];
    } catch {
      current = [];
    }

    current.push({ email: parsed.data.email, createdAt: new Date().toISOString() });
    await fs.writeFile(filePath, JSON.stringify(current, null, 2), "utf-8");

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}