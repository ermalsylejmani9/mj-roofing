"use client";
import { motion } from "framer-motion";
import { Truck, Store, Clock, PackageCheck } from "lucide-react";

const options = [
  {
    icon: <Store size={22} />,
    tag: "Trade Counter",
    title: "Collect today",
    body: "Walk into our Grange Way counter and leave with your materials the same day. Our stock is here on site — not days away in a regional depot.",
    points: ["No waiting on deliveries", "Expert advice at the counter", "Trade pricing on the spot"],
  },
  {
    icon: <Truck size={22} />,
    tag: "Local Delivery",
    title: "Straight to site",
    body: "Bulk orders delivered across Colchester and the wider Essex area. Tell us where and when — we'll get your materials to the job.",
    points: ["Colchester & Essex coverage", "Scheduled to your timeline", "Full loads or top-ups"],
  },
];

const strip = [
  { icon: <Clock size={16} />, label: "Open until 4:30pm" },
  { icon: <PackageCheck size={16} />, label: "5,000+ lines in stock" },
  { icon: <Truck size={16} />, label: "Same-day collection" },
];

export function Delivery() {
  return (
    <section id="delivery" style={{ background: "#090909", padding: "7rem 1.5rem", borderTop: "1px solid #1e1e1e" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "3.5rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
            <div style={{ width: 24, height: 1, background: "#e0843d" }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e0843d" }}>
              Delivery &amp; Collection
            </span>
          </div>
          <h2 className="font-display" style={{
            fontSize: "clamp(2.25rem, 5vw, 4rem)",
            fontWeight: 700, letterSpacing: "-0.04em", color: "#f0ede8", lineHeight: 0.95,
          }}>
            Get your materials,<br />your way.
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "#1e1e1e" }} className="del-grid">
          {options.map((opt, i) => (
            <motion.div
              key={opt.tag}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{ background: "#0d0d0d", padding: "3rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}
            >
              <div style={{
                width: 56, height: 56, background: "#e0843d",
                display: "flex", alignItems: "center", justifyContent: "center", color: "#090909",
              }}>{opt.icon}</div>
              <div>
                <div style={{ fontSize: 11, color: "#e0843d", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 8 }}>{opt.tag}</div>
                <h3 className="font-display" style={{ fontSize: "1.75rem", fontWeight: 700, color: "#f0ede8", letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>{opt.title}</h3>
                <p style={{ fontSize: 14, color: "#6b6b6b", lineHeight: 1.75 }}>{opt.body}</p>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "auto" }}>
                {opt.points.map((p) => (
                  <li key={p} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#a0a0a0" }}>
                    <span style={{ width: 5, height: 5, background: "#e0843d", borderRadius: "50%", flexShrink: 0 }} />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Info strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            marginTop: "1px", background: "#0d0d0d", padding: "1.5rem 2rem",
            display: "flex", alignItems: "center", justifyContent: "center", gap: "3rem", flexWrap: "wrap",
          }}
        >
          {strip.map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 10, color: "#6b6b6b", fontSize: 13, fontWeight: 500 }}>
              <span style={{ color: "#e0843d" }}>{s.icon}</span>
              {s.label}
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 767px) { .del-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
