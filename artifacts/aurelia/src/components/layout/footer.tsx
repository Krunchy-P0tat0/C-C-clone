import { Link } from "wouter";
import { motion } from "framer-motion";
import { useSiteSettings } from "@/lib/SiteSettingsContext";
import logoAsset from "@assets/logo.png";

const servicesLinks = [
  { label: "Weddings", href: "/weddings" },
  { label: "Corporate Events", href: "/corporate" },
  { label: "Milestone Events", href: "/private-events" },
  { label: "Destinations", href: "/destinations" },
  { label: "Europe", href: "/europe" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Journal", href: "/journal" },
  { label: "Press", href: "/press" },
  { label: "Contact", href: "/contact" },
];

const policyLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

const workWithUsLinks = [
  { label: "Vendor Applications", href: "/vendor" },
  { label: "Internships", href: "/internships" },
  { label: "Careers", href: "/careers" },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
      <rect x="3" y="3" width="18" height="18" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M11 7.5c2 0 3.7 1.4 3.7 3.6 0 2.3-1.4 4.2-3.4 4.2-.7 0-1.3-.4-1.5-.9l-.6 2.4c-.2.8-.8 1.7-1.2 2.3" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4M11 17v-7" />
    </svg>
  );
}

export function Footer() {
  const { settings } = useSiteSettings();
  const { siteName, logoUrl, primaryEmail, primaryPhone, instagramUrl, linkedinUrl, pinterestUrl } = settings;

  const effectiveLogo = logoUrl || logoAsset;

  const socials = [
    { name: "Instagram", href: instagramUrl, icon: <InstagramIcon /> },
    { name: "Pinterest", href: pinterestUrl, icon: <PinterestIcon /> },
    { name: "LinkedIn", href: linkedinUrl, icon: <LinkedInIcon /> },
  ].filter((s) => s.href);

  return (
    <footer style={{ backgroundColor: "#1a1a1a", color: "#e8e8e8" }} className="mt-24">
      <div className="container mx-auto px-6 md:px-12 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8"
        >
          {/* Column 1 — Brand */}
          <div className="lg:col-span-2">
            <img
              src={effectiveLogo}
              alt={siteName}
              className="h-8 object-contain object-left mb-5"
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <p style={{ color: "rgba(232,232,232,0.6)", fontSize: "13px", lineHeight: "1.8" }} className="max-w-xs mb-6">
              Global leader in event design, planning and production. Creating bespoke luxury experiences for discerning clients worldwide — from intimate weddings to expansive corporate events.
            </p>
            {socials.length > 0 && (
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="w-9 h-9 border flex items-center justify-center transition-colors duration-200"
                    style={{ borderColor: "rgba(232,232,232,0.2)", color: "rgba(232,232,232,0.6)" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "#CC1818"; (e.currentTarget as HTMLAnchorElement).style.color = "#CC1818"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(232,232,232,0.2)"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(232,232,232,0.6)"; }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2 — Services */}
          <div>
            <h4 style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.25em" }} className="uppercase mb-5 font-medium">Services</h4>
            <ul className="space-y-3">
              {servicesLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} style={{ color: "rgba(232,232,232,0.65)", fontSize: "13px" }} className="hover:text-[#CC1818] transition-colors block">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div>
            <h4 style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.25em" }} className="uppercase mb-5 font-medium">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} style={{ color: "rgba(232,232,232,0.65)", fontSize: "13px" }} className="hover:text-[#CC1818] transition-colors block">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.25em" }} className="uppercase mb-5 font-medium">Get in Touch</h4>
            {primaryEmail && (
              <a href={`mailto:${primaryEmail}`} style={{ color: "rgba(232,232,232,0.75)", fontSize: "13px" }} className="hover:text-[#CC1818] transition-colors block mb-2">
                {primaryEmail}
              </a>
            )}
            {primaryPhone && (
              <a href={`tel:${primaryPhone.replace(/\s/g, "")}`} style={{ color: "rgba(232,232,232,0.75)", fontSize: "13px" }} className="hover:text-[#CC1818] transition-colors block mb-6">
                {primaryPhone}
              </a>
            )}
            <Link
              href="/inquiry"
              className="inline-block text-white px-6 py-3 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors duration-200"
              style={{ backgroundColor: "#CC1818" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#a51212")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#CC1818")}
            >
              Send Inquiry
            </Link>

            <ul className="mt-8 space-y-2">
              {workWithUsLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} style={{ color: "rgba(232,232,232,0.45)", fontSize: "12px" }} className="hover:text-[#CC1818] transition-colors block">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      <div style={{ borderTop: "1px solid rgba(232,232,232,0.1)" }}>
        <div className="container mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p style={{ color: "rgba(232,232,232,0.4)", fontSize: "11px", letterSpacing: "0.15em" }} className="uppercase">
            © {new Date().getFullYear()} {siteName}. All Rights Reserved.
          </p>
          <div className="flex gap-5">
            {policyLinks.map((l) => (
              <Link key={l.label} href={l.href} style={{ color: "rgba(232,232,232,0.4)", fontSize: "11px", letterSpacing: "0.1em" }} className="uppercase hover:text-[#CC1818] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
