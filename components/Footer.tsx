"use client";
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "#090909", borderTop: "1px solid #1e1e1e", padding: "2.5rem 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "flex", flexWrap: "wrap",
          justifyContent: "space-between", alignItems: "center", gap: "1.5rem",
          marginBottom: "2rem", paddingBottom: "2rem", borderBottom: "1px solid #1e1e1e",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 32, height: 32, background: "#e0843d",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: 12, color: "#090909",
            }}>MJ</div>
            <div>
              <div style={{ color: "#f0ede8", fontWeight: 800, fontSize: 14, letterSpacing: "-0.02em" }}>M &amp; J Services Roofing Supplies</div>
              <div style={{ color: "#3a3a3a", fontSize: 12 }}>7 Grange Way, Colchester CO2 8HG</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "2rem" }}>
            {["Products", "Why Us", "Reviews", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} style={{
                color: "#3a3a3a", fontSize: 13, fontWeight: 500,
                transition: "color 0.2s",
              }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#e0843d")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#3a3a3a")}
              >{l}</a>
            ))}
          </div>
        </div>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: "1rem",
        }}>
          <p style={{ color: "#2a2a2a", fontSize: 12 }}>
            © {year} M &amp; J Services. All rights reserved.
          </p>
          <a href="tel:01206864056" style={{
            color: "#3a3a3a", fontSize: 12, fontWeight: 600,
            transition: "color 0.2s",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#e0843d")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#3a3a3a")}
          >01206 864056</a>
        </div>
      </div>
    </footer>
  );
}
