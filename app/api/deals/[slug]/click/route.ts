import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const deal = await prisma.deal.findUnique({
      where: { slug },
      select: { id: true, active: true, affiliateUrl: true },
    });

    if (!deal || !deal.active) {
      return NextResponse.json({ error: "Deal not found." }, { status: 404 });
    }

    await prisma.dealClick.create({
      data: {
        dealId: deal.id,
        referrer: request.headers.get("referer"),
        userAgent: request.headers.get("user-agent"),
      },
    });

    return NextResponse.json({ ok: true, redirectUrl: deal.affiliateUrl });
  } catch (error) {
    console.error("Deal click tracking error:", error);
    return NextResponse.json(
      { error: "Unable to process deal link." },
      { status: 500 }
    );
  }
}
