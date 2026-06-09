"use client";
import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";

type Stat = {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
  sub: string;
};

const stats: Stat[] = [
  { target: 4.9, decimals: 1, suffix: "★", label: "Google Rating", sub: "Across 100+ verified reviews" },
  { target: 100, suffix: "+", label: "Happy Customers", sub: "Contractors & homeowners alike" },
  { target: 10, suffix: "+", label: "Years Trading", sub: "Serving Colchester & Essex" },
  { target: 5000, prefix: "", suffix: "+", label: "Products Stocked", sub: "Ready for same-day collection" },
];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const { ref, display } = useCountUp(stat.target, { decimals: stat.decimals ?? 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: "#0d0d0d",
        padding: "3rem 2.5rem",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginBottom: "0.75rem" }}>
        {stat.prefix && <span style={{ fontSize: "2rem", fontWeight: 700, color: "#e0843d" }}>{stat.prefix}</span>}
        <span
          ref={ref}
          className="font-display"
          style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)", fontWeight: 700, letterSpacing: "-0.05em", color: "#f0ede8", lineHeight: 1 }}
        >
          {display}
        </span>
        <span style={{ fontSize: "1.75rem", fontWeight: 700, color: "#e0843d" }}>{stat.suffix}</span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, color: "#f0ede8", letterSpacing: "-0.01em", marginBottom: 4 }}>{stat.label}</div>
      <div style={{ fontSize: 12, color: "#6b6b6b", lineHeight: 1.6 }}>{stat.sub}</div>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section style={{ background: "#090909", padding: "7rem 1.5rem", borderTop: "1px solid #1e1e1e" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            marginBottom: "3.5rem", flexWrap: "wrap", gap: "1.5rem",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
              <div style={{ width: 24, height: 1, background: "#e0843d" }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e0843d" }}>
                Trust &amp; Reputation
              </span>
            </div>
            <h2 className="font-display" style={{
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              fontWeight: 700, letterSpacing: "-0.04em", color: "#f0ede8", lineHeight: 0.95,
            }}>
              A reputation built<br />the hard way.
            </h2>
          </div>
          <p style={{ maxWidth: 320, color: "#6b6b6b", fontSize: 14, lineHeight: 1.8 }}>
            We&apos;ve earned the trust of Essex&apos;s building trade one job at a time —
            with the right stock, fair prices, and advice you can rely on.
          </p>
        </motion.div>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "#1e1e1e",
        }} className="stats-grid">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .stats-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
