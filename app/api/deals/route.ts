import { connection, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  await connection();
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category")?.trim();

    const deals = await prisma.deal.findMany({
      where: {
        active: true,
        ...(category ? { category } : {}),
      },
      include: {
        partner: {
          select: {
            id: true,
            slug: true,
            name: true,
            logoUrl: true,
            websiteUrl: true,
          },
        },
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({ deals });
  } catch (error) {
    console.error("Error fetching deals:", error);
    return NextResponse.json(
      { error: "Unable to fetch deals." },
      { status: 500 }
    );
  }
}
