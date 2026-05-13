// ---------------------------------------------------------------------------
// Email template router for inquiry auto-replies.
// Each template returns { subject, html, text }.
// Tokens: firstName, eventType, eventDate, guests, location, siteName.
// Adding a new template: implement the TemplateBuilder signature and add a
// routing rule in getInquiryEmailTemplate().
// ---------------------------------------------------------------------------

export interface TemplateData {
  firstName: string;
  eventType: string;
  eventDate: string;
  guests: string;
  location: string;
  siteName: string;
}

export interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

// ---------------------------------------------------------------------------
// Routing sets
// ---------------------------------------------------------------------------

const WEDDING_OCCASIONS = new Set([
  "Wedding",
  "Destination Wedding",
  "Engagement Party",
  "Rehearsal Dinner",
  "Welcome Party",
  "Farewell Brunch",
]);

const PRIVATE_OCCASIONS = new Set([
  "Birthday Celebration",
  "Anniversary",
  "Bar/Bat Mitzvah",
  "Graduation",
  "Baby Shower",
  "Bridal Shower",
  "Holiday Celebration",
  "Family Gathering",
  "Milestone Event",
]);

const CORPORATE_OCCASIONS = new Set([
  "Corporate Gala",
  "Product Launch",
  "Brand Activation",
  "Conference",
  "Executive Retreat",
  "Awards Dinner",
  "Fundraiser",
]);

// ---------------------------------------------------------------------------
// Shared HTML shell
// Wraps a label + body block in the Aurelia & Co. email chrome.
// ---------------------------------------------------------------------------

function shell(label: string, bodyHtml: string, siteName: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${label}</title>
</head>
<body style="margin:0;padding:0;background-color:#F3F3F3;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F3F3F3;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;">

          <!-- Header -->
          <tr>
            <td style="background-color:#1a1a1a;padding:32px 48px;text-align:center;">
              <p style="margin:0;color:#CC1818;font-size:9px;letter-spacing:0.35em;text-transform:uppercase;font-family:Helvetica,Arial,sans-serif;">
                ${siteName}
              </p>
            </td>
          </tr>

          <!-- Label strip -->
          <tr>
            <td style="padding:28px 48px 0;border-left:1px solid #e8e8e8;border-right:1px solid #e8e8e8;">
              <p style="margin:0;font-size:10px;letter-spacing:0.28em;text-transform:uppercase;color:#CC1818;font-family:Helvetica,Arial,sans-serif;">
                ${label}
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:20px 48px 40px;border-left:1px solid #e8e8e8;border-right:1px solid #e8e8e8;">
              ${bodyHtml}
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
}

function p(text: string): string {
  return `<p style="margin:0 0 20px;font-size:15px;line-height:1.8;color:#555555;font-family:Helvetica,Arial,sans-serif;">${text}</p>`;
}

function h1(text: string): string {
  return `<h1 style="margin:0 0 24px;font-size:28px;font-weight:300;color:#1a1a1a;line-height:1.3;font-family:Georgia,'Times New Roman',serif;">${text}</h1>`;
}

function signature(): string {
  return `<p style="margin:0;font-size:15px;line-height:1.8;color:#555555;font-family:Helvetica,Arial,sans-serif;">With warmth,</p>
              <p style="margin:8px 0 0;font-size:15px;line-height:1.8;color:#1a1a1a;font-family:Georgia,'Times New Roman',serif;font-style:italic;">The Atelier</p>`;
}

// ---------------------------------------------------------------------------
// Templates
// ---------------------------------------------------------------------------

function weddingTemplate(d: TemplateData): EmailTemplate {
  const subject = `Your wedding enquiry has reached our atelier`;

  const bodyHtml = `
    ${h1(`Dear ${d.firstName},`)}
    ${p(`Your enquiry for a <strong style="font-weight:500;color:#1a1a1a;">${d.eventType}</strong> on <strong style="font-weight:500;color:#1a1a1a;">${d.eventDate}</strong> in <strong style="font-weight:500;color:#1a1a1a;">${d.location}</strong> has reached our atelier, and we are grateful you are considering us for one of life's most meaningful celebrations.`)}
    ${p(`A member of our team will be in touch shortly to learn more about your vision. We approach every wedding with the same care we would give our own — and we look forward to the conversation ahead.`)}
    ${p(`In the meantime, please reply to this message with any further details you would like to share.`)}
    ${signature()}`;

  const text = `Dear ${d.firstName},

Your enquiry for a ${d.eventType} on ${d.eventDate} in ${d.location} has reached our atelier, and we are grateful you are considering us for one of life's most meaningful celebrations.

A member of our team will be in touch shortly to learn more about your vision. We approach every wedding with the same care we would give our own — and we look forward to the conversation ahead.

In the meantime, please reply to this message with any further details you would like to share.

With warmth,
The Atelier

—
New York · Los Angeles · Miami · Florence
aureliaco.com`;

  return { subject, html: shell("Wedding Enquiry", bodyHtml, d.siteName), text };
}

function privateTemplate(d: TemplateData): EmailTemplate {
  const subject = `Your celebration enquiry has reached our atelier`;

  const bodyHtml = `
    ${h1(`Dear ${d.firstName},`)}
    ${p(`Your enquiry for a <strong style="font-weight:500;color:#1a1a1a;">${d.eventType}</strong> on <strong style="font-weight:500;color:#1a1a1a;">${d.eventDate}</strong> in <strong style="font-weight:500;color:#1a1a1a;">${d.location}</strong> has reached our atelier. Every milestone deserves to be marked beautifully, and we take great care with every celebration we are trusted to produce.`)}
    ${p(`A member of our team will be in touch shortly to learn more about what you have in mind for this occasion.`)}
    ${p(`Should you wish to reach us in the meantime, please reply directly to this message.`)}
    ${signature()}`;

  const text = `Dear ${d.firstName},

Your enquiry for a ${d.eventType} on ${d.eventDate} in ${d.location} has reached our atelier. Every milestone deserves to be marked beautifully, and we take great care with every celebration we are trusted to produce.

A member of our team will be in touch shortly to learn more about what you have in mind for this occasion.

Should you wish to reach us in the meantime, please reply directly to this message.

With warmth,
The Atelier

—
New York · Los Angeles · Miami · Florence
aureliaco.com`;

  return { subject, html: shell("Private Celebration Enquiry", bodyHtml, d.siteName), text };
}

function corporateTemplate(d: TemplateData): EmailTemplate {
  const subject = `Your event enquiry has reached our atelier`;

  const bodyHtml = `
    ${h1(`Dear ${d.firstName},`)}
    ${p(`Thank you for reaching out. Your enquiry for a <strong style="font-weight:500;color:#1a1a1a;">${d.eventType}</strong> on <strong style="font-weight:500;color:#1a1a1a;">${d.eventDate}</strong> in <strong style="font-weight:500;color:#1a1a1a;">${d.location}</strong> — for approximately <strong style="font-weight:500;color:#1a1a1a;">${d.guests}</strong> guests — has been received and is with our team.`)}
    ${p(`We will be in touch shortly to understand the brief in full and discuss how we can best support your objectives.`)}
    ${p(`In the meantime, please reply to this message with any additional context you would like to share ahead of our conversation.`)}
    ${signature()}`;

  const text = `Dear ${d.firstName},

Thank you for reaching out. Your enquiry for a ${d.eventType} on ${d.eventDate} in ${d.location} — for approximately ${d.guests} guests — has been received and is with our team.

We will be in touch shortly to understand the brief in full and discuss how we can best support your objectives.

In the meantime, please reply to this message with any additional context you would like to share ahead of our conversation.

With warmth,
The Atelier

—
New York · Los Angeles · Miami · Florence
aureliaco.com`;

  return { subject, html: shell("Corporate Event Enquiry", bodyHtml, d.siteName), text };
}

function generalTemplate(d: TemplateData): EmailTemplate {
  const subject = `Your enquiry has reached our atelier`;

  const bodyHtml = `
    ${h1(`Dear ${d.firstName},`)}
    ${p(`Your enquiry has reached our atelier and a member of our team will be in touch shortly to learn more about your <strong style="font-weight:500;color:#1a1a1a;">${d.eventType}</strong>.`)}
    ${p(`We review every enquiry with care and respond personally. Should you wish to reach us in the meantime, please reply directly to this message.`)}
    ${signature()}`;

  const text = `Dear ${d.firstName},

Your enquiry has reached our atelier and a member of our team will be in touch shortly to learn more about your ${d.eventType}.

We review every enquiry with care and respond personally. Should you wish to reach us in the meantime, please reply directly to this message.

With warmth,
The Atelier

—
New York · Los Angeles · Miami · Florence
aureliaco.com`;

  return { subject, html: shell("Enquiry Received", bodyHtml, d.siteName), text };
}

// ---------------------------------------------------------------------------
// Router
// ---------------------------------------------------------------------------

export function getInquiryEmailTemplate(data: TemplateData): EmailTemplate {
  const occasion = data.eventType.trim();

  if (WEDDING_OCCASIONS.has(occasion)) return weddingTemplate(data);
  if (PRIVATE_OCCASIONS.has(occasion)) return privateTemplate(data);
  if (CORPORATE_OCCASIONS.has(occasion)) return corporateTemplate(data);
  return generalTemplate(data);
}
