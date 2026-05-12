import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { portfolioProjects } from "@/lib/data";
import { scenes } from "@/lib/realPhotos";
import SocialFeed from "@/components/social-feed";
import ogImage from "@assets/ogImage.jpg";

const pressQuotes = [
  {
    quote: "Aurelia & Co. does not merely plan events — they orchestrate entire worlds. The precision, the restraint, the absolute command of atmosphere sets them apart from every other firm operating at this level.",
    source: "Vogue",
    context: "The New Guard of Global Event Design",
  },
  {
    quote: "In a landscape crowded with spectacle, Aurelia & Co. chooses meaning. Their events are quieter than you expect and more devastating than you can prepare for.",
    source: "Town & Country",
    context: "Event Planner of the Year Feature",
  },
  {
    quote: "To watch an Aurelia event unfold is to understand what true luxury actually means: nothing visible, nothing effortful, everything perfect.",
    source: "Robb Report",
    context: "The Atelier Approach to Private Celebrations",
  },
  {
    quote: "Their command of a room — the lighting, the pacing, the invisible choreography — rivals anything produced by the world's great theatrical houses.",
    source: "Harper's Bazaar",
    context: "How a New Generation Is Rewriting the Gala",
  },
  {
    quote: "No planner in our experience has so consistently made the extraordinary feel inevitable. Aurelia & Co. is the firm we recommend without reservation.",
    source: "Condé Nast Traveler",
    context: "World's Best Destination Wedding Planners",
  },
];

const clientTestimonials = [
  {
    text: "From our first conversation to the final farewell dinner, Aurelia made us feel as though our wedding was the only event in the world. The week in Tuscany was beyond anything we imagined possible.",
    name: "Isabelle & Maximilian R.",
    event: "Private Villa Wedding · Tuscany, Italy",
  },
  {
    text: "We have produced global events for two decades. We have never worked with a team that operates at this level of precision. They took our brief and returned something we did not dare ask for.",
    name: "Chief Brand Officer, Global Fashion House",
    event: "Brand Milestone Gala · New York",
  },
  {
    text: "Three hundred guests across four days in Udaipur. Every ceremony a world of its own. Our families still speak of it as the most beautiful thing they have ever witnessed. We owe that entirely to Aurelia.",
    name: "Priya & Arjun M.",
    event: "Multi-Day Palace Wedding · Rajasthan, India",
  },
];

export default function Home() {
  const [activeQuote, setActiveQuote] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % pressQuotes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full" style={{ backgroundColor: "#F3F3F3" }}>

      {/* ── HERO ── */}
      <section className="relative w-full overflow-hidden" style={{ height: "100vh", minHeight: "600px" }}>
        <div className="absolute inset-0 z-0">
          <img
            src={ogImage}
            alt="Luxury event by Aurelia & Co."
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.18) 50%, rgba(0,0,0,0.55) 100%)" }} />
        </div>

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/70 uppercase mb-6"
            style={{ fontSize: "11px", letterSpacing: "0.4em", fontFamily: "'DM Sans', sans-serif" }}
          >
            New York &nbsp;·&nbsp; Los Angeles &nbsp;·&nbsp; Miami &nbsp;·&nbsp; Florence
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="text-white"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(3rem, 9vw, 7.5rem)",
              fontWeight: 300,
              lineHeight: 1.02,
              letterSpacing: "-0.01em",
              marginBottom: "2.5rem",
            }}
          >
            Creating Bespoke<br />Experiences Worldwide
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-col items-center gap-5"
          >
            <Link
              href="/inquiry"
              className="inline-block text-white text-[11px] uppercase px-10 py-4 font-medium transition-colors duration-200"
              style={{ backgroundColor: "#CC1818", letterSpacing: "0.25em", fontFamily: "'DM Sans', sans-serif" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#a51212")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#CC1818")}
            >
              Send an Inquiry
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px bg-white/40 animate-pulse" style={{ height: "40px" }} />
        </motion.div>
      </section>

      {/* ── INTRO STRIP ── */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: "#ffffff" }}>
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="uppercase mb-4"
            style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em", fontFamily: "'DM Sans', sans-serif" }}
          >
            Global Event Design &amp; Production
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.9rem, 4vw, 3.2rem)",
              fontWeight: 400,
              color: "#1a1a1a",
              lineHeight: 1.2,
              marginBottom: "1.5rem",
            }}
          >
            Design, Planning and Production Services
            <br />
            <span style={{ fontStyle: "italic", fontWeight: 300 }}>Los Angeles · New York · Miami · Florence, Italy</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ color: "#555", fontSize: "15px", lineHeight: "1.9", maxWidth: "680px", margin: "0 auto 2.5rem" }}
          >
            A global leader in event design and planning, delivering high-quality experiences for discerning clients. With over 30 years of expertise, we craft emotionally resonant moments that endure as lasting impressions — whether for intimate weddings, private celebrations, or expansive corporate events.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Link
              href="/inquiry"
              style={{ color: "#CC1818", fontSize: "12px", letterSpacing: "0.2em", fontFamily: "'DM Sans', sans-serif", textDecoration: "none", borderBottom: "1px solid #CC1818", paddingBottom: "2px" }}
              className="uppercase hover:opacity-70 transition-opacity"
            >
              Submit Your Inquiry Here
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── PRESS & AWARDS ── */}
      <section className="py-16 px-6 md:px-12" style={{ backgroundColor: "#fff", borderTop: "1px solid #e8e8e8" }}>
        <div className="container mx-auto">

          {/* As Seen In */}
          <p className="text-center uppercase mb-10" style={{ color: "#999", fontSize: "9px", letterSpacing: "0.4em", fontFamily: "'DM Sans', sans-serif" }}>
            As Seen In
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14 mb-16">
            {[
              { name: "Vogue", style: { fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: 400, letterSpacing: "0.14em", color: "#1a1a1a" } },
              { name: "Architectural Digest", style: { fontFamily: "'DM Sans', sans-serif", fontSize: "10px", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase" as const, color: "#1a1a1a" } },
              { name: "Town & Country", style: { fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: 400, fontStyle: "italic", letterSpacing: "0.06em", color: "#1a1a1a" } },
              { name: "Harper's Bazaar", style: { fontFamily: "'DM Sans', sans-serif", fontSize: "9px", fontWeight: 800, letterSpacing: "0.28em", textTransform: "uppercase" as const, color: "#1a1a1a" } },
              { name: "Condé Nast Traveler", style: { fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 500, letterSpacing: "0.08em", color: "#1a1a1a" } },
              { name: "Robb Report", style: { fontFamily: "'DM Sans', sans-serif", fontSize: "9px", fontWeight: 700, letterSpacing: "0.24em", textTransform: "uppercase" as const, color: "#1a1a1a" } },
            ].map((pub) => (
              <span key={pub.name} style={{ ...pub.style, opacity: 0.75, transition: "opacity 0.2s" }}
                onMouseEnter={e => ((e.currentTarget as HTMLSpanElement).style.opacity = "1")}
                onMouseLeave={e => ((e.currentTarget as HTMLSpanElement).style.opacity = "0.75")}
              >
                {pub.name}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="w-12 h-px mx-auto mb-16" style={{ backgroundColor: "#e8e8e8" }} />

          {/* Awards row */}
          <p className="text-center uppercase mb-10" style={{ color: "#999", fontSize: "9px", letterSpacing: "0.4em", fontFamily: "'DM Sans', sans-serif" }}>
            Recognition & Awards
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { award: "Best Luxury Wedding Planner", year: "2024", source: "Vogue" },
              { award: "Event Planner of the Year", year: "2023", source: "Town & Country" },
              { award: "Top 50 Most Influential in Luxury Hospitality", year: "2023", source: "Harper's Bazaar" },
              { award: "World's Best Destination Wedding Planners", year: "2024", source: "Condé Nast Traveler" },
            ].map((item, i) => (
              <motion.div
                key={item.award}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="text-center p-7"
                style={{ border: "1px solid #e8e8e8", backgroundColor: "#FAFAFA" }}
              >
                <p style={{ color: "#CC1818", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "12px" }}>
                  {item.source} · {item.year}
                </p>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "17px", fontWeight: 400, color: "#1a1a1a", lineHeight: 1.35 }}>
                  {item.award}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROTATING PRESS QUOTE ── */}
      <section className="py-20 px-6 md:px-12" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div style={{ height: "180px", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeQuote}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
                style={{ position: "absolute", width: "100%" }}
              >
                <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "48px", lineHeight: 1, marginBottom: "8px", fontFamily: "'Cormorant Garamond', serif" }}>"</p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1.1rem, 2.2vw, 1.45rem)",
                  fontWeight: 300,
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.88)",
                  lineHeight: 1.65,
                  marginBottom: "28px",
                }}>
                  {pressQuotes[activeQuote].quote}
                </p>
                <p style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "4px" }}>
                  {pressQuotes[activeQuote].source}
                </p>
                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "11px", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.08em" }}>
                  {pressQuotes[activeQuote].context}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {pressQuotes.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveQuote(i)}
                aria-label={`Quote ${i + 1}`}
                style={{
                  width: i === activeQuote ? "24px" : "6px",
                  height: "6px",
                  borderRadius: "3px",
                  backgroundColor: i === activeQuote ? "#CC1818" : "rgba(255,255,255,0.2)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENT TESTIMONIALS TEASER ── */}
      <section className="py-24 px-6 md:px-12" style={{ backgroundColor: "#F3F3F3" }}>
        <div className="container mx-auto max-w-3xl text-center">
          <p className="uppercase mb-3" style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em", fontFamily: "'DM Sans', sans-serif" }}>From Our Clients</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "#1a1a1a", marginBottom: "48px" }}>
            In Their Words
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-10 mb-10"
            style={{ backgroundColor: "#fff", borderTop: "2px solid #CC1818" }}
          >
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.15rem, 2vw, 1.35rem)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "#333",
              lineHeight: 1.8,
              marginBottom: "28px",
            }}>
              "{clientTestimonials[0].text}"
            </p>
            <div style={{ borderTop: "1px solid #e8e8e8", paddingTop: "16px" }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.05em", marginBottom: "4px" }}>
                {clientTestimonials[0].name}
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#CC1818", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                {clientTestimonials[0].event}
              </p>
            </div>
          </motion.div>
          <Link
            href="/testimonials"
            style={{
              display: "inline-block",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "10px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#1a1a1a",
              borderBottom: "1px solid #CC1818",
              paddingBottom: "2px",
              textDecoration: "none",
            }}
          >
            Read All Testimonials
          </Link>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-20 px-6 md:px-12" style={{ backgroundColor: "#F3F3F3" }}>
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase mb-3" style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em" }}>What We Do</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "#1a1a1a" }}>
              Our Services
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Weddings", desc: "Unforgettable celebrations tailored to each couple's unique vision, executed flawlessly worldwide.", img: scenes.weddingsService, href: "/weddings" },
              { title: "Corporate Events", desc: "From product launches to galas, we deliver world-class corporate experiences with precision.", img: scenes.corporateService, href: "/corporate" },
              { title: "Milestone Events", desc: "Birthdays, anniversaries, and life's greatest moments — crafted with intimate personal attention.", img: scenes.privateService, href: "/private-events" }
            ].map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <Link href={service.href}>
                  <div className="overflow-hidden mb-5" style={{ aspectRatio: "4/3" }}>
                    <img
                      src={service.img}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 500, color: "#1a1a1a", marginBottom: "0.5rem" }}>
                    {service.title}
                  </h3>
                  <p style={{ color: "#666", fontSize: "13px", lineHeight: "1.7", marginBottom: "0.75rem" }}>{service.desc}</p>
                  <span style={{ color: "#CC1818", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" }} className="group-hover:opacity-70 transition-opacity">
                    Learn More →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 40 YEARS BANNER ── */}
      <section className="py-24 px-6" style={{ backgroundColor: "#003D68" }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="uppercase mb-4"
            style={{ color: "rgba(255,255,255,0.55)", fontSize: "10px", letterSpacing: "0.35em", fontFamily: "'DM Sans', sans-serif" }}
          >
            Est. 1985
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
              fontWeight: 300,
              color: "#fff",
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            40 Years of Extraordinary
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            style={{ color: "rgba(255,255,255,0.65)", fontSize: "15px", lineHeight: "1.85", maxWidth: "600px", margin: "0 auto 2.5rem" }}
          >
            Four decades of crafting emotionally resonant moments for the world's most discerning clients. Every event is a masterpiece of design, precision, and unforgettable human connection.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.35 }}
          >
            <Link
              href="/about"
              className="inline-block text-white uppercase px-10 py-4 text-[11px] font-medium transition-colors duration-200"
              style={{ border: "1px solid rgba(255,255,255,0.4)", letterSpacing: "0.25em" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "#fff")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)")}
            >
              Our Legacy
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── SIGNATURE WORK ── */}
      <section className="py-24 px-6 md:px-12" style={{ backgroundColor: "#fff" }}>
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-14">
            <div>
              <p className="uppercase mb-3" style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em" }}>Portfolio</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "#1a1a1a" }}>
                Signature Work
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="hidden md:inline-block uppercase text-[11px] transition-colors"
              style={{ color: "#CC1818", letterSpacing: "0.2em", borderBottom: "1px solid #CC1818", paddingBottom: "2px" }}
            >
              View Full Portfolio
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            {portfolioProjects.slice(0, 2).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group ${i === 1 ? "md:mt-20" : ""}`}
              >
                <Link href={`/portfolio/${project.slug}`}>
                  <div className="overflow-hidden mb-5" style={{ aspectRatio: "4/3" }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 500, color: "#1a1a1a", marginBottom: "0.3rem" }}>
                        {project.title}
                      </h3>
                      <p style={{ color: "#888", fontSize: "13px" }}>{project.destination}</p>
                    </div>
                    <span style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" }}>
                      {project.category}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CCL EUROPE ── */}
      <section className="py-20 px-6 md:px-12" style={{ backgroundColor: "#F3F3F3" }}>
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="uppercase mb-4" style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em" }}>New</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "#1a1a1a", marginBottom: "1.5rem" }}>
                Introducing CCL Europe
              </h2>
              <p style={{ color: "#555", fontSize: "14px", lineHeight: "1.85", marginBottom: "2rem" }}>
                Aurelia & Co. has expanded its operations to Europe, establishing a new office in Florence, Italy. This enables us to provide world-class event design and production services directly to the heart of the continent — with an expert in-house Italian team, trusted local relationships, and unmatched venue expertise.
              </p>
              <Link
                href="/europe"
                className="inline-block text-white uppercase px-8 py-3 text-[11px] font-medium transition-colors duration-200"
                style={{ backgroundColor: "#CC1818", letterSpacing: "0.22em" }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#a51212")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#CC1818")}
              >
                Explore Europe
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="overflow-hidden"
              style={{ aspectRatio: "4/3" }}
            >
              <img
                src={scenes.heroHome}
                alt="Florence, Italy event"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL / PRESS ── */}
      <div style={{ backgroundColor: "#fff" }}>
        <SocialFeed />
      </div>
    </div>
  );
}
