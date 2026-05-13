import { Router, type IRouter } from "express";
import { z } from "zod/v4";
import { logger } from "../lib/logger";
import { sendEmail } from "../lib/email";
import { adminLimiter } from "../lib/rateLimiter";

const router: IRouter = Router();

const testEmailSchema = z.object({
  to: z.string().email().max(255),
});

router.post("/test-email", adminLimiter, async (req, res) => {
  const adminToken = process.env["ADMIN_TOKEN"];
  if (!adminToken) {
    return res.status(503).json({ error: "Admin disabled. Set ADMIN_TOKEN secret to enable." });
  }

  const provided =
    req.header("x-admin-token") ??
    (typeof req.query["token"] === "string" ? req.query["token"] : "");

  if (provided !== adminToken) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const parsed = testEmailSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Provide a valid { to } email address in the request body." });
  }

  const { to } = parsed.data;

  logger.info({ to }, "Sending test email");

  const sent = await sendEmail({
    to,
    subject: "Aurelia & Co. — Email System Test",
    html: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>Email Test</title></head>
<body style="margin:0;padding:40px 20px;background:#F3F3F3;font-family:Helvetica,Arial,sans-serif;">
  <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #e8e8e8;">
    <tr><td style="background:#1a1a1a;padding:28px 40px;text-align:center;">
      <p style="margin:0;color:#CC1818;font-size:9px;letter-spacing:0.35em;text-transform:uppercase;">Aurelia &amp; Co.</p>
    </td></tr>
    <tr><td style="padding:40px;">
      <p style="margin:0 0 16px;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#CC1818;">System Test</p>
      <h2 style="margin:0 0 20px;font-size:22px;font-weight:300;color:#1a1a1a;font-family:Georgia,serif;">Email is working.</h2>
      <p style="margin:0;font-size:14px;line-height:1.8;color:#555;">
        This is a test message sent from the Aurelia &amp; Co. admin panel.
        If you received this, transactional email is correctly configured.
      </p>
    </td></tr>
    <tr><td style="padding:20px 40px;background:#f9f9f9;border-top:1px solid #e8e8e8;text-align:center;">
      <p style="margin:0;font-size:10px;color:#aaa;letter-spacing:0.15em;text-transform:uppercase;">New York · Los Angeles · Miami · Florence</p>
    </td></tr>
  </table>
</body>
</html>`,
    text: "This is a test message from the Aurelia & Co. email system. If you received this, transactional email is correctly configured.",
  });

  if (!sent) {
    return res.status(500).json({ error: "Email failed to send. Check RESEND_API_KEY and server logs." });
  }

  return res.status(200).json({ status: "sent", to });
});

export default router;
