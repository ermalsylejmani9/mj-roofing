"use client";
import { motion } from "framer-motion";

const reasons = [
  { num: "01", title: "Trade Knowledge", body: "We're roofers talking to roofers. You get the right product, right spec, every time — no guesswork." },
  { num: "02", title: "Same-Day Collection", body: "Walk in and walk out with everything you need. Our stock is here, not in a warehouse two counties away." },
  { num: "03", title: "Honest Pricing", body: "No hidden charges, no upsell pressure. We price fairly and stand behind every quote we give." },
  { num: "04", title: "Historic Match", body: "Old tiles, unusual profiles, discontinued colours — we've helped more people match old roofs than anyone else in Essex." },
];

export function WhyUs() {
  return (
    <section id="why-us" style={{ background: "#0d0d0d", padding: "7rem 1.5rem", borderTop: "1px solid #1e1e1e" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1.2fr",
          gap: "5rem", alignItems: "start",
        }} className="why-grid">

          {/* Left sticky */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ position: "sticky", top: 120 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.5rem" }}>
              <div style={{ width: 24, height: 1, background: "#e0843d" }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e0843d" }}>
                Why Choose Us
              </span>
            </div>
            <h2 style={{
              fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
              fontWeight: 900, letterSpacing: "-0.04em",
              color: "#f0ede8", lineHeight: 0.95,
              marginBottom: "2.5rem",
            }}>
              Built on<br />trust and<br />trade.
            </h2>

            {/* Big rating block */}
            <div style={{
              background: "#e0843d", color: "#090909",
              padding: "2.5rem",
              display: "inline-block",
            }}>
              <div style={{ fontSize: "5rem", fontWeight: 900, letterSpacing: "-0.06em", lineHeight: 1 }}>4.9</div>
              <div style={{ fontSize: 20, letterSpacing: 3, marginTop: 4 }}>★★★★★</div>
              <div style={{
                fontSize: 11, fontWeight: 800, letterSpacing: "0.12em",
                textTransform: "uppercase", marginTop: 12,
                borderTop: "1px solid rgba(9,9,9,0.2)", paddingTop: 12,
              }}>
                100+ Google Reviews
              </div>
            </div>
          </motion.div>

          {/* Right reasons */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#1e1e1e" }}>
            {reasons.map((r, i) => (
              <motion.div
                key={r.num}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  background: "#0d0d0d",
                  padding: "2.5rem",
                  display: "grid",
                  gridTemplateColumns: "48px 1fr",
                  gap: "1.5rem",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = "#111111")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = "#0d0d0d")}
              >
                <span style={{
                  fontFamily: "'JetBrains Mono', 'Fira Mono', monospace",
                  fontSize: 11, fontWeight: 700, color: "#e0843d",
                  letterSpacing: "0.05em", paddingTop: 3,
                }}>{r.num}</span>
                <div>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#f0ede8", letterSpacing: "-0.03em", marginBottom: "0.6rem" }}>{r.title}</h3>
                  <p style={{ fontSize: 14, color: "#6b6b6b", lineHeight: 1.75 }}>{r.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .why-grid { grid-template-columns: 1fr !important; }
          .why-grid > div:first-child { position: relative !important; top: unset !important; }
        }
      `}</style>
    </section>
  );
}
