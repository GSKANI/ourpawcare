export default function Hero({ openAuth, setActiveSection }) {
  return (
    <section style={{
      background: "linear-gradient(160deg, #FBF7F0 0%, #FFF3DC 50%, #E0F5F2 100%)",
      padding: "90px 24px 80px",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: "absolute", top: -60, right: -60,
        width: 360, height: 360, borderRadius: "50%",
        background: "rgba(232,131,10,0.08)", zIndex: 0
      }} />
      <div style={{
        position: "absolute", bottom: -80, left: -80,
        width: 400, height: 400, borderRadius: "50%",
        background: "rgba(26,122,110,0.07)", zIndex: 0
      }} />

      <div style={{
        maxWidth: 1200, margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 60, alignItems: "center", position: "relative", zIndex: 1
      }}>
        {/* Left */}
        <div>
          <div className="section-tag">🐶 🐱 Your Pet's Home Away From Home</div>
          <h1 style={{
            fontFamily: "Fraunces,serif",
            fontSize: "clamp(36px,5vw,58px)",
            fontWeight: 700,
            lineHeight: 1.15,
            color: "#1C1A16",
            marginBottom: 20
          }}>
            Every Pet Deserves<br />
            <em style={{ color: "var(--amber)", fontStyle: "italic" }}>Exceptional</em> Care
          </h1>
          <p style={{ fontSize: 18, color: "var(--text-muted)", marginBottom: 36, maxWidth: 460, lineHeight: 1.7 }}>
            Find trusted vets, groomers, breeders, and nearby hospitals — all in one place. 
            Book appointments, adopt, buy and sell pets with ease.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button className="btn-primary" onClick={() => setActiveSection("booking")}
              style={{ fontSize: 16, padding: "14px 32px" }}>
              Book a Service
            </button>
            <button className="btn-outline" onClick={() => setActiveSection("marketplace")}
              style={{ fontSize: 16, padding: "14px 32px" }}>
              Explore Pets 🐾
            </button>
          </div>

          {/* Stats */}
          <div style={{
            display: "flex", gap: 36, marginTop: 48,
            paddingTop: 36, borderTop: "1px solid rgba(28,26,22,0.1)"
          }}>
            {[["500+", "Trusted Vets"], ["1,200+", "Happy Pets"], ["50+", "Cities"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "Fraunces,serif", fontSize: 26, fontWeight: 700, color: "var(--amber)" }}>{num}</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - pet cards */}
        <div style={{ position: "relative", height: 460 }}>
          {/* Big card */}
          <div style={{
            position: "absolute", top: 0, right: 0,
            width: 300, background: "white",
            borderRadius: 24, padding: 20,
            boxShadow: "0 12px 40px rgba(28,26,22,0.12)"
          }}>
            <div style={{
              height: 200, borderRadius: 16,
              marginBottom: 14, overflow: "hidden"
            }}>
              <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=300&q=80" alt="Golden Retriever" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ fontFamily: "Fraunces,serif", fontSize: 18, fontWeight: 600 }}>Golden Retriever</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>2 years • Male • Vaccinated</div>
            <div style={{
              marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
              <span style={{ fontFamily: "Fraunces,serif", fontSize: 20, fontWeight: 700, color: "var(--amber)" }}>₹18,000</span>
              <button className="btn-primary" style={{ padding: "8px 18px", fontSize: 13 }}>Adopt</button>
            </div>
          </div>

          {/* Small card 1 */}
          <div style={{
            position: "absolute", bottom: 40, left: 0,
            width: 200, background: "white",
            borderRadius: 20, padding: 16,
            boxShadow: "0 8px 30px rgba(28,26,22,0.1)"
          }}>
            <div style={{
              height: 120, borderRadius: 12,
              marginBottom: 10, overflow: "hidden"
            }}>
              <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80" alt="Persian Cat" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ fontFamily: "Fraunces,serif", fontSize: 15, fontWeight: 600 }}>Persian Cat</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>1 year • Female</div>
            <div style={{ marginTop: 8, fontFamily: "Fraunces,serif", fontSize: 16, fontWeight: 700, color: "var(--teal)" }}>₹12,000</div>
          </div>

          {/* Floating badge */}
          <div style={{
            position: "absolute", top: 180, left: 80,
            background: "white", borderRadius: 50,
            padding: "10px 18px",
            boxShadow: "0 4px 20px rgba(28,26,22,0.12)",
            display: "flex", alignItems: "center", gap: 8,
            fontSize: 13, fontWeight: 600
          }}>
            <span style={{ fontSize: 18 }}>🏥</span> 5 Hospitals Nearby
          </div>

          {/* Booking badge */}
          <div style={{
            position: "absolute", bottom: 20, right: 20,
            background: "var(--teal)", color: "white",
            borderRadius: 14, padding: "12px 18px",
            fontSize: 13, fontWeight: 600,
            boxShadow: "0 4px 20px rgba(26,122,110,0.3)"
          }}>
            📅 Next slot: Today 3PM
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section > div { grid-template-columns: 1fr !important; }
          section > div > div:last-child { display: none; }
        }
      `}</style>
    </section>
  );
}
