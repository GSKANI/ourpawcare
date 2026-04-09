const services = [
  {
    icon: "🩺",
    title: "Veterinary Doctor",
    desc: "Connect with certified vets for checkups, vaccinations, and emergency care for dogs and cats.",
    color: "#E0F5F2",
    accent: "var(--teal)",
    cta: "Find a Vet"
  },
  {
    icon: "✂️",
    title: "Pet Grooming",
    desc: "Professional grooming, bathing, nail trimming, and spa treatments at your convenience.",
    color: "#FFF3DC",
    accent: "var(--amber)",
    cta: "Book Groomer"
  },
  {
    icon: "🐣",
    title: "Breeding Services",
    desc: "Trusted and ethical breeding services for purebred dogs and cats from certified breeders.",
    color: "#FFF0EC",
    accent: "var(--coral)",
    cta: "Find Breeder"
  },
  {
    icon: "🏠",
    title: "Pet Boarding",
    desc: "Safe and comfortable boarding facilities while you travel. 24/7 care and supervision.",
    color: "#EEF0FF",
    accent: "#5A5ED4",
    cta: "Book Stay"
  },
  {
    icon: "🛒",
    title: "Buy & Sell Pets",
    desc: "Browse and list dogs, cats, and accessories. Verified sellers with health certificates.",
    color: "#FBF7F0",
    accent: "var(--amber)",
    cta: "Browse Marketplace"
  },
  {
    icon: "🏥",
    title: "Nearby Hospitals",
    desc: "Find 24/7 pet emergency hospitals, clinics, and animal care centers near your location.",
    color: "#E8FBF0",
    accent: "#1A7A3E",
    cta: "View Map"
  }
];

export default function Services({ setActiveSection }) {
  return (
    <section style={{ background: "white", padding: "80px 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="section-header">
          <span className="section-tag">What We Offer</span>
          <h2>All Pet Services<br />Under One Roof</h2>
          <p>Everything your furry family member needs — from routine care to emergency help.</p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: 24
        }}>
          {services.map((s, i) => (
            <div
              key={i}
              style={{
                background: s.color,
                borderRadius: 20,
                padding: 28,
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "pointer",
                border: "1px solid transparent"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 16px 40px rgba(28,26,22,0.1)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{
                width: 60, height: 60,
                background: "white",
                borderRadius: 16,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28, marginBottom: 18,
                boxShadow: "0 2px 12px rgba(28,26,22,0.08)"
              }}>{s.icon}</div>

              <h3 style={{
                fontFamily: "Fraunces,serif",
                fontSize: 20, fontWeight: 600,
                color: "#1C1A16", marginBottom: 10
              }}>{s.title}</h3>

              <p style={{
                fontSize: 14, color: "var(--text-muted)",
                lineHeight: 1.65, marginBottom: 20
              }}>{s.desc}</p>

              <button
                onClick={() => {
                  if (s.title.includes("Hospital") || s.title.includes("Nearby")) setActiveSection("hospitals");
                  else if (s.title.includes("Buy") || s.title.includes("Marketplace")) setActiveSection("marketplace");
                  else setActiveSection("booking");
                }}
                style={{
                  background: "none",
                  border: `1.5px solid ${s.accent}`,
                  color: s.accent,
                  padding: "9px 20px",
                  borderRadius: 50,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "DM Sans,sans-serif",
                  transition: "all 0.2s"
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = s.accent;
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "none";
                  e.currentTarget.style.color = s.accent;
                }}
              >{s.cta} →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
