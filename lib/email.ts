import { Resend } from "resend";

export interface ContactNotificationPayload {
  submissionId: string;
  inquiryType: string;
  fullName: string;
  email: string;
  organization: string;
  courseCategory: string | null;
  discountType: string | null;
  originalPrice: string | null;
  discountedPrice: string | null;
  location: string | null;
  websiteUrl: string | null;
  promoLink: string | null;
  message: string;
}

export interface ContactAttachment {
  filename: string;
  content: Buffer;
}

export type SendEmailResult =
  | { sent: true; messageId: string | undefined }
  | { sent: false; reason: "missing_api_key" | "send_failed"; error?: string };

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatRows(rows: Array<[string, string | null]>): {
  html: string;
  text: string;
} {
  const present = rows.filter(
    ([, val]) => val !== null && val.trim().length > 0
  );

  const html = present
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5dfd3; font-weight: 600; color: #444444; width: 200px; vertical-align: top;">${escapeHtml(label)}</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5dfd3; color: #1D1D1B; white-space: pre-wrap;">${escapeHtml(val!)}</td>
        </tr>`
    )
    .join("");

  const text = present.map(([label, val]) => `${label}: ${val}`).join("\n");
  return { html, text };
}

/**
 * Sends a contact form notification email via Resend.
 * Returns `{ sent: false, reason: "missing_api_key" }` if `RESEND_API_KEY` is not configured.
 */
export async function sendContactNotification(
  payload: ContactNotificationPayload,
  attachment?: ContactAttachment
): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn(
      "[contact] RESEND_API_KEY is not set; skipping email notification."
    );
    return { sent: false, reason: "missing_api_key" };
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || "contact@lakshfunded.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Lakshfunded <noreply@lakshfunded.com>";

  const rows: Array<[string, string | null]> = [
    ["Inquiry Type", payload.inquiryType],
    ["Name", payload.fullName],
    ["Email", payload.email],
    ["Company / Course", payload.organization],
    ["Category / Topic", payload.courseCategory],
    ["Discount Type", payload.discountType],
    ["Original Price", payload.originalPrice],
    ["Discounted Price / Offer", payload.discountedPrice],
    ["Promo / Affiliate Link", payload.promoLink],
    ["Website / Course URL", payload.websiteUrl],
    ["Country / Region", payload.location],
    ["Message", payload.message],
    ["Submission ID", payload.submissionId],
  ];

  const { html: rowsHtml, text: rowsText } = formatRows(rows);
  const subject = `[${payload.inquiryType}] ${payload.organization} — ${payload.fullName}`;

  const html = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; background: #FCF8EE; padding: 24px; color: #1D1D1B;">
      <div style="max-width: 640px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E5DFD3; border-radius: 14px; overflow: hidden;">
        <div style="background: #444444; color: #FFFFFF; padding: 20px 24px;">
          <h2 style="margin: 0; font-size: 20px; font-weight: 600;">New Contact Submission</h2>
          <p style="margin: 4px 0 0; font-size: 13px; color: #CBD5DF;">${escapeHtml(payload.inquiryType)} &middot; lakshfunded.com</p>
        </div>
        <div style="padding: 20px 24px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.5;">
            ${rowsHtml}
          </table>
        </div>
      </div>
    </div>
  `;

  const resend = new Resend(apiKey);
  const sendWithFrom = (sender: string) =>
    resend.emails.send({
      from: sender,
      to: [toEmail],
      replyTo: payload.email,
      subject,
      html,
      text: `New Contact Submission (${payload.inquiryType})\n\n${rowsText}`,
      attachments: attachment
        ? [{ filename: attachment.filename, content: attachment.content }]
        : undefined,
    });

  let { data, error } = await sendWithFrom(fromEmail);

  // If custom domain isn't verified in Resend yet, fall back to Resend's sandbox sender
  if (
    error &&
    !fromEmail.includes("onboarding@resend.dev") &&
    /not verified|domain/i.test(error.message)
  ) {
    console.warn(
      `[contact] Sender "${fromEmail}" is not verified in Resend yet; retrying with onboarding@resend.dev.`
    );
    ({ data, error } = await sendWithFrom(
      "Lakshfunded <onboarding@resend.dev>"
    ));
  }

  if (error) {
    console.error("[contact] Resend error:", error);
    return { sent: false, reason: "send_failed", error: error.message };
  }

  return { sent: true, messageId: data?.id };
}
