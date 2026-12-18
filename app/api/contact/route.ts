import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  sendContactNotification,
  type ContactAttachment,
} from "@/lib/email";

const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function optString(val: unknown): string | null {
  if (typeof val !== "string") return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function parseBool(val: unknown): boolean {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    return val === "true" || val === "on" || val === "1";
  }
  return false;
}

interface ParsedContactRequest {
  fields: Record<string, unknown>;
  attachment?: ContactAttachment;
  fileTooLarge?: boolean;
}

async function parseContactRequest(
  request: Request
): Promise<ParsedContactRequest> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const fields: Record<string, unknown> = {};
    let attachment: ContactAttachment | undefined;

    for (const [key, value] of formData.entries()) {
      if (value instanceof File) {
        if (
          (key === "attachment" || key === "companyDeck") &&
          value.size > 0
        ) {
          if (value.size > MAX_ATTACHMENT_BYTES) {
            return { fields, fileTooLarge: true };
          }
          const arrayBuffer = await value.arrayBuffer();
          attachment = {
            filename: value.name || "offer-sheet",
            content: Buffer.from(arrayBuffer),
          };
        }
      } else {
        fields[key] = value;
      }
    }
    return { fields, attachment };
  }

  const body = (await request.json()) as Record<string, unknown>;
  return { fields: body };
}

export async function POST(request: Request) {
  try {
    const parsed = await parseContactRequest(request);
    if (parsed.fileTooLarge) {
      return NextResponse.json(
        { error: "Attached file must be 10 MB or smaller." },
        { status: 400 }
      );
    }

    const body = parsed.fields;
    const inquiryType =
      optString(body.inquiryType) ??
      optString(body.companyStage) ??
      "Course Provider / Partner";
    const fullName =
      optString(body.fullName) ?? optString(body.founderNames);
    const email = optString(body.email)?.toLowerCase() ?? null;
    const organization =
      optString(body.organization) ?? optString(body.startupName);
    const message =
      optString(body.message) ?? optString(body.description);
    const agreedToPrivacy = parseBool(body.agreedToPrivacy);

    if (!fullName || !email || !organization || !message) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!agreedToPrivacy) {
      return NextResponse.json(
        {
          error:
            "Please confirm that you have read and agree to the Privacy Policy.",
        },
        { status: 400 }
      );
    }

    const courseCategory =
      optString(body.courseCategory) ?? optString(body.industry);
    const discountType = optString(body.discountType) ?? optString(body.g2m);
    const location = optString(body.location);
    const originalPrice =
      optString(body.originalPrice) ?? optString(body.seekingToRaise);
    const discountedPrice =
      optString(body.discountedPrice) ?? optString(body.capitalRaised);
    const websiteUrl = optString(body.websiteUrl);
    const promoLink = optString(body.promoLink) ?? optString(body.deckLink);

    let submissionId = `local-${Date.now()}`;
    let savedToDb = false;
    try {
      const submission = await prisma.contactSubmission.create({
        data: {
          founderNames: fullName,
          email,
          startupName: organization,
          companyStage: inquiryType,
          description: message,
          industry: courseCategory,
          g2m: discountType,
          location,
          seekingToRaise: originalPrice,
          capitalRaised: discountedPrice,
          websiteUrl,
          deckLink: promoLink,
          agreedToPrivacy,
        },
        select: { id: true },
      });
      submissionId = submission.id;
      savedToDb = true;
    } catch (dbError) {
      console.error("[contact] Database save failed, proceeding with email:", dbError);
    }

    const emailResult = await sendContactNotification(
      {
        submissionId,
        inquiryType,
        fullName,
        email,
        organization,
        courseCategory,
        discountType,
        originalPrice,
        discountedPrice,
        location,
        websiteUrl,
        promoLink,
        message,
      },
      parsed.attachment
    );

    if (!emailResult.sent && emailResult.reason === "send_failed") {
      return NextResponse.json(
        {
          error: savedToDb
            ? "Your message was saved, but email delivery failed. Please check Resend configuration."
            : "Unable to send your message right now.",
        },
        { status: 502 }
      );
    }

    if (!savedToDb && !emailResult.sent) {
      return NextResponse.json(
        { error: "Unable to send your message right now." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      id: submissionId,
      savedToDb,
      emailSent: emailResult.sent,
    });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now." },
      { status: 500 }
    );
  }
}
