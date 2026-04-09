export default function Footer({ setActiveSection }) {
  return (
    <footer style={{ background: "#1C1A16", color: "#A89E8E", padding: "60px 24px 30px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #E8830A, #E05A3A)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🐾</div>
              <span style={{ fontFamily: "Fraunces,serif", fontSize: 22, fontWeight: 700, color: "white" }}>PawCare</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>
              India's most trusted platform for pet care services. Connecting pet owners with vets, groomers, and breeders.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {["📘", "📸", "🐦", "▶️"].map((icon, i) => (
                <div key={i} style={{
                  width: 38, height: 38, background: "rgba(255,255,255,0.08)",
                  borderRadius: 10, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 16, cursor: "pointer"
                }}>{icon}</div>
              ))}
            </div>
          </div>

          {[
            {
              heading: "Services", links: [
                ["booking", "Book Appointment"], ["booking", "Pet Grooming"],
                ["hospitals", "Find Hospitals"], ["booking", "Pet Boarding"]
              ]
            },
            {
              heading: "Marketplace", links: [
                ["marketplace", "Buy Pets"], ["marketplace", "Sell Pets"],
                ["marketplace", "Dog Listings"], ["marketplace", "Cat Listings"]
              ]
            },
            {
              heading: "Support", links: [
                ["home", "About Us"], ["home", "Contact Us"],
                ["home", "Privacy Policy"], ["home", "Terms of Service"]
              ]
            }
          ].map(({ heading, links }) => (
            <div key={heading}>
              <div style={{ color: "white", fontWeight: 600, fontSize: 15, marginBottom: 18, fontFamily: "Fraunces,serif" }}>{heading}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map(([section, label]) => (
                  <button
                    key={label}
                    onClick={() => setActiveSection(section)}
                    style={{
                      background: "none", border: "none", textAlign: "left",
                      color: "#A89E8E", fontSize: 14, cursor: "pointer",
                      fontFamily: "DM Sans,sans-serif", padding: 0, transition: "color 0.2s"
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "#E8830A"}
                    onMouseLeave={e => e.currentTarget.style.color = "#A89E8E"}
                  >{label}</button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontSize: 13 }}>© 2025 PawCare. All rights reserved. Made with ❤️ for pets.</span>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ background: "#1A7A6E", color: "white", padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>🟢 All Services Online</div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child { grid-template-columns: 1fr 1fr !important; gap: 28px !important; }
        }
      `}</style>
    </footer>
  );
}
