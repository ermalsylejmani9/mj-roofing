"use client";

const items = [
  "4.9 ★ Google Rating",
  "100+ Happy Customers",
  "Same-Day Collection",
  "Trade Pricing Available",
  "Historic Tile Matching",
  "Colchester CO2 8HG",
  "Open Until 4:30pm",
  "01206 864056",
];

export function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div style={{
      background: "#e0843d",
      overflow: "hidden",
      padding: "0.8rem 0",
      whiteSpace: "nowrap",
    }}>
      <div style={{
        display: "inline-flex",
        animation: "marquee 28s linear infinite",
        gap: "3rem",
      }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontSize: 12, fontWeight: 800,
            color: "#090909", letterSpacing: "0.1em",
            textTransform: "uppercase",
            display: "inline-flex", alignItems: "center", gap: "3rem",
          }}>
            {item}
            <span style={{ width: 4, height: 4, background: "#090909", borderRadius: "50%", display: "inline-block", opacity: 0.3 }} />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
