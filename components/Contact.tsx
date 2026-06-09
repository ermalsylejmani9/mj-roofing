"use client";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" style={{ background: "#0d0d0d", padding: "7rem 1.5rem", borderTop: "1px solid #1e1e1e" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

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
              Find Us
            </span>
          </div>
          <h2 style={{
            fontSize: "clamp(2.25rem, 5vw, 4rem)",
            fontWeight: 900, letterSpacing: "-0.04em",
            color: "#f0ede8", lineHeight: 0.95,
          }}>
            Come and see us<br />in Colchester.
          </h2>
        </motion.div>

        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1.4fr",
          gap: "1px", background: "#1e1e1e",
        }} className="contact-grid">

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#1e1e1e" }}
          >
            {[
              { icon: <Phone size={16} />, label: "Phone", value: "01206 864056", href: "tel:01206864056" },
              { icon: <MapPin size={16} />, label: "Address", value: "7 Grange Way, Colchester CO2 8HG", href: "https://maps.google.com/?q=7+Grange+Way+Colchester+CO2+8HG" },
              { icon: <Clock size={16} />, label: "Hours", value: "Mon – Fri  ·  Open until 4:30pm", href: null },
            ].map((item) => (
              <div key={item.label} style={{
                background: "#0d0d0d",
                padding: "2rem 2.5rem",
                display: "flex", gap: "1.5rem", alignItems: "flex-start",
              }}>
                <div style={{ color: "#e0843d", flexShrink: 0, marginTop: 2 }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: 10, color: "#3a3a3a", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8, fontWeight: 600 }}>{item.label}</div>
                  {item.href ? (
                    <a href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      style={{ color: "#f0ede8", fontWeight: 600, fontSize: 15, transition: "color 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#e0843d")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#f0ede8")}
                    >{item.value}</a>
                  ) : (
                    <div style={{ color: "#f0ede8", fontWeight: 600, fontSize: 15 }}>{item.value}</div>
                  )}
                </div>
              </div>
            ))}

            <motion.a
              href="tel:01206864056"
              whileHover={{ scale: 1.01 } as never}
              whileTap={{ scale: 0.99 } as never}
              style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
                background: "#e0843d", color: "#090909",
                padding: "1.75rem 2rem",
                fontWeight: 900, fontSize: 20, letterSpacing: "-0.02em",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#f3a661")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#e0843d")}
            >
              <Phone size={20} /> 01206 864056
            </motion.a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ background: "#0d0d0d", overflow: "hidden", minHeight: 420 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2462.1!2d0.8753!3d51.8721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d9082a5c4e5b3b%3A0x1!2s7+Grange+Way%2C+Colchester+CO2+8HG!5e0!3m2!1sen!2suk!4v1"
              width="100%" height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)", minHeight: 420 }}
              allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="M&J Services location"
            />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) { .contact-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
