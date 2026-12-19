const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

type RegisterOtpTemplateOptions = {
  year?: number;
};

export function registerOtpTemplate(
  otp: string,
  expiresInMinutes: number,
  options: RegisterOtpTemplateOptions = {},
): string {
  const escapedOtp = escapeHtml(otp);
  const minutes = escapeHtml(String(expiresInMinutes));
  const year = options.year ?? new Date().getFullYear();

  return `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light" />
    <title>Verifikasi Email BuyBuy</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f4f5;">
    <!-- Preheader (teks pratinjau di inbox) -->
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      Kode verifikasi BuyBuy Anda: ${escapedOtp}. Berlaku ${minutes} menit.
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f5;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
            style="max-width:520px;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:16px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#18181b;">

            <!-- Header -->
            <tr>
              <td align="center" style="background-color:#38bdf8;padding:24px 32px;text-align:center;">
                <span style="font-size:26px;line-height:32px;font-weight:700;letter-spacing:0.3px;color:#ffffff;">BuyBuy</span>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:36px 32px 8px 32px;">
                <h1 style="margin:0 0 12px 0;text-align:center;font-size:22px;line-height:30px;font-weight:700;color:#18181b;">
                  Verifikasi Email Anda
                </h1>
                <p style="margin:0;font-size:15px;line-height:24px;color:#52525b;">
                  Terima kasih telah mendaftar di BuyBuy. Masukkan kode berikut
                  untuk menyelesaikan registrasi akun Anda.
                </p>
              </td>
            </tr>

            <!-- Label (di luar kotak kode) -->
            <tr>
              <td style="padding:24px 32px 8px 32px;">
                <p style="margin:0;text-align:center;font-size:12px;line-height:16px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#71717a;">
                  Kode verifikasi
                </p>
              </td>
            </tr>

            <!-- OTP -->
            <tr>
              <td style="padding:0 32px 24px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center"
                      style="background-color:#f0f9ff;border:2px dashed #38bdf8;border-radius:12px;padding:24px 16px;">
                      <p style="margin:0;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:36px;line-height:44px;font-weight:700;letter-spacing:10px;padding-left:10px;color:#18181b;-webkit-user-select:all;user-select:all;">
                        ${escapedOtp}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Info -->
            <tr>
              <td style="padding:0 32px 8px 32px;">
                <p style="margin:0;font-size:14px;line-height:22px;color:#3f3f46;">
                  Kode ini berlaku selama <strong>${minutes} menit</strong>.
                </p>
              </td>
            </tr>

            <!-- Security notice -->
            <tr>
              <td style="padding:16px 32px 32px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="background-color:#fffbeb;border-left:4px solid #f59e0b;border-radius:8px;padding:12px 16px;font-size:13px;line-height:20px;color:#78350f;">
                      <strong>Jaga kerahasiaan kode ini.</strong>
                      Jangan bagikan kepada siapa pun, termasuk pihak yang
                      mengaku sebagai BuyBuy.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#fafafa;border-top:1px solid #e4e4e7;padding:20px 32px;">
                <p style="margin:0 0 6px 0;font-size:12px;line-height:18px;color:#71717a;">
                  Jika Anda tidak melakukan registrasi, silakan abaikan email ini.
                </p>
                <p style="margin:0;font-size:12px;line-height:18px;color:#a1a1aa;">
                  &copy; ${year} BuyBuy. Seluruh hak cipta dilindungi.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
