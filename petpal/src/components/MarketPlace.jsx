import { useState } from "react";

const listings = [
  { id: 1, name: "Bruno", type: "dog", breed: "Labrador Retriever", age: "3 months", price: 22000, location: "Anna Nagar, Chennai", gender: "Male", vaccinated: true, imgUrl: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&w=400&q=80", color: "#FFF3DC", seller: "Raj Breeders" },
  { id: 2, name: "Luna", type: "cat", breed: "Persian Cat", age: "5 months", price: 14000, location: "T. Nagar, Chennai", gender: "Female", vaccinated: true, imgUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80", color: "#E0F5F2", seller: "Cat Palace" },
  { id: 3, name: "Max", type: "dog", breed: "German Shepherd", age: "2 months", price: 30000, location: "Adyar, Chennai", gender: "Male", vaccinated: false, imgUrl: "https://images.unsplash.com/photo-1589941013453-ec89f33bce59?auto=format&fit=crop&w=400&q=80", color: "#FFF0EC", seller: "Elite Dogs India" },
  { id: 4, name: "Bella", type: "cat", breed: "Siamese", age: "4 months", price: 18000, location: "Velachery, Chennai", gender: "Female", vaccinated: true, imgUrl: "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=400&q=80", color: "#EEF0FF", seller: "Priya's Cats" },
  { id: 5, name: "Rocky", type: "dog", breed: "Beagle", age: "3 months", price: 16000, location: "Mylapore, Chennai", gender: "Male", vaccinated: true, imgUrl: "https://images.unsplash.com/photo-1537151608804-ea6f110c4f82?auto=format&fit=crop&w=400&q=80", color: "#FBF7F0", seller: "Happy Paws Kennel" },
  { id: 6, name: "Kitty", type: "cat", breed: "Maine Coon", age: "6 months", price: 25000, location: "OMR Road, Chennai", gender: "Female", vaccinated: true, imgUrl: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=400&q=80", color: "#E8FBF0", seller: "Royal Cats" },
];

export default function MarketPlace({ user, openAuth }) {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [selected, setSelected] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [showSellForm, setShowSellForm] = useState(false);
  const [sellForm, setSellForm] = useState({ name: "", breed: "", age: "", price: "", location: "", desc: "" });
  const [sellSubmitted, setSellSubmitted] = useState(false);

  const filtered = listings
    .filter(l => filter === "all" || l.type === filter)
    .filter(l => l.name.toLowerCase().includes(searchQuery.toLowerCase()) || l.breed.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0; // "newest" just stays default for now
    });
  const selectedPet = listings.find(l => l.id === selected);

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="page-section">
      <div className="section-header">
        <span className="section-tag">🛒 Marketplace</span>
        <h2>Buy & Sell Pets</h2>
        <p>Verified listings from trusted breeders and pet owners across Chennai</p>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 8 }}>
            {[["all", "All Pets"], ["dog", "🐕 Dogs"], ["cat", "🐈 Cats"]].map(([val, label]) => (
              <button key={val} onClick={() => setFilter(val)} style={{
                background: filter === val ? "var(--amber)" : "white",
                color: filter === val ? "white" : "var(--text-muted)",
                border: `1.5px solid ${filter === val ? "var(--amber)" : "var(--border)"}`,
                padding: "9px 18px", borderRadius: 50,
                fontFamily: "DM Sans,sans-serif", fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "all 0.2s"
              }}>{label}</button>
            ))}
          </div>
          
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <input 
              type="text" 
              placeholder="🔍 Search breeds..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ width: "220px", padding: "9px 16px", borderRadius: 50, border: "1.5px solid var(--border)", outline: "none", fontFamily: "DM Sans,sans-serif", fontSize: 14 }}
            />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{ width: "auto", padding: "9px 14px", fontSize: 14, borderRadius: 50, border: "1.5px solid var(--border)" }}
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <button
              className="btn-primary"
              onClick={() => { if (!user) { openAuth("signup"); return; } setShowSellForm(true); }}
            >+ List Your Pet</button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 22 }}>
        {filtered.map(pet => (
          <div
            key={pet.id}
            style={{
              background: "white",
              borderRadius: 20,
              overflow: "hidden",
              border: "1.5px solid var(--border)",
              transition: "transform 0.2s, box-shadow 0.2s",
              cursor: "pointer"
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            {/* Image */}
            <div style={{
              height: 180, background: pet.color,
              position: "relative", overflow: "hidden"
            }}>
              <img src={pet.imgUrl} alt={pet.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <button
                onClick={e => { e.stopPropagation(); toggleWishlist(pet.id); }}
                style={{
                  position: "absolute", top: 12, right: 12,
                  background: "white", border: "none", borderRadius: "50%",
                  width: 34, height: 34, fontSize: 18, cursor: "pointer",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center"
                }}
              >{wishlist.includes(pet.id) ? "❤️" : "🤍"}</button>
              {pet.vaccinated && (
                <div style={{
                  position: "absolute", bottom: 10, left: 10,
                  background: "#1A7A3E", color: "white",
                  padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700
                }}>✓ Vaccinated</div>
              )}
            </div>

            {/* Info */}
            <div style={{ padding: "16px 18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div>
                  <div style={{ fontFamily: "Fraunces,serif", fontSize: 18, fontWeight: 600 }}>{pet.name}</div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{pet.breed} • {pet.gender}</div>
                </div>
                <div style={{ fontFamily: "Fraunces,serif", fontSize: 18, fontWeight: 700, color: "var(--amber)" }}>
                  ₹{pet.price.toLocaleString()}
                </div>
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>
                📍 {pet.location} &nbsp;•&nbsp; 🎂 {pet.age}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>
                🏪 {pet.seller}
              </div>
              <button
                className="btn-primary"
                style={{ width: "100%", padding: "10px" }}
                onClick={() => setSelected(pet.id)}
              >View Details</button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedPet && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(28,26,22,0.5)",
          zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center",
          padding: 24
        }} onClick={() => setSelected(null)}>
          <div
            style={{ background: "white", borderRadius: 24, maxWidth: 500, width: "100%", overflow: "hidden", maxHeight: "90vh", overflowY: "auto" }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{
              height: 300, background: selectedPet.color,
              position: "relative", overflow: "hidden"
            }}>
              <img src={selectedPet.imgUrl} alt={selectedPet.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ padding: 28 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <h3 style={{ fontFamily: "Fraunces,serif", fontSize: 26, fontWeight: 700 }}>{selectedPet.name}</h3>
                <span style={{ fontFamily: "Fraunces,serif", fontSize: 24, fontWeight: 700, color: "var(--amber)" }}>
                  ₹{selectedPet.price.toLocaleString()}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                {[["Breed", selectedPet.breed], ["Age", selectedPet.age], ["Gender", selectedPet.gender], ["Location", selectedPet.location], ["Seller", selectedPet.seller], ["Vaccinated", selectedPet.vaccinated ? "Yes ✓" : "No"]].map(([k, v]) => (
                  <div key={k} style={{ background: "var(--cream)", borderRadius: 10, padding: "10px 14px" }}>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{k}</div>
                    <div style={{ fontSize: 14, fontWeight: 500, marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="btn-primary" style={{ flex: 1, padding: "12px" }}
                  onClick={() => { if (!user) { setSelected(null); openAuth("login"); } }}>
                  💬 Contact Seller
                </button>
                <button className="btn-outline" style={{ padding: "12px 18px" }}
                  onClick={() => toggleWishlist(selectedPet.id)}>
                  {wishlist.includes(selectedPet.id) ? "❤️" : "🤍"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sell Form Modal */}
      {showSellForm && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(28,26,22,0.5)",
          zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center",
          padding: 24
        }} onClick={() => setShowSellForm(false)}>
          <div style={{ background: "white", borderRadius: 24, maxWidth: 520, width: "100%", padding: 36 }}
            onClick={e => e.stopPropagation()}>
            {sellSubmitted ? (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>🎊</div>
                <h3 style={{ fontFamily: "Fraunces,serif", fontSize: 24, marginBottom: 10 }}>Listing Submitted!</h3>
                <p style={{ color: "var(--text-muted)", marginBottom: 20 }}>Your pet listing is under review and will be live within 24 hours.</p>
                <button className="btn-primary" onClick={() => { setShowSellForm(false); setSellSubmitted(false); }}>Done</button>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "Fraunces,serif", fontSize: 24, marginBottom: 24 }}>List Your Pet</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[["Pet Name", "name", "e.g. Buddy"], ["Breed", "breed", "e.g. Labrador"], ["Age", "age", "e.g. 3 months"], ["Price (₹)", "price", "e.g. 15000"], ["Location", "location", "e.g. Chennai"], ["Description", "desc", "Health info, traits..."]].map(([label, key, ph]) => (
                    <div key={key} style={{ gridColumn: key === "desc" ? "span 2" : "auto" }}>
                      <label>{label}</label>
                      {key === "desc"
                        ? <textarea value={sellForm[key]} onChange={e => setSellForm(p => ({ ...p, [key]: e.target.value }))} placeholder={ph} rows={3} />
                        : <input value={sellForm[key]} onChange={e => setSellForm(p => ({ ...p, [key]: e.target.value }))} placeholder={ph} />
                      }
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                  <button className="btn-outline" style={{ flex: 1 }} onClick={() => setShowSellForm(false)}>Cancel</button>
                  <button className="btn-primary" style={{ flex: 2 }} onClick={() => setSellSubmitted(true)}>Submit Listing</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
