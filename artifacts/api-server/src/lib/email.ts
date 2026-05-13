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

