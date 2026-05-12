import { motion } from "framer-motion";
import { Link } from "wouter";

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
  {
    quote: "A rare firm that understands restraint as a form of power. Their events do not shout — they resonate, long after the last guest has left.",
    source: "Architectural Digest",
    context: "Where Interior Design Meets Event Architecture",
  },
];

const clientTestimonials = [
  {
    text: "From our first conversation to the final farewell dinner, Aurelia made us feel as though our wedding was the only event in the world. The week in Tuscany was beyond anything we imagined possible.",
    name: "Isabelle & Maximilian R.",
    event: "Private Villa Wedding · Tuscany, Italy",
    year: "2024",
  },
  {
    text: "We have produced global events for two decades. We have never worked with a team that operates at this level of precision. They took our brief and returned something we did not dare ask for.",
    name: "Chief Brand Officer, Global Fashion House",
    event: "Brand Milestone Gala · New York",
    year: "2024",
  },
  {
    text: "Three hundred guests across four days in Udaipur. Every ceremony a world of its own. Our families still speak of it as the most beautiful thing they have ever witnessed. We owe that entirely to Aurelia.",
    name: "Priya & Arjun M.",
    event: "Multi-Day Palace Wedding · Rajasthan, India",
    year: "2023",
  },
  {
    text: "We gave them nothing but a feeling — somewhere between a garden party and a dream. They gave us the most talked-about evening our city had seen in years. Still breathtaking to think about.",
    name: "Elena & Thomas W.",
    event: "Private Summer Celebration · Lake Como, Italy",
    year: "2024",
  },
  {
    text: "The team anticipated every detail before we had thought of it ourselves. Our guests kept asking who had done it — not a single person suspected how complex the operation behind it truly was. That invisibility is their greatest gift.",
    name: "Chairman, Private Family Office",
    event: "Annual Family Gathering · Côte d'Azur, France",
    year: "2023",
  },
  {
    text: "Aurelia does not just execute a vision — they protect it. Every vendor, every timeline, every last-minute change was handled with a calm that made everything feel inevitable. My only regret is that it ended.",
    name: "Camille & Julien D.",
    event: "Intimate Chateau Wedding · Burgundy, France",
    year: "2023",
  },
  {
    text: "We trusted them completely and they repaid that trust a hundredfold. The weekend in the Maldives remains the defining memory of our life together. There are no words adequate to express our gratitude.",
    name: "Sarah & Aiden K.",
    event: "Destination Wedding · Maldives",
    year: "2024",
  },
  {
    text: "Our board gala needed to feel like a cultural moment, not a corporate function. Aurelia transformed a hotel ballroom into something that stopped conversation the moment the doors opened. We will work with no one else.",
    name: "CEO, European Luxury Conglomerate",
    event: "Annual Leadership Gala · Vienna, Austria",
    year: "2023",
  },
];

export default function Testimonials() {
  return (
    <div style={{ backgroundColor: "#F3F3F3" }}>

      {/* ── HERO ── */}
      <section className="pt-40 pb-20 px-6 md:px-12 text-center" style={{ backgroundColor: "#fff" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "16px" }}>
            What They Say
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.8rem, 6vw, 5rem)",
            fontWeight: 400,
            color: "#1a1a1a",
            lineHeight: 1.1,
            marginBottom: "24px",
          }}>
            Words from Those<br />Who Were There
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)",
            color: "#555",
            lineHeight: 1.75,
            maxWidth: "560px",
            margin: "0 auto",
          }}>
            From editorial rooms to private estates — a record of moments
            that exceeded what we dared promise.
          </p>
        </motion.div>
      </section>

      {/* ── PRESS QUOTES ── */}
      <section className="py-20 px-6 md:px-12" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <p style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "12px" }}>
              As Seen In
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 400, color: "rgba(255,255,255,0.9)" }}>
              The Press
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {pressQuotes.map((q, i) => (
              <motion.div
                key={q.source}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="p-8"
                style={{ border: "1px solid rgba(255,255,255,0.08)", backgroundColor: "rgba(255,255,255,0.03)" }}
              >
                <p style={{
                  color: "rgba(255,255,255,0.15)",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "40px",
                  lineHeight: 1,
                  marginBottom: "12px",
                }}>"</p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
                  fontWeight: 300,
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.82)",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}>
                  {q.quote}
                </p>
                <p style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "4px" }}>
                  {q.source}
                </p>
                <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px", fontFamily: "'DM Sans', sans-serif" }}>
                  {q.context}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENT TESTIMONIALS ── */}
      <section className="py-24 px-6 md:px-12" style={{ backgroundColor: "#F3F3F3" }}>
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <p style={{ color: "#CC1818", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "12px" }}>
              From Our Clients
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 400, color: "#1a1a1a" }}>
              In Their Words
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {clientTestimonials.map((t, i) => (
              <motion.div
                key={t.name + i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
                className="p-8 flex flex-col"
                style={{ backgroundColor: "#fff", borderTop: "2px solid #CC1818" }}
              >
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
                  fontWeight: 300,
                  fontStyle: "italic",
                  color: "#333",
                  lineHeight: 1.8,
                  marginBottom: "24px",
                  flex: 1,
                }}>
                  "{t.text}"
                </p>
                <div style={{ borderTop: "1px solid #eee", paddingTop: "16px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 600, color: "#1a1a1a", letterSpacing: "0.04em", marginBottom: "4px" }}>
                      {t.name}
                    </p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#CC1818", letterSpacing: "0.18em", textTransform: "uppercase" }}>
                      {t.event}
                    </p>
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#aaa" }}>
                    {t.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 md:px-12 text-center" style={{ backgroundColor: "#003D68" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif", marginBottom: "16px" }}>
            Your Event Awaits
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "#fff", marginBottom: "32px" }}>
            Ready to Begin?
          </h2>
          <Link href="/inquiry">
            <button
              style={{
                backgroundColor: "#CC1818",
                color: "#fff",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                padding: "16px 40px",
                border: "none",
                cursor: "pointer",
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#a51212")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#CC1818")}
            >
              Send an Inquiry
            </button>
          </Link>
        </motion.div>
      </section>

    </div>
  );
}
