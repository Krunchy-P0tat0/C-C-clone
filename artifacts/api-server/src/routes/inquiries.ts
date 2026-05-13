import { Router, type IRouter } from "express";
import { db, inquiriesTable, insertInquirySchema } from "@workspace/db";
import { desc } from "drizzle-orm";
import { z } from "zod/v4";
import { logger } from "../lib/logger";
import { sendTelegramMessage, formatNotification } from "../lib/telegram";
import { sendEmail } from "../lib/email";
import { getInquiryEmailTemplate } from "../lib/emailTemplates";
import { getBrandSettings } from "../lib/brandSettings";
import { inquiryLimiter, adminLimiter } from "../lib/rateLimiter";

const router: IRouter = Router();

const inquiryBodySchema = insertInquirySchema.extend({
  email: z.string().email().max(255),
  guests: z.coerce.number().int().min(1).max(10000),
  firstName: z.string().min(1).max(120),
  lastName: z.string().min(1).max(120),
  phone: z.string().min(3).max(64),
  service: z.string().min(1).max(120),
  eventDate: z.string().min(1).max(80),
  destinationEvent: z.enum(["yes", "no"]),
  destinationServices: z.enum(["yes", "no"]),
  occasion: z.string().min(1).max(120),
  office: z.string().min(1).max(120),
  location: z.string().min(1).max(255),
  venue: z.string().max(255).optional().nullable(),
  additional: z.string().max(5000).optional().nullable(),
  hearAboutUs: z.string().max(255).optional().nullable(),
});

router.post("/inquiries", inquiryLimiter, async (req, res) => {
  const parsed = inquiryBodySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid submission" });
  }

  const data = parsed.data;

  try {
    const [inserted] = await db
      .insert(inquiriesTable)
      .values({
        ...data,
        venue: data.venue ?? null,
        additional: data.additional ?? null,
        hearAboutUs: data.hearAboutUs ?? null,
      })
      .returning({ id: inquiriesTable.id });

    // Notifications — non-blocking, failures never break the response
    getBrandSettings()
      .then(async (brand) => {
        // Telegram
        const message = formatNotification(`New Inquiry — ${brand.siteName}`, [
          { label: "Name", value: `${data.firstName} ${data.lastName}` },
          { label: "Email", value: data.email },
          { label: "Phone", value: data.phone },
          { label: "Service", value: data.service },
          { label: "Occasion", value: data.occasion },
          { label: "Event Date", value: data.eventDate },
          { label: "Guests", value: String(data.guests) },
          { label: "Location", value: data.location },
          { label: "Destination Event", value: data.destinationEvent === "yes" ? "Yes" : "No" },
          { label: "Destination Services", value: data.destinationServices === "yes" ? "Yes" : "No" },
          { label: "Preferred Office", value: data.office },
          { label: "Featured Venue", value: data.venue || null },
          { label: "Heard About Us", value: data.hearAboutUs || null },
          { label: "Notes", value: data.additional || null },
        ]);
        sendTelegramMessage(message).catch((err) =>
          logger.error({ err }, "Telegram notification failed (inquiry)"),
        );

        // Auto-reply email — template chosen by occasion
        const tpl = getInquiryEmailTemplate({
          firstName: data.firstName,
          eventType: data.occasion,
          eventDate: data.eventDate,
          guests: String(data.guests),
          location: data.location,
          siteName: brand.siteName,
        });
        sendEmail({ to: data.email, ...tpl }).catch((err) =>
          logger.error({ err }, "Auto-reply email failed (inquiry)"),
        );
      })
      .catch((err) => logger.error({ err }, "Post-insert notifications failed (inquiry)"));


    return res.status(201).json({ id: inserted.id, status: "received" });
  } catch (err) {
    logger.error({ err }, "Failed to save inquiry");
    return res.status(500).json({ error: "Could not save inquiry" });
  }
});

router.get("/inquiries", adminLimiter, async (req, res) => {
  const adminToken = process.env["ADMIN_TOKEN"];
  if (!adminToken) {
    return res.status(503).json({ error: "Admin disabled. Set ADMIN_TOKEN secret to enable." });
  }

  const provided =
    req.header("x-admin-token") ||
    (typeof req.query["token"] === "string" ? req.query["token"] : "");

  if (provided !== adminToken) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const rows = await db
      .select()
      .from(inquiriesTable)
      .orderBy(desc(inquiriesTable.createdAt))
      .limit(200);
    return res.json({ inquiries: rows });
  } catch (err) {
    logger.error({ err }, "Failed to fetch inquiries");
    return res.status(500).json({ error: "Could not retrieve inquiries" });
  }
});

export default router;
