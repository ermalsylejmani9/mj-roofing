"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const products = [
  { num: "01", name: "Roof Tiles & Slates", desc: "Clay, concrete, and natural slate in all profiles. Historic match specialists." },
  { num: "02", name: "Guttering & Rainwater", desc: "UPVC, cast iron, and aluminium systems. Full fittings included." },
  { num: "03", name: "Fascias & Soffits", desc: "Full-foil and woodgrain boards in every colour. Trade lengths available." },
  { num: "04", name: "Lead & Flashing", desc: "Code 3, 4, and 5 lead sheet. All widths cut to length on site." },
  { num: "05", name: "Timber & Battens", desc: "Treated and untreated roofing battens. Structural timber cut to order." },
  { num: "06", name: "Fixings & Sundries", desc: "Nails, clips, adhesives, and mortar. Everything to finish the job." },
];

export function Products() {
  return (
    <section id="products" style={{ background: "#090909", padding: "7rem 1.5rem", borderTop: "1px solid #1e1e1e" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            marginBottom: "4rem", flexWrap: "wrap", gap: "1.5rem",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
              <div style={{ width: 24, height: 1, background: "#e0843d" }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e0843d" }}>
                What We Stock
              </span>
            </div>
            <h2 style={{
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              fontWeight: 900, letterSpacing: "-0.04em", color: "#f0ede8", lineHeight: 0.95,
            }}>
              Everything your<br />roof needs.
            </h2>
          </div>
          <p style={{ maxWidth: 340, color: "#6b6b6b", fontSize: 14, lineHeight: 1.8 }}>
            Full stock held locally in Colchester. Trade account pricing available.
            Call us for quantities or bespoke requirements.
          </p>
        </motion.div>

        {/* Product grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1px",
          background: "#1e1e1e",
        }} className="prod-grid">
          {products.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              style={{
                background: "#090909",
                padding: "2.5rem 2rem",
                position: "relative",
                cursor: "default",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = "#0f0f0f")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = "#090909")}
            >
              <div style={{
                display: "flex", alignItems: "flex-start", justifyContent: "space-between",
                marginBottom: "1.5rem",
              }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', 'Fira Mono', monospace",
                  fontSize: 11, fontWeight: 700, color: "#e0843d",
                  letterSpacing: "0.05em",
                }}>{p.num}</span>
                <ArrowUpRight size={14} style={{ color: "#2a2a2a" }} />
              </div>
              <h3 style={{
                fontSize: "1.15rem", fontWeight: 800,
                color: "#f0ede8", letterSpacing: "-0.03em",
                marginBottom: "0.75rem", lineHeight: 1.2,
              }}>{p.name}</h3>
              <p style={{ fontSize: 13, color: "#6b6b6b", lineHeight: 1.7 }}>{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            marginTop: "1px",
            background: "#111111",
            padding: "2rem",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: "1rem",
          }}
        >
          <p style={{ color: "#6b6b6b", fontSize: 14 }}>
            Don&apos;t see what you need? <span style={{ color: "#f0ede8" }}>We can source it.</span>
          </p>
          <a href="tel:01206864056" style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "#e0843d", color: "#090909",
            padding: "0.75rem 1.75rem",
            fontWeight: 800, fontSize: 14,
            transition: "background 0.2s",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f3a661")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#e0843d")}
          >
            Call 01206 864056
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) { .prod-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .prod-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
