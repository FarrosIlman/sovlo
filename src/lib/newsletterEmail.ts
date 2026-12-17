import type { Locale } from "@/data/i18n";

interface NewsletterNotificationInput {
  email: string;
  locale: Locale;
  submittedAt: Date;
}

interface NewsletterNotificationOutput {
  subject: string;
  html: string;
  text: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatWibTimestamp(date: Date): string {
  const formatted = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
  return `${formatted} WIB`;
}

export function buildNewsletterNotification({
  email,
  locale,
  submittedAt,
}: NewsletterNotificationInput): NewsletterNotificationOutput {
  const safeEmail = escapeHtml(email);
  const mailtoHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    "SOVLO — Terima Kasih Telah Mendaftar"
  )}`;
  const languageLabel = locale === "en" ? "English (EN)" : "Indonesia (ID)";
  const wibTime = escapeHtml(formatWibTimestamp(submittedAt));
  const rawWibTime = formatWibTimestamp(submittedAt);

  const subject = `[SOVLO] Pendaftar Baru: ${email}`;

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F5F4F0;color:#1C1C1E;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F5F4F0;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;background-color:#FFFFFF;border:1px solid #E5E2DC;">
          <!-- Header Charcoal -->
          <tr>
            <td style="background-color:#1C1C1E;padding:28px 32px;text-align:left;">
              <p style="margin:0;font-size:18px;font-weight:500;letter-spacing:0.35em;color:#F5F4F0;text-transform:uppercase;">
                SOVLO
              </p>
              <p style="margin:8px 0 0;font-size:11px;letter-spacing:0.12em;color:#8C8275;text-transform:uppercase;">
                Essential Forms, Quiet Presence.
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px;text-align:left;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:#3B2F2F;">
                Notifikasi Daftar Kabar
              </p>
              <h1 style="margin:0 0 20px;font-size:22px;font-weight:500;line-height:1.3;color:#1C1C1E;">
                Pendaftar Baru Koleksi SOVLO
              </h1>

              <!-- Detail Card -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F5F4F0;border:1px solid #E5E2DC;">
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #E5E2DC;">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#8C8275;">
                      Alamat Email
                    </p>
                    <p style="margin:0;font-size:15px;font-weight:500;">
                      <a href="mailto:${safeEmail}" style="color:#1E293B;text-decoration:underline;text-underline-offset:4px;">
                        ${safeEmail}
                      </a>
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #E5E2DC;">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#8C8275;">
                      Bahasa Halaman
                    </p>
                    <p style="margin:0;font-size:14px;color:#1C1C1E;">
                      ${escapeHtml(languageLabel)}
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;border-bottom:1px solid #E5E2DC;">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#8C8275;">
                      Waktu Daftar
                    </p>
                    <p style="margin:0;font-size:14px;color:#1C1C1E;">
                      ${wibTime}
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#8C8275;">
                      Sumber
                    </p>
                    <p style="margin:0;font-size:14px;color:#1C1C1E;">
                      Landing Page SOVLO
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Reply CTA -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;">
                <tr>
                  <td style="background-color:#1C1C1E;border-radius:2px;">
                    <a
                      href="${mailtoHref}"
                      style="display:inline-block;padding:12px 24px;font-size:13px;font-weight:500;letter-spacing:0.06em;text-transform:uppercase;color:#F5F4F0;text-decoration:none;"
                    >
                      Balas Email
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 32px;border-top:1px solid #E5E2DC;background-color:#F5F4F0;text-align:left;">
              <p style="margin:0;font-size:12px;line-height:1.5;color:#3B2F2F;">
                Email otomatis dari formulir Daftar Kabar SOVLO. Kamu bisa langsung membalas email ini untuk menghubungi pendaftar.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    "SOVLO — Essential Forms, Quiet Presence.",
    "",
    "Pendaftar Baru Koleksi SOVLO",
    "---------------------------",
    `Email   : ${email}`,
    `Bahasa  : ${languageLabel}`,
    `Waktu   : ${rawWibTime}`,
    "Sumber  : Landing Page SOVLO",
    "",
    "Kamu bisa langsung membalas email ini untuk menghubungi pendaftar.",
  ].join("\n");

  return { subject, html, text };
}
