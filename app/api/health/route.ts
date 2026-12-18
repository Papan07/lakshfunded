import { connection, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  await connection();
  const supabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );

  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({
      ok: true,
      supabaseConfigured,
      database: "connected",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        supabaseConfigured,
        database: "disconnected",
      },
      { status: 503 }
    );
  }
}
