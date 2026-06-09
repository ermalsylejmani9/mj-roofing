"use client";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const reviews = [
  { name: "Anthony S.", text: "Great place for all your roofing materials including guttering and fascias. Very customer friendly staff. Highly recommended." },
  { name: "Paul G.", text: "Top quality service. Very knowledgeable — the experience of working with the products really helps. You know you're getting the right advice." },
  { name: "Monkwee D.", text: "Always a good deal and first class service. Never disappointed. My go-to for all roofing supplies." },
  { name: "Verified Customer", text: "Really helpful staff sorted out a match on my old roof tiles. Saved me a lot of hassle. Will definitely be back." },
  { name: "Trade Customer", text: "Been coming here for years. The prices are fair and the stock is always there. Wouldn't go anywhere else in Essex." },
  { name: "Local Roofer", text: "Knowledgeable team who actually understand roofing. They know what they're talking about, which saves me time on every job." },
];

export function Reviews() {
  return (
    <section id="reviews" style={{ background: "#090909", padding: "7rem 1.5rem", borderTop: "1px solid #1e1e1e" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "4rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
            <div style={{ width: 24, height: 1, background: "#e0843d" }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e0843d" }}>
              What People Say
            </span>
          </div>
          <div style={{
            display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            flexWrap: "wrap", gap: "1.5rem",
          }}>
            <h2 style={{
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              fontWeight: 900, letterSpacing: "-0.04em",
              color: "#f0ede8", lineHeight: 0.95,
            }}>
              The numbers<br />speak for<br />themselves.
            </h2>

            {/* Score card */}
            <div style={{
              display: "flex", gap: "1px", background: "#1e1e1e",
            }}>
              <div style={{ background: "#090909", padding: "2rem 2.5rem", textAlign: "center" }}>
                <div style={{ fontSize: "3.5rem", fontWeight: 900, letterSpacing: "-0.06em", color: "#e0843d", lineHeight: 1 }}>4.9</div>
                <div style={{ color: "#e0843d", fontSize: 16, letterSpacing: 3, marginTop: 6 }}>★★★★★</div>
                <div style={{ fontSize: 11, color: "#6b6b6b", marginTop: 8, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Average Rating</div>
              </div>
              <div style={{ background: "#090909", padding: "2rem 2.5rem", textAlign: "center" }}>
                <div style={{ fontSize: "3.5rem", fontWeight: 900, letterSpacing: "-0.06em", color: "#f0ede8", lineHeight: 1 }}>100<span style={{ fontSize: "2rem", color: "#e0843d" }}>+</span></div>
                <div style={{ fontSize: 11, color: "#6b6b6b", marginTop: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", paddingTop: "1.6rem" }}>Google Reviews</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Review grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1px",
          background: "#1e1e1e",
        }} className="rev-grid">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              style={{
                background: "#090909",
                padding: "2rem",
                display: "flex", flexDirection: "column", gap: "1.25rem",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = "#0f0f0f")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = "#090909")}
            >
              <Quote size={18} style={{ color: "#e0843d", opacity: 0.6 }} />
              <p style={{ color: "#a0a0a0", fontSize: 14, lineHeight: 1.8, flex: 1 }}>
                &ldquo;{r.text}&rdquo;
              </p>
              <div style={{
                display: "flex", alignItems: "center", gap: 12,
                borderTop: "1px solid #1e1e1e", paddingTop: "1.25rem",
              }}>
                <div style={{
                  width: 32, height: 32, background: "#1c1c1c",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, color: "#e0843d",
                }}>{r.name[0]}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: "#f0ede8" }}>{r.name}</div>
                  <div style={{ color: "#e0843d", fontSize: 11, letterSpacing: 1 }}>★★★★★</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ textAlign: "center", marginTop: "3rem" }}
        >
          <a href="https://g.page/r/review" target="_blank" rel="noopener noreferrer" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            border: "1px solid #2a2a2a", color: "#6b6b6b",
            padding: "0.8rem 2rem",
            fontWeight: 600, fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase",
            transition: "border-color 0.2s, color 0.2s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#e0843d"; e.currentTarget.style.color = "#e0843d"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#6b6b6b"; }}
          >
            Leave a Review on Google →
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) { .rev-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .rev-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
