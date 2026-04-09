import { useState } from "react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "hospitals", label: "Nearby Hospitals" },
  { id: "booking", label: "Book Service" },
  { id: "marketplace", label: "Marketplace" },
];

export default function Navbar({ user, setUser, openAuth, activeSection, setActiveSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{
      background: "rgba(251,247,240,0.95)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(28,26,22,0.08)",
      position: "sticky",
      top: 0,
      zIndex: 100,
      padding: "0 24px"
    }}>
      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 68
      }}>
        {/* Logo */}
        <div
          onClick={() => setActiveSection("home")}
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
        >
          <div style={{
            width: 40, height: 40,
            background: "linear-gradient(135deg, #E8830A, #E05A3A)",
            borderRadius: 12,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20
          }}>🐾</div>
          <span style={{ fontFamily: "Fraunces,serif", fontSize: 22, fontWeight: 700, color: "#1C1A16" }}>
            PawCare
          </span>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }} className="desktop-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              style={{
                background: activeSection === item.id ? "var(--amber-light)" : "transparent",
                color: activeSection === item.id ? "var(--amber-dark)" : "var(--text-muted)",
                border: "none",
                padding: "8px 16px",
                borderRadius: 50,
                fontFamily: "DM Sans,sans-serif",
                fontSize: 14,
                fontWeight: activeSection === item.id ? 600 : 500,
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Auth */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "var(--teal)", color: "white",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 600, fontSize: 14
              }}>
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text-muted)" }}>{user.name}</span>
              <button className="btn-outline" style={{ padding: "8px 18px", fontSize: 13 }}
                onClick={() => setUser(null)}>Sign out</button>
            </div>
          ) : (
            <>
              <button className="btn-outline" style={{ padding: "9px 20px", fontSize: 14 }}
                onClick={() => openAuth("login")}>Log in</button>
              <button className="btn-primary" style={{ padding: "9px 20px", fontSize: 14 }}
                onClick={() => openAuth("signup")}>Sign up</button>
            </>
          )}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none", background: "none", border: "none",
              cursor: "pointer", fontSize: 22, color: "var(--text)"
            }}
            className="hamburger"
          >☰</button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          borderTop: "1px solid var(--border)",
          padding: "12px 0 16px",
          display: "flex", flexDirection: "column", gap: 4
        }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setActiveSection(item.id); setMenuOpen(false); }}
              style={{
                background: "none", border: "none", textAlign: "left",
                padding: "10px 8px", fontSize: 15, fontWeight: 500,
                color: activeSection === item.id ? "var(--amber)" : "var(--text)",
                cursor: "pointer", fontFamily: "DM Sans,sans-serif"
              }}
            >{item.label}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
