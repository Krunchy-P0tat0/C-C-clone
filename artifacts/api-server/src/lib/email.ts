import { Resend } from "resend";
import { logger } from "./logger";

let _client: Resend | null = null;

function getClient(): Resend | null {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) {
    logger.warn(
      "Email notifications not configured. Set RESEND_API_KEY secret to enable.",
    );
    return null;
  }
  if (!_client) {
    _client = new Resend(apiKey);
  }
  return _client;
}

export interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  from?: string;
}

export async function sendEmail(opts: SendEmailOptions): Promise<boolean> {
  const client = getClient();
  if (!client) return false;

  const from =
    opts.from ??
    process.env["DEFAULT_FROM_EMAIL"] ??
    "Aurelia & Co. <hello@aureliaco.com>";

  const replyTo =
    opts.replyTo ??
    process.env["DEFAULT_REPLY_TO"] ??
    undefined;

  try {
    const { error } = await client.emails.send({
      from,
      to: Array.isArray(opts.to) ? opts.to : [opts.to],
      subject: opts.subject,
      html: opts.html,
      ...(opts.text ? { text: opts.text } : {}),
      ...(replyTo ? { reply_to: replyTo } : {}),
    });

    if (error) {
      logger.error({ error }, "Resend returned an error");
      return false;
    }

    return true;
  } catch (err) {
    logger.error({ err }, "Email send failed");
    return false;
  }
}

export function buildInquiryAutoReply(firstName: string): { html: string; text: string } {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your enquiry has reached our atelier</title>
</head>
<body style="margin:0;padding:0;background-color:#F3F3F3;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F3F3F3;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;">

          <!-- Header bar -->
          <tr>
            <td style="background-color:#1a1a1a;padding:32px 48px;text-align:center;">
              <p style="margin:0;color:#CC1818;font-size:9px;letter-spacing:0.35em;text-transform:uppercase;font-family:Helvetica,Arial,sans-serif;">
                Aurelia &amp; Co.
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:48px 48px 40px;border-left:1px solid #e8e8e8;border-right:1px solid #e8e8e8;">
              <p style="margin:0 0 28px;font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#CC1818;font-family:Helvetica,Arial,sans-serif;">
                Enquiry Received
              </p>
              <h1 style="margin:0 0 24px;font-size:28px;font-weight:300;color:#1a1a1a;line-height:1.3;font-family:Georgia,'Times New Roman',serif;">
                Dear ${firstName},
              </h1>
              <p style="margin:0 0 20px;font-size:15px;line-height:1.8;color:#555555;font-family:Helvetica,Arial,sans-serif;">
                Your enquiry has reached our atelier and a member of our team
                will be in touch shortly to learn more about your event.
              </p>
              <p style="margin:0 0 20px;font-size:15px;line-height:1.8;color:#555555;font-family:Helvetica,Arial,sans-serif;">
                We review every enquiry with care and respond personally. Should
                you wish to reach us in the meantime, please reply directly to
                this message.
              </p>
              <p style="margin:0;font-size:15px;line-height:1.8;color:#555555;font-family:Helvetica,Arial,sans-serif;">
                With warmth,
              </p>
              <p style="margin:8px 0 0;font-size:15px;line-height:1.8;color:#1a1a1a;font-family:Georgia,'Times New Roman',serif;font-style:italic;">
                The Aurelia &amp; Co. Atelier
              </p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 48px;border-left:1px solid #e8e8e8;border-right:1px solid #e8e8e8;">
              <div style="height:1px;background-color:#e8e8e8;"></div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:24px 48px 32px;background-color:#f9f9f9;border:1px solid #e8e8e8;border-top:none;text-align:center;">
              <p style="margin:0 0 6px;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:#aaaaaa;font-family:Helvetica,Arial,sans-serif;">
                New York &nbsp;·&nbsp; Los Angeles &nbsp;·&nbsp; Miami &nbsp;·&nbsp; Florence
              </p>
              <p style="margin:0;font-size:10px;color:#cccccc;font-family:Helvetica,Arial,sans-serif;">
                This message was sent in response to your enquiry at aureliaco.com.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = `Dear ${firstName},

Your enquiry has reached our atelier and a member of our team will be in touch shortly to learn more about your event.

We review every enquiry with care and respond personally. Should you wish to reach us in the meantime, please reply directly to this message.

With warmth,
The Aurelia & Co. Atelier

—
New York · Los Angeles · Miami · Florence
aureliaco.com`;

  return { html, text };
}
