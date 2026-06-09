"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Phone, MapPin, ArrowDown } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} style={{
      minHeight: "100vh", background: "#090909",
      position: "relative", overflow: "hidden",
      display: "flex", flexDirection: "column",
    }}>
      {/* Grid overlay */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        opacity: 0.35,
      }} />

      {/* Glow blob */}
      <div style={{
        position: "absolute", top: "10%", right: "5%",
        width: 600, height: 600,
        background: "radial-gradient(circle, rgba(224,132,61,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Top marquee bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        height: 3, background: "#e0843d",
        zIndex: 10,
      }} />

      <motion.div
        style={{ y, opacity, flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "8rem 1.5rem 4rem", width: "100%" }}>

          {/* Label row */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "2rem" }}
          >
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              border: "1px solid #2a2a2a", padding: "0.35rem 0.9rem",
            }}>
              <span style={{ width: 6, height: 6, background: "#e0843d", borderRadius: "50%", display: "block" }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#e0843d" }}>
                Colchester&apos;s Roofing Specialist
              </span>
            </div>
            <span style={{ fontSize: 11, color: "#3a3a3a", letterSpacing: "0.1em" }}>EST. 2010+</span>
          </motion.div>

          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 style={{
              fontSize: "clamp(4rem, 11vw, 9.5rem)",
              fontWeight: 900,
              lineHeight: 0.88,
              letterSpacing: "-0.05em",
              color: "#f0ede8",
              marginBottom: "0.1em",
            }}>
              <span style={{ display: "block" }}>M&amp;J</span>
              <span style={{ display: "block", color: "#e0843d", WebkitTextStroke: "0px" }}>ROOFING</span>
              <span style={{ display: "block" }}>SUPPLIES<span style={{ color: "#2a2a2a" }}>.</span></span>
            </h1>
          </motion.div>

          {/* Sub + stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "3rem",
              alignItems: "end",
              marginTop: "3rem",
            }}
            className="hero-sub-grid"
          >
            <div>
              <p style={{ fontSize: "1.05rem", color: "#6b6b6b", lineHeight: 1.75, maxWidth: 460, marginBottom: "2.5rem" }}>
                Everything your roof needs — tiles, guttering, fascias, lead work, and more.
                Trade prices. Expert knowledge. Ready for collection today.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <a href="tel:01206864056" style={{
                  display: "flex", alignItems: "center", gap: 10,
                  background: "#e0843d", color: "#090909",
                  padding: "0.9rem 2rem",
                  fontWeight: 800, fontSize: 15,
                  transition: "background 0.2s, transform 0.15s",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#f3a661"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#e0843d"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <Phone size={16} /> Call Now
                </a>
                <a href="#products" style={{
                  display: "flex", alignItems: "center", gap: 10,
                  border: "1px solid #2a2a2a", color: "#f0ede8",
                  padding: "0.9rem 1.75rem",
                  fontWeight: 600, fontSize: 15,
                  transition: "border-color 0.2s, color 0.2s",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#e0843d"; e.currentTarget.style.color = "#e0843d"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#f0ede8"; }}
                >
                  View Products
                </a>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#1e1e1e" }} className="hero-stats">
              {[
                { value: "4.9", unit: "★", label: "Google Rating" },
                { value: "100", unit: "+", label: "Happy Customers" },
                { value: "10+", unit: "", label: "Years Trading" },
              ].map((s) => (
                <div key={s.label} style={{
                  background: "#111111",
                  padding: "1.5rem 2rem",
                  minWidth: 200,
                }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
                    <span style={{ fontSize: "2.5rem", fontWeight: 900, letterSpacing: "-0.05em", color: "#f0ede8", lineHeight: 1 }}>{s.value}</span>
                    <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "#e0843d" }}>{s.unit}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#6b6b6b", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 6 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom info bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        style={{
          borderTop: "1px solid #1e1e1e",
          padding: "1.25rem 1.5rem",
        }}
      >
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: "1rem",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "2.5rem", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#6b6b6b", fontSize: 13 }}>
              <MapPin size={13} style={{ color: "#e0843d" }} />
              7 Grange Way, Colchester CO2 8HG
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#6b6b6b", fontSize: 13 }}>
              <Phone size={13} style={{ color: "#e0843d" }} />
              01206 864056
            </div>
            <div style={{ color: "#6b6b6b", fontSize: 13 }}>
              <span style={{ color: "#e0843d", fontWeight: 600 }}>Open</span> · Closes 4:30pm
            </div>
          </div>
          <a href="#products" style={{
            display: "flex", alignItems: "center", gap: 6, color: "#3a3a3a", fontSize: 12,
            fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
            transition: "color 0.2s",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#e0843d")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#3a3a3a")}
          >
            <ArrowDown size={13} /> Scroll
          </a>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 767px) {
          .hero-sub-grid { grid-template-columns: 1fr !important; }
          .hero-stats { flex-direction: row !important; min-width: unset !important; }
        }
      `}</style>
    </section>
  );
}
