"use client";
import { motion } from "framer-motion";
import { Search, Layers, CheckCircle2 } from "lucide-react";

const steps = [
  { icon: <Search size={20} />, num: "01", title: "Bring us a sample", body: "Drop in with a single tile, a photo, or even just the address. The more we have, the faster the match." },
  { icon: <Layers size={20} />, num: "02", title: "We search the range", body: "Decades of product knowledge and a vast supplier network — including discontinued and reclaimed profiles." },
  { icon: <CheckCircle2 size={20} />, num: "03", title: "Perfect match, sorted", body: "We confirm the exact tile, colour, and quantity — so your repair blends in like it was never touched." },
];

// Representative tile swatches for the visual match animation
const swatches = ["#8a4b32", "#6b3d28", "#a55a3d", "#7a4530", "#9c5238", "#5e3522"];

export function TileMatching() {
  return (
    <section id="tile-matching" style={{ background: "#0d0d0d", padding: "7rem 1.5rem", borderTop: "1px solid #1e1e1e", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center",
        }} className="tile-grid">

          {/* Left: copy + steps */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.5rem" }}>
                <div style={{ width: 24, height: 1, background: "#e0843d" }} />
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e0843d" }}>
                  Signature Service
                </span>
              </div>
              <h2 className="font-display" style={{
                fontSize: "clamp(2.25rem, 4.5vw, 3.75rem)",
                fontWeight: 700, letterSpacing: "-0.04em", color: "#f0ede8", lineHeight: 0.98,
                marginBottom: "1.5rem",
              }}>
                The tile matching<br />specialists.
              </h2>
              <p style={{ fontSize: "1.05rem", color: "#6b6b6b", lineHeight: 1.75, maxWidth: 460, marginBottom: "3rem" }}>
                Matching an old or discontinued roof tile is where most merchants give up.
                It&apos;s where we built our reputation. Bring us the problem — we&apos;ll find the tile.
              </p>
            </motion.div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  style={{
                    display: "grid", gridTemplateColumns: "auto 1fr", gap: "1.5rem",
                    padding: "1.75rem 0",
                    borderTop: i === 0 ? "1px solid #1e1e1e" : "none",
                    borderBottom: "1px solid #1e1e1e",
                  }}
                >
                  <div style={{
                    width: 48, height: 48, flexShrink: 0,
                    border: "1px solid #2a2a2a",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#e0843d",
                  }}>{step.icon}</div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                      <span style={{ fontFamily: "var(--font-display)", fontSize: 11, fontWeight: 700, color: "#e0843d" }}>{step.num}</span>
                      <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#f0ede8", letterSpacing: "-0.02em" }}>{step.title}</h3>
                    </div>
                    <p style={{ fontSize: 14, color: "#6b6b6b", lineHeight: 1.7 }}>{step.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: visual match animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "relative",
              background: "#090909",
              border: "1px solid #1e1e1e",
              padding: "3rem",
              aspectRatio: "1 / 1",
              display: "flex", flexDirection: "column", justifyContent: "center",
            }}
          >
            {/* Grid of tile swatches */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2.5rem",
            }}>
              {swatches.map((color, i) => {
                const isMatch = i === 4;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                    style={{
                      aspectRatio: "1 / 1",
                      background: color,
                      position: "relative",
                      outline: isMatch ? "2px solid #e0843d" : "1px solid #1e1e1e",
                      outlineOffset: isMatch ? 3 : 0,
                      // Subtle tile texture
                      backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%, rgba(0,0,0,0.15) 100%)",
                    }}
                  >
                    {isMatch && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 1.1, type: "spring" }}
                        style={{
                          position: "absolute", top: -10, right: -10,
                          width: 26, height: 26, background: "#e0843d", borderRadius: "50%",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}
                      >
                        <CheckCircle2 size={16} style={{ color: "#090909" }} />
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Match status bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 1.2 }}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                background: "#0d0d0d", border: "1px solid #2a2a2a",
                padding: "1rem 1.25rem",
              }}
            >
              <div>
                <div style={{ fontSize: 10, color: "#6b6b6b", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Match Found</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#f0ede8" }}>Marley Acme Single Camber</div>
              </div>
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: 13, fontWeight: 700, color: "#090909",
                background: "#e0843d", padding: "0.4rem 0.8rem",
              }}>98% MATCH</div>
            </motion.div>

            {/* Corner label */}
            <div style={{
              position: "absolute", top: "1rem", left: "1rem",
              fontSize: 10, color: "#3a3a3a", textTransform: "uppercase", letterSpacing: "0.12em",
              fontFamily: "var(--font-display)",
            }}>// Sample Analysis</div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .tile-grid { grid-template-columns: 1fr !important; gap: 3rem !important; } }
      `}</style>
    </section>
  );
}
