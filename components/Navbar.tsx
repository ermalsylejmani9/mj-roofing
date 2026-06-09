"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Products", href: "#products" },
    { label: "Tile Matching", href: "#tile-matching" },
    { label: "Delivery", href: "#delivery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        transition: "background 0.4s, border-color 0.4s",
        background: scrolled ? "rgba(9,9,9,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid #1e1e1e" : "1px solid transparent",
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          padding: "0 1.5rem",
          height: 68,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 34, height: 34, background: "#e0843d",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: 13, color: "#090909", letterSpacing: "-0.02em",
            }}>MJ</div>
            <span style={{ fontWeight: 800, fontSize: 15, color: "#f0ede8", letterSpacing: "-0.02em" }}>
              M&amp;J Services
            </span>
          </a>

          <nav style={{ display: "flex", alignItems: "center", gap: "0.25rem" }} className="desk-nav">
            {links.map((l) => (
              <a key={l.label} href={l.href} style={{
                color: "#6b6b6b", fontSize: 14, fontWeight: 500, padding: "0.5rem 1rem",
                transition: "color 0.2s",
              }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f0ede8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6b6b6b")}
              >{l.label}</a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <a href="tel:01206864056" style={{
              display: "flex", alignItems: "center", gap: 8,
              background: "#e0843d", color: "#090909",
              padding: "0.55rem 1.25rem",
              fontWeight: 800, fontSize: 13,
              transition: "background 0.2s, transform 0.15s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#f3a661"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#e0843d"; e.currentTarget.style.transform = "translateY(0)"; }}
              className="desk-cta"
            >
              <Phone size={13} /> 01206 864056
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: "none", border: "1px solid #2a2a2a",
                color: "#f0ede8", width: 40, height: 40,
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer",
              }}
              className="mob-menu-btn"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed", top: 68, left: 0, right: 0, zIndex: 99,
              background: "rgba(9,9,9,0.98)", backdropFilter: "blur(20px)",
              borderBottom: "1px solid #1e1e1e",
              padding: "1.5rem",
              display: "flex", flexDirection: "column", gap: "0.5rem",
            }}
          >
            {links.map((l) => (
              <a key={l.label} href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{ color: "#f0ede8", fontSize: 20, fontWeight: 700, padding: "0.75rem 0", borderBottom: "1px solid #1e1e1e" }}
              >{l.label}</a>
            ))}
            <a href="tel:01206864056" style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              background: "#e0843d", color: "#090909",
              padding: "1rem", fontWeight: 800, fontSize: 16, marginTop: "0.5rem",
            }}>
              <Phone size={16} /> 01206 864056
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) { .mob-menu-btn { display: none !important; } }
        @media (max-width: 767px) { .desk-nav { display: none !important; } .desk-cta { display: none !important; } }
      `}</style>
    </>
  );
}
