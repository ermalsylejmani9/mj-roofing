"use client";
import { motion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";

export function About() {
  return (
    <section style={{ background: "#0d0d0d", padding: "7rem 1.5rem", borderTop: "1px solid #1e1e1e", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "5rem", alignItems: "center" }} className="about-grid">

          {/* Left: story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.5rem" }}>
              <div style={{ width: 24, height: 1, background: "#e0843d" }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e0843d" }}>
                About M&amp;J Services
              </span>
            </div>
            <h2 className="font-display" style={{
              fontSize: "clamp(2rem, 4vw, 3.25rem)",
              fontWeight: 700, letterSpacing: "-0.04em", color: "#f0ede8", lineHeight: 1.0,
              marginBottom: "2rem",
            }}>
              A local merchant<br />the trade relies on.
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: 520 }}>
              <p style={{ fontSize: "1.05rem", color: "#a0a0a0", lineHeight: 1.8 }}>
                For over a decade, M&amp;J Services has supplied Colchester&apos;s roofers, builders, and
                homeowners with the materials and know-how to get the job done right.
              </p>
              <p style={{ fontSize: "1rem", color: "#6b6b6b", lineHeight: 1.8 }}>
                We&apos;re not a faceless national chain. We&apos;re a local team who knows our products
                inside out — and who treats every customer, from the one-tile repair to the full
                re-roof, with the same straight-talking expertise. That&apos;s how we&apos;ve earned a
                4.9-star reputation and the loyalty of the Essex trade.
              </p>
            </div>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2.5rem" }}>
              <a href="tel:01206864056" style={{
                display: "flex", alignItems: "center", gap: 10,
                background: "#e0843d", color: "#090909", padding: "0.9rem 2rem",
                fontWeight: 800, fontSize: 15, transition: "background 0.2s, transform 0.15s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#f3a661"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#e0843d"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <Phone size={16} /> Call Our Team
              </a>
              <a href="#contact" style={{
                display: "flex", alignItems: "center", gap: 10,
                border: "1px solid #2a2a2a", color: "#f0ede8", padding: "0.9rem 1.75rem",
                fontWeight: 600, fontSize: 15, transition: "border-color 0.2s, color 0.2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#e0843d"; e.currentTarget.style.color = "#e0843d"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#f0ede8"; }}
              >
                <MapPin size={15} /> Visit Our Trade Counter
              </a>
            </div>
          </motion.div>

          {/* Right: values stack */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#1e1e1e" }}
          >
            {[
              { k: "Local", v: "Colchester born and based — part of the Essex trade community." },
              { k: "Knowledgeable", v: "Real product expertise, not a catalogue read off a screen." },
              { k: "Trusted", v: "4.9 stars and a customer base that keeps coming back." },
            ].map((item) => (
              <div key={item.k} style={{ background: "#090909", padding: "2rem 2.25rem" }}>
                <div className="font-display" style={{ fontSize: "1.4rem", fontWeight: 700, color: "#e0843d", letterSpacing: "-0.03em", marginBottom: 8 }}>{item.k}</div>
                <p style={{ fontSize: 14, color: "#6b6b6b", lineHeight: 1.7 }}>{item.v}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; } }
      `}</style>
    </section>
  );
}
