# Aurelia & Co. — Full Code Audit Prompt
## Copy this entire file and paste into ChatGPT for a design/code audit

---

**Context:** Aurelia & Co. is a luxury event-planning site. We recently completed a full frontend visual rebrand to match Colin Cowie Lifestyle's identity (colincowie.com). The backend is Node/Express/PostgreSQL. Please audit for: code quality, consistency, accessibility, performance, security, and anything that could be improved.

---

## TECH STACK
- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS v4, Framer Motion, Wouter (routing)
- **Backend:** Node.js 24, Express 5, TypeScript, Drizzle ORM, PostgreSQL
- **Monorepo:** pnpm workspaces
- **Notifications:** Telegram Bot API
- **Validation:** Zod v4

## BRAND / DESIGN SYSTEM
- Background: `#F3F3F3`
- Text: `#333333`
- Primary/CTA: `#CC1818` (red)
- Navy accent: `#003D68`
- Fonts: `Cormorant Garamond` (headings), `DM Sans` (body)
- Logo: Colin Cowie Lifestyle (`/attached_assets/logo.png`), rendered black via `filter: brightness(0)`

---

## FILE: artifacts/aurelia/index.html

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
    <title>Aurelia & Co. — Luxury Destination Events</title>
    <meta name="description" content="Aurelia & Co. is a luxury event-planning house designing and producing weddings, private celebrations, and brand experiences across New York, Los Angeles, Miami, and Florence." />
    <meta name="theme-color" content="#0a0a0a" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Aurelia & Co." />
    <meta property="og:title" content="Aurelia & Co. — Luxury Destination Events" />
    <meta property="og:description" content="A luxury event-planning house designing weddings, private celebrations, and brand experiences across New York, Los Angeles, Miami, and Florence." />
    <meta property="og:image" content="/opengraph.jpg" />
    <meta property="og:image:alt" content="Aurelia & Co." />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Aurelia & Co." />
    <meta name="twitter:description" content="Luxury destination events across New York, Los Angeles, Miami, and Florence." />
    <meta name="twitter:image" content="/opengraph.jpg" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## FILE: artifacts/aurelia/src/index.css

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Sans:wght@300;400;500;600&display=swap');
@import "tailwindcss";
@import "tw-animate-css";
@plugin "@tailwindcss/typography";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: hsl(var(--background));
  --color-foreground: hsl(var(--foreground));
  --color-border: hsl(var(--border));
  --color-input: hsl(var(--input));
  --color-ring: hsl(var(--ring));
  --color-card: hsl(var(--card));
  --color-card-foreground: hsl(var(--card-foreground));
  --color-card-border: hsl(var(--card-border));
  --color-popover: hsl(var(--popover));
  --color-popover-foreground: hsl(var(--popover-foreground));
  --color-popover-border: hsl(var(--popover-border));
  --color-primary: hsl(var(--primary));
  --color-primary-foreground: hsl(var(--primary-foreground));
  --color-primary-border: var(--primary-border);
  --color-secondary: hsl(var(--secondary));
  --color-secondary-foreground: hsl(var(--secondary-foreground));
  --color-secondary-border: var(--secondary-border);
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
  --color-muted-border: var(--muted-border);
  --color-accent: hsl(var(--accent));
  --color-accent-foreground: hsl(var(--accent-foreground));
  --color-accent-border: var(--accent-border);
  --color-destructive: hsl(var(--destructive));
  --color-destructive-foreground: hsl(var(--destructive-foreground));
  --color-destructive-border: var(--destructive-border);
  --font-sans: var(--app-font-sans);
  --font-serif: var(--app-font-serif);
  --font-mono: var(--app-font-mono);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

/* LIGHT MODE — Colin Cowie palette */
:root {
  --app-font-sans: 'DM Sans', sans-serif;
  --app-font-serif: 'Cormorant Garamond', serif;
  --app-font-mono: monospace;
  --background: 0 0% 95%;       /* #F3F3F3 */
  --foreground: 0 0% 20%;       /* #333333 */
  --card: 0 0% 98%;
  --card-foreground: 0 0% 20%;
  --card-border: 0 0% 88%;
  --popover: 0 0% 98%;
  --popover-foreground: 0 0% 20%;
  --popover-border: 0 0% 88%;
  --primary: 0 80% 44%;         /* #CC1818 red */
  --primary-foreground: 0 0% 100%;
  --secondary: 207 100% 21%;    /* #003D68 navy */
  --secondary-foreground: 0 0% 100%;
  --muted: 0 0% 91%;
  --muted-foreground: 0 0% 45%;
  --accent: 0 80% 44%;
  --accent-foreground: 0 0% 100%;
  --destructive: 0 84% 60%;
  --destructive-foreground: 0 0% 100%;
  --border: 0 0% 85%;
  --input: 0 0% 85%;
  --ring: 0 80% 44%;
  --radius: 0rem;
}

@layer base {
  * { @apply border-border; }
  body {
    @apply font-sans antialiased bg-background text-foreground selection:bg-primary/20 selection:text-primary;
    background-color: #F3F3F3;
    color: #333333;
  }
  h1, h2, h3, h4, h5, h6 {
    @apply font-serif;
    letter-spacing: 0.01em;
  }
}
```

---

## FILE: artifacts/aurelia/src/components/layout/navbar.tsx

```tsx
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { useSiteSettings } from "@/lib/SiteSettingsContext";
import logoAsset from "@assets/logo.png";

const navLinks = [
  { name: "Weddings", href: "/weddings" },
  { name: "Corporate Events", href: "/corporate" },
  { name: "Milestone Events", href: "/private-events" },
  {
    name: "Destinations", href: "/destinations",
    dropdown: [
      { name: "Italy", href: "/destinations#italy" },
      { name: "France", href: "/destinations#france" },
      { name: "Caribbean", href: "/destinations#caribbean" },
      { name: "Asia", href: "/destinations#asia" },
      { name: "USA", href: "/destinations#usa" },
    ],
  },
  { name: "Europe", href: "/europe" },
  { name: "Inquire", href: "/inquiry" },
  {
    name: "More", href: "#",
    dropdown: [
      { name: "About", href: "/about" },
      { name: "Portfolio", href: "/portfolio" },
      { name: "Journal", href: "/journal" },
      { name: "Press", href: "/press" },
      { name: "Contact", href: "/contact" },
    ],
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { settings } = useSiteSettings();
  const { siteName, logoUrl } = settings;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setMobileMenuOpen(false); }, [location]);

  const effectiveLogo = logoUrl || logoAsset;

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-400 ${
          scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm py-2" : "bg-white/90 py-3"
        }`}
        style={{ borderBottom: "1px solid #e8e8e8" }}
      >
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between">
            <Link href="/" aria-label={`${siteName} Home`} className="flex-1">
              <img
                src={effectiveLogo}
                alt={siteName}
                className="h-8 md:h-10 object-contain object-left"
                style={{ filter: "brightness(0)" }}
              />
            </Link>

            <nav className="hidden lg:flex items-center">
              {navLinks.map((link, idx) => (
                <div key={link.name} className="relative group flex items-center">
                  {idx > 0 && <span className="text-gray-300 mx-3 select-none text-xs">|</span>}
                  <div className="relative group">
                    <Link
                      href={link.href !== "#" ? link.href : ""}
                      className="text-[11px] uppercase tracking-[0.18em] text-[#333333] hover:text-[#CC1818] transition-colors flex items-center gap-0.5 py-3 font-medium"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {link.name}
                      {link.dropdown && <ChevronDown className="w-3 h-3 ml-0.5" />}
                    </Link>
                    {link.dropdown && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <div className="bg-white border border-[#e8e8e8] shadow-md p-5 min-w-[180px] flex flex-col gap-3">
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="text-[12px] text-[#555] hover:text-[#CC1818] transition-colors whitespace-nowrap"
                              style={{ fontFamily: "'DM Sans', sans-serif" }}
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </nav>

            <button className="lg:hidden text-[#333] p-2 -mr-2" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }} transition={{ type: "tween", duration: 0.35 }}
            className="fixed inset-0 z-50 bg-white flex flex-col"
          >
            <div className="p-5 flex justify-between items-center border-b border-[#e8e8e8]">
              <img src={effectiveLogo} alt={siteName} className="h-8 object-contain" style={{ filter: "brightness(0)" }} />
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" className="p-2 -mr-2">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div key={link.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <Link href={link.href !== "#" ? link.href : ""} className="font-serif text-2xl text-[#333] hover:text-[#CC1818] transition-colors block" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="mt-3 pl-4 flex flex-col gap-2 border-l-2 border-[#CC1818]/20">
                      {link.dropdown.map((item) => (
                        <Link key={item.name} href={item.href} className="text-xs uppercase tracking-wider text-[#777] hover:text-[#CC1818] block py-1">
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

---

## FILE: artifacts/aurelia/src/components/layout/footer.tsx

```tsx
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useSiteSettings } from "@/lib/SiteSettingsContext";
import logoAsset from "@assets/logo.png";

// (Link arrays: servicesLinks, companyLinks, policyLinks, workWithUsLinks defined here)
// Full 5-column footer: Brand + logo | Services | Company | Get in Touch | Work With Us
// Dark background #1a1a1a, logo inverted white, red section headers, red CTA button
// Social icons: Instagram, Pinterest, LinkedIn

export function Footer() {
  // Uses useSiteSettings() for: siteName, logoUrl, primaryEmail, primaryPhone,
  // instagramUrl, linkedinUrl, pinterestUrl
  // Red "Send Inquiry" button: style={{ backgroundColor: "#CC1818" }}
  // Copyright: © {new Date().getFullYear()} {siteName}. All Rights Reserved.
  // Policy links: /privacy, /terms
}
```

---

## FILE: artifacts/aurelia/src/pages/home.tsx

```tsx
// Homepage sections (in order):
// 1. HERO — full viewport, ogImage.jpg background, #CC1818 "Send an Inquiry" CTA
// 2. INTRO STRIP — white bg, red eyebrow, Cormorant heading, body copy, red underline link
// 3. FEATURED IN — "As Seen In" press strip: Vogue, Architectural Digest, Town & Country,
//    Harper's Bazaar, Condé Nast Traveler, Robb Report (text logos, #bbb → #333 on hover)
// 4. SERVICES — #F3F3F3 bg, 3-card grid (Weddings, Corporate Events, Milestone Events)
// 5. 40 YEARS BANNER — #003D68 navy bg, white text, ghost border "Our Legacy" button
// 6. SIGNATURE WORK — white bg, 2 portfolio project cards, staggered layout
// 7. CCL EUROPE — #F3F3F3, text + image 2-col, red "Explore Europe" CTA
// 8. SOCIAL FEED — white bg, SocialFeed component

// Key pattern: all CTAs use style={{ backgroundColor: "#CC1818" }} with
// onMouseEnter/Leave hover to #a51212. Ghost button on navy banner only.
```

---

## FILE: artifacts/aurelia/src/pages/weddings.tsx

```tsx
// Sections: intro text (pt-32), full-width hero image, #F3F3F3 offerings grid (6 items),
// selected weddings portfolio cards (if any), red "Begin a Conversation" CTA section.
// All bg-secondary/30 replaced with style={{ backgroundColor: "#F3F3F3" }}
// All border/ghost buttons replaced with solid #CC1818 red buttons
```

---

## FILE: artifacts/aurelia/src/pages/about.tsx

```tsx
// Sections: intro (OUR STORY eyebrow, large serif h1), 2-col image+text philosophy,
// #F3F3F3 studio principles grid (3: Discretion, Precision, Imagination),
// 4-col ateliers grid (New York, Los Angeles, Miami, Florence),
// CTA section with red "Begin a Conversation" button.
```

---

## FILE: artifacts/aurelia/src/pages/corporate.tsx

```tsx
// Sections: 80vh hero image overlay, intro text, #F3F3F3 corporate offerings
// (alternating image/text layout: Galas & Benefits, Product Launches, Brand Activations,
// Conferences & Summits), portfolio cards if any, red "Begin a Conversation" CTA.
```

---

## FILE: artifacts/aurelia/src/pages/private-events.tsx

```tsx
// Sections: 80vh hero overlay, intro text, #F3F3F3 private offerings grid (6 items),
// 2-col "Designed in private" section with mid-page red CTA,
// portfolio cards if any, bottom red "Speak with us in confidence" CTA.
```

---

## FILE: artifacts/aurelia/src/pages/europe.tsx

```tsx
// Sections: 85vh hero overlay (Florence), stats row (12 years, 180+ celebrations, 60+ venues),
// #F3F3F3 services grid (Italian Lakes, Côte d'Azur, Greek Islands, Iberian Peninsula),
// 2-col "Via de' Tornabuoni" section, red "Plan a European Celebration" button.
```

---

## FILE: artifacts/aurelia/src/pages/inquiry.tsx (FULL)

```tsx
// Full inquiry form with:
// - Grouped event type select (Weddings & Milestones, Private Celebrations, Corporate & Brand)
// - Event date, guest count
// - Location, destination event radio, travel concierge radio
// - Featured venue select
// - First/Last name, email, phone
// - Additional notes textarea
// - "How did you hear about us?" select
// - Red submit button: style={{ backgroundColor: "#CC1818" }}
// - POST to /api/inquiries with derived service/occasion/office fields
// - Success state: "Thank you for your interest" message
// - Error state: inline error above submit button
```

---

## FILE: artifacts/api-server/src/app.ts (Express app setup)

```typescript
import express from "express";
import cors from "cors"; // dynamic origin list from env vars
import helmet from "helmet"; // contentSecurityPolicy: false
import pinoHttp from "pino-http";
import router from "./routes";

// CORS: reads ALLOWED_ORIGINS env, falls back to REPLIT_DEV_DOMAIN + REPLIT_DEPLOYMENT_URL
// Middleware: pinoHttp logging → helmet → cors → json/urlencoded (64kb limit)
// Routes: app.use("/api", router)
// Error handlers: 404 → { error: "Not found" }, CORS error → 403, else 500
```

---

## FILE: artifacts/api-server/src/routes/inquiries.ts (FULL)

```typescript
// POST /api/inquiries
// - Rate limited (inquiryLimiter)
// - Validates with Zod: eventType, eventDate, guests (coerced number 1-10000),
//   firstName, lastName, email, phone, service, occasion, office, location,
//   venue (optional), additional (optional, max 5000), hearAboutUs (optional)
// - Inserts into inquiriesTable via Drizzle ORM
// - Fire-and-forget Telegram notification via sendTelegramMessage()
// - Returns: 201 { id, status: "received" } | 400 | 500

// GET /api/inquiries
// - Admin only (adminLimiter)
// - Requires ADMIN_TOKEN env var + x-admin-token header or ?token= param
// - Returns last 200 inquiries ordered by createdAt desc
// - Returns 503 if ADMIN_TOKEN not set
```

---

## FILE: artifacts/api-server/src/routes/newsletter.ts (FULL)

```typescript
// POST /api/newsletter
// - Rate limited (newsletterLimiter)
// - Validates: email (email format, max 255), source (optional, max 80)
// - Inserts into newsletterTable, onConflictDoNothing on email
// - Fire-and-forget Telegram notification
// - Returns: 201 { status: "subscribed" } | 400 | 500
```

---

## FILE: artifacts/api-server/src/lib/telegram.ts (FULL)

```typescript
// sendTelegramMessage(text: string): Promise<boolean>
// - Reads TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID from env
// - POSTs to https://api.telegram.org/bot{token}/sendMessage
// - parse_mode: "MarkdownV2", disable_web_page_preview: true
// - Returns false + logs warn if env vars missing; false + logs error on failure

// formatNotification(title: string, fields: { label, value }[]): string
// - Escapes MarkdownV2 special chars
// - Filters out null/undefined/empty values
// - Format: *Title*\n\n*Label:* Value\n...\n\n_timestamp_
```

---

## DATABASE SCHEMA (Drizzle ORM, PostgreSQL)

```typescript
// inquiriesTable columns:
//   id (serial PK), eventType, eventDate, guests (integer),
//   firstName, lastName, email, phone, service, occasion, office,
//   location, venue (nullable), additional (nullable text),
//   hearAboutUs (nullable), destinationEvent, destinationServices,
//   createdAt (timestamp, default now())

// newsletterTable columns:
//   id (serial PK), email (unique), source (default "footer"), createdAt

// brandSettingsTable columns:
//   id (serial PK), siteName, logoUrl (nullable), primaryEmail (nullable),
//   primaryPhone (nullable), instagramUrl (nullable), linkedinUrl (nullable),
//   pinterestUrl (nullable), updatedAt
```

---

## KEY ENVIRONMENT VARIABLES REQUIRED

```
TELEGRAM_BOT_TOKEN   — Telegram bot token for notifications
TELEGRAM_CHAT_ID     — Telegram chat ID to send to
ADMIN_TOKEN          — Token for GET /api/inquiries admin endpoint
ALLOWED_ORIGINS      — Comma-separated production origins (optional in dev)
DATABASE_URL         — PostgreSQL connection string
```

---

## AUDIT QUESTIONS FOR CHATGPT

Please review this codebase and answer:

1. **Design consistency** — Is the Colin Cowie rebrand (red #CC1818, navy #003D68, Cormorant Garamond, DM Sans, #F3F3F3 bg) consistently applied everywhere? Are there any remaining old patterns (ghost buttons, wrong backgrounds, old fonts)?

2. **Accessibility** — Are color contrasts sufficient? Are all interactive elements keyboard-accessible? Are ARIA labels present where needed?

3. **Performance** — Are there unnecessary re-renders, missing `loading="lazy"` attributes, unoptimized images, or missing memoization?

4. **Security** — Is the API properly rate-limited? Is the admin endpoint secure? Are there any XSS/injection risks? Is CORS configured correctly?

5. **TypeScript quality** — Are there any type casts that could be made safer? Missing types?

6. **Code quality** — Is there duplication that could be extracted into shared components? Inline styles that should be tokens? Inconsistent patterns?

7. **SEO** — Are meta tags, OG tags, and structured data adequate for a luxury brand?

8. **Mobile responsiveness** — Are all sections responsive and functional on small screens?

9. **Form UX** — Is the inquiry form validation user-friendly? Are error states clear?

10. **Backend** — Are there any missing error cases, database transaction opportunities, or API improvements?
