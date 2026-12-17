import { NextResponse } from "next/server";
import { buildNewsletterNotification } from "@/lib/newsletterEmail";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: { email?: unknown; locale?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_json" },
      { status: 400 }
    );
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const locale = body.locale === "en" ? "en" : "id";

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { ok: false, code: "invalid_email" },
      { status: 400 }
    );
  }

  const isDev = process.env.NODE_ENV !== "production";

  const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          locale,
          source: "sovlo-landing",
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!upstream.ok) {
        const errorBody = await upstream.text().catch(() => "");
        console.error("[api/newsletter] Webhook error:", upstream.status, errorBody);
        return NextResponse.json(
          isDev
            ? { ok: false, code: "upstream_error", detail: `${upstream.status}: ${errorBody}` }
            : { ok: false, code: "upstream_error" },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "webhook" });
    } catch (err) {
      console.error("[api/newsletter] Webhook request failed:", err);
      return NextResponse.json(
        isDev
          ? { ok: false, code: "upstream_error", detail: String(err) }
          : { ok: false, code: "upstream_error" },
        { status: 502 }
      );
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const notifyEmail = process.env.NEWSLETTER_NOTIFY_EMAIL?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || "SOVLO <onboarding@resend.dev>";

  if (resendApiKey && notifyEmail) {
    const { subject, html, text } = buildNewsletterNotification({
      email,
      locale,
      submittedAt: new Date(),
    });

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyEmail],
          reply_to: email,
          subject,
          html,
          text,
          headers: {
            "X-Priority": "1",
            Importance: "high",
            Priority: "urgent",
          },
          tags: [{ name: "category", value: "newsletter_signup" }],
        }),
      });

      if (!resendRes.ok) {
        const errorBody = await resendRes.text().catch(() => "");
        console.error("[api/newsletter] Resend API error:", resendRes.status, errorBody);
        return NextResponse.json(
          isDev
            ? { ok: false, code: "upstream_error", detail: `${resendRes.status}: ${errorBody}` }
            : { ok: false, code: "upstream_error" },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "resend" });
    } catch (err) {
      console.error("[api/newsletter] Resend request failed:", err);
      return NextResponse.json(
        isDev
          ? { ok: false, code: "upstream_error", detail: String(err) }
          : { ok: false, code: "upstream_error" },
        { status: 502 }
      );
    }
  }

  return NextResponse.json({ ok: true, mode: "local" });
}
