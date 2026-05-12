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
    name: "Destinations",
    href: "/destinations",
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
    name: "More",
    href: "#",
    dropdown: [
      { name: "About", href: "/about" },
      { name: "Portfolio", href: "/portfolio" },
      { name: "Journal", href: "/journal" },
      { name: "Press", href: "/press" },
      { name: "Testimonials", href: "/testimonials" },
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

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const effectiveLogo = logoUrl || logoAsset;

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-400 ${
          scrolled
            ? "bg-white/95 backdrop-blur-sm shadow-sm py-2"
            : "bg-white/90 py-3"
        }`}
        style={{ borderBottom: "1px solid #e8e8e8" }}
      >
        <div className="container mx-auto px-6 md:px-10">
          {/* Top row: logo centred */}
          <div className="flex items-center justify-between">
            <Link href="/" aria-label={`${siteName} Home`} className="flex-1">
              <img
                src={effectiveLogo}
                alt={siteName}
                className="h-8 md:h-10 object-contain object-left"
                style={{ filter: "brightness(0)" }}
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center">
              {navLinks.map((link, idx) => (
                <div key={link.name} className="relative group flex items-center">
                  {idx > 0 && (
                    <span className="text-gray-300 mx-3 select-none text-xs">|</span>
                  )}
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

            <button
              className="lg:hidden text-[#333] p-2 -mr-2"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
            className="fixed inset-0 z-50 bg-white flex flex-col"
          >
            <div className="p-5 flex justify-between items-center border-b border-[#e8e8e8]">
              <img
                src={effectiveLogo}
                alt={siteName}
                className="h-8 object-contain"
                style={{ filter: "brightness(0)" }}
              />
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" className="p-2 -mr-2">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href !== "#" ? link.href : ""}
                    className="font-serif text-2xl text-[#333] hover:text-[#CC1818] transition-colors block"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="mt-3 pl-4 flex flex-col gap-2 border-l-2 border-[#CC1818]/20">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="text-xs uppercase tracking-wider text-[#777] hover:text-[#CC1818] block py-1"
                        >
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
