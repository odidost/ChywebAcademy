import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { CHYWEB_LOCATION } from "@/lib/location";
import type { NotificationKind, NotifyPayload } from "@/lib/notify";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanText(value: unknown, maxLen = 1000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function normalizeKind(kind: unknown): NotificationKind {
  if (
    kind === "enrollment" ||
    kind === "proposal" ||
    kind === "contact" ||
    kind === "digest"
  ) {
    return kind;
  }
  return "contact";
}

function buildConfirmationSubject(
  kind: NotificationKind,
  courseOrService: string
): string {
  if (kind === "enrollment") {
    return `Seat Reserved: ${courseOrService || "ChyWeb Academy"} (Starts Fri, Jan 29, 2027)`;
  }
  if (kind === "proposal") {
    return `We Received Your Project Brief | ChyWeb Digital`;
  }
  if (kind === "digest") {
    return `You Are Subscribed to ChyWeb Dispatch | ChyWeb Digital`;
  }
  return `We Received Your Message | ChyWeb Digital`;
}

function buildConfirmationHtml(data: {
  kind: NotificationKind;
  name: string;
  courseOrService: string;
  classFormat: string;
  paymentOption: string;
}): string {
  const safeName = escapeHtml(data.name || "there");
  const safeCourse = escapeHtml(data.courseOrService);
  const safeFormat = escapeHtml(data.classFormat);
  const safePayment = escapeHtml(data.paymentOption);

  const isEnrollment = data.kind === "enrollment";
  const isProposal = data.kind === "proposal";
  const isDigest = data.kind === "digest";

  const headline = isEnrollment
    ? "Your Provisional Seat Is Reserved!"
    : isProposal
      ? "We Have Received Your Project Brief"
      : isDigest
        ? "Welcome to ChyWeb Dispatch"
        : "Thanks for Reaching Out to ChyWeb Digital";

  const intro = isEnrollment
    ? `Congratulations <strong>${safeName}</strong>! Your provisional seat for <strong>${safeCourse || "ChyWeb Academy"}</strong> (next cohort starting <strong>Friday, Jan 29, 2027</strong>) has been logged with our admissions desk.`
    : isProposal
      ? `Hi <strong>${safeName}</strong>, thank you for submitting your brief for <strong>${safeCourse || "Web Design & Digital Growth"}</strong>. Our strategy team is reviewing your scope and will reply with clear next steps within 24 hours.`
      : isDigest
        ? `Thanks for subscribing to ChyWeb Dispatch. Expect practical SEO, AI Search (GEO/AEO), Web Design, and Academy cohort updates.`
        : `Hi <strong>${safeName}</strong>, we have received your inquiry and a senior lead at ChyWeb Digital will follow up shortly.`;

  const detailsRows = [
    safeCourse
      ? `<tr><td style="padding:8px 0;color:#64748B;font-size:13px;">Program / Service</td><td style="padding:8px 0;color:#0B0F19;font-size:13px;font-weight:700;text-align:right;">${safeCourse}</td></tr>`
      : "",
    safeFormat
      ? `<tr><td style="padding:8px 0;border-top:1px solid #E2E8F0;color:#64748B;font-size:13px;">Class Format</td><td style="padding:8px 0;border-top:1px solid #E2E8F0;color:#0B0F19;font-size:13px;font-weight:600;text-align:right;">${safeFormat}</td></tr>`
      : "",
    isEnrollment
      ? `<tr><td style="padding:8px 0;border-top:1px solid #E2E8F0;color:#64748B;font-size:13px;">Cohort Start Date</td><td style="padding:8px 0;border-top:1px solid #E2E8F0;color:#4353FF;font-size:13px;font-weight:700;text-align:right;">Friday, Jan 29, 2027</td></tr>`
      : "",
    safePayment
      ? `<tr><td style="padding:8px 0;border-top:1px solid #E2E8F0;color:#64748B;font-size:13px;">Payment Option</td><td style="padding:8px 0;border-top:1px solid #E2E8F0;color:#0B0F19;font-size:13px;font-weight:600;text-align:right;">${safePayment}</td></tr>`
      : "",
  ]
    .filter(Boolean)
    .join("");

  return `
  <div style="background:#F7F8FC;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid #E2E8F0;">
      <tr>
        <td style="background:#4353FF;padding:28px 32px;color:#FFFFFF;">
          <div style="font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#C7D2FE;margin-bottom:6px;">
            ChyWeb Digital &amp; Academy
          </div>
          <h1 style="margin:0;font-size:22px;line-height:1.25;color:#FFFFFF;font-weight:700;">
            ${headline}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 32px;color:#334155;font-size:15px;line-height:1.65;">
          <p style="margin:0 0 20px;">${intro}</p>
          ${
            detailsRows
              ? `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F7F8FC;border:1px solid #E2E8F0;border-radius:12px;padding:12px 16px;margin-bottom:22px;">${detailsRows}</table>`
              : ""
          }
          <p style="margin:0 0 22px;font-size:14px;color:#475569;">
            Need faster onboarding or an immediate invoice? Message our admissions &amp; strategy desk directly on WhatsApp:
          </p>
          <a href="https://wa.me/2349067623555" style="display:inline-block;background:#4353FF;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:14px;padding:12px 24px;border-radius:999px;">
            Chat on WhatsApp (+234 906 762 3555)
          </a>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 32px;background:#F7F8FC;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;line-height:1.6;">
          <strong style="color:#0B0F19;">ChyWeb Digital &amp; Academy Lagos</strong><br />
          ${escapeHtml(CHYWEB_LOCATION.fullAddress)}<br />
          <a href="${CHYWEB_LOCATION.googleMapsUrl}" style="color:#4353FF;text-decoration:none;font-weight:600;">Open Google Maps Directions</a>
        </td>
      </tr>
    </table>
  </div>`;
}

export async function POST(req: NextRequest) {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "").trim();

  if (!gmailUser || !gmailAppPassword) {
    return NextResponse.json({
      sent: false,
      reason: "smtp_not_configured",
    });
  }

  let body: Partial<NotifyPayload>;
  try {
    body = (await req.json()) as Partial<NotifyPayload>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const kind = normalizeKind(body.kind);
  const name = cleanText(body.name, 140) || "Website Visitor";
  const email = cleanText(body.email, 180);
  const phone = cleanText(body.phone, 60);
  const subject = cleanText(body.subject, 200) || "[ChyWeb Lead Notification]";
  const courseOrService = cleanText(body.courseOrService, 180);
  const classFormat = cleanText(body.classFormat, 140);
  const paymentOption = cleanText(body.paymentOption, 100);
  const message = cleanText(body.message, 3000);
  const page = cleanText(body.page, 120);

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Valid email required" }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const adminRecipient =
    process.env.NOTIFY_ADMIN_EMAIL?.trim() || gmailUser;

  const adminHtml = `
  <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:620px;margin:0 auto;padding:24px;background:#F7F8FC;">
    <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;">
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:1px;color:#4353FF;margin-bottom:6px;">
        New ${escapeHtml(kind)} submission
      </div>
      <h2 style="margin:0 0 16px;font-size:20px;color:#0B0F19;">${escapeHtml(subject)}</h2>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="6" style="font-size:14px;border-collapse:collapse;">
        <tr><td style="color:#64748B;width:140px;">Name</td><td style="color:#0B0F19;font-weight:700;">${escapeHtml(name)}</td></tr>
        <tr><td style="color:#64748B;">Email</td><td><a href="mailto:${escapeHtml(email)}" style="color:#4353FF;">${escapeHtml(email)}</a></td></tr>
        ${phone ? `<tr><td style="color:#64748B;">Phone / WhatsApp</td><td style="color:#0B0F19;font-weight:600;">${escapeHtml(phone)}</td></tr>` : ""}
        ${courseOrService ? `<tr><td style="color:#64748B;">Course / Service</td><td style="color:#0B0F19;">${escapeHtml(courseOrService)}</td></tr>` : ""}
        ${classFormat ? `<tr><td style="color:#64748B;">Class Format</td><td style="color:#0B0F19;">${escapeHtml(classFormat)}</td></tr>` : ""}
        ${paymentOption ? `<tr><td style="color:#64748B;">Payment Plan</td><td style="color:#0B0F19;">${escapeHtml(paymentOption)}</td></tr>` : ""}
        ${page ? `<tr><td style="color:#64748B;">Source Page</td><td style="color:#475569;">${escapeHtml(page)}</td></tr>` : ""}
      </table>
      ${
        message
          ? `<div style="margin-top:16px;padding:14px;border-radius:12px;background:#F7F8FC;border:1px solid #E2E8F0;font-size:13px;color:#334155;white-space:pre-wrap;">${escapeHtml(message)}</div>`
          : ""
      }
    </div>
  </div>`;

  const [adminResult, userResult] = await Promise.allSettled([
    transporter.sendMail({
      from: `"ChyWeb Digital & Academy" <${gmailUser}>`,
      to: adminRecipient,
      replyTo: email,
      subject,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nCourse/Service: ${courseOrService || "N/A"}\nFormat: ${classFormat || "N/A"}\nPayment: ${paymentOption || "N/A"}\nPage: ${page || "N/A"}\n\n${message}`,
      html: adminHtml,
    }),
    transporter.sendMail({
      from: `"ChyWeb Digital & Academy" <${gmailUser}>`,
      to: email,
      replyTo: adminRecipient,
      subject: buildConfirmationSubject(kind, courseOrService),
      text: `Hello ${name},\n\nThank you for connecting with ChyWeb Digital & Academy.\n${courseOrService ? `Program / Service: ${courseOrService}\n` : ""}${classFormat ? `Class Format: ${classFormat}\n` : ""}${kind === "enrollment" ? "Next Cohort Start Date: Friday, Jan 29, 2027\n" : ""}\nFor immediate assistance, chat with us on WhatsApp: https://wa.me/2349067623555\nCampus: ${CHYWEB_LOCATION.fullAddress}`,
      html: buildConfirmationHtml({
        kind,
        name,
        courseOrService,
        classFormat,
        paymentOption,
      }),
    }),
  ]);

  const adminDelivered = adminResult.status === "fulfilled";
  const userDelivered = userResult.status === "fulfilled";

  return NextResponse.json({
    sent: adminDelivered || userDelivered,
    adminDelivered,
    userDelivered,
  });
}
