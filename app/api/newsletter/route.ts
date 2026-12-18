import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const agreedToPrivacy = Boolean(body.agreedToPrivacy);

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please specify a valid e-mail" },
        { status: 400 }
      );
    }

    if (!agreedToPrivacy) {
      return NextResponse.json(
        { error: "Please agree to the Privacy Policy." },
        { status: 400 }
      );
    }

    await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: { agreedToPrivacy },
      create: { email, agreedToPrivacy },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json(
      { error: "Unable to save subscription right now." },
      { status: 500 }
    );
  }
}
