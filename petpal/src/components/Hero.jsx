import './Hero.css';

export default function Hero({ openAuth, setActiveSection }) {
  return (
    <section className="hero-section">
      {/* Decorative blobs */}
      <div className="hero-blob-orange" />
      <div className="hero-blob-teal" />

      <div className="hero-container">
        {/* Left */}
        <div>
          <div className="section-tag">🐶 🐱 Your Pet's Home Away From Home</div>
          <h1 className="hero-title">
            Every Pet Deserves<br />
            <em>Exceptional</em> Care
          </h1>
          <p className="hero-description">
            Find trusted vets, groomers, breeders, and nearby hospitals — all in one place. 
            Book appointments, adopt, buy and sell pets with ease.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => setActiveSection("booking")}>
              Book a Service
            </button>
            <button className="btn-outline" onClick={() => setActiveSection("marketplace")}>
              Explore Pets 🐾
            </button>
          </div>

          {/* Stats */}
          <div className="hero-stats-container">
            {[["500+", "Trusted Vets"], ["1,200+", "Happy Pets"], ["50+", "Cities"]].map(([num, label]) => (
              <div key={label}>
                <div className="hero-stat-number">{num}</div>
                <div className="hero-stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - pet cards */}
        <div className="hero-cards-container">
          {/* Big card */}
          <div className="hero-big-card">
            <div className="hero-big-card-img">
              <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=300&q=80" alt="Golden Retriever" />
            </div>
            <div className="hero-card-title">Golden Retriever</div>
            <div className="hero-card-subtitle">2 years • Male • Vaccinated</div>
            <div className="hero-card-price-row">
              <span className="hero-card-price">₹18,000</span>
              <button className="btn-primary hero-card-btn">Adopt</button>
            </div>
          </div>

          {/* Small card 1 */}
          <div className="hero-small-card">
            <div className="hero-small-card-img">
              <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=200&q=80" alt="Persian Cat" />
            </div>
            <div className="hero-small-card-title">Persian Cat</div>
            <div className="hero-small-card-subtitle">1 year • Female</div>
            <div className="hero-small-card-price">₹12,000</div>
          </div>

          {/* Floating badge */}
          <div className="hero-floating-badge">
            <span>🏥</span> 5 Hospitals Nearby
          </div>

          {/* Booking badge */}
          <div className="hero-booking-badge">
            📅 Next slot: Today 3PM
          </div>
        </div>
      </div>
    </section>
  );
}
