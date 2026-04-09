import { useState } from "react";
import "./MarketPlace.css";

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
      <div className="marketplace-controls">
        <div className="marketplace-controls-row">
          <div className="marketplace-filter-group">
            {[["all", "All Pets"], ["dog", "🐕 Dogs"], ["cat", "🐈 Cats"]].map(([val, label]) => (
              <button 
                key={val} 
                onClick={() => setFilter(val)} 
                className={`marketplace-filter-btn ${filter === val ? 'active' : 'inactive'}`}
              >
                {label}
              </button>
            ))}
          </div>
          
          <div className="marketplace-search-group">
            <input 
              type="text" 
              placeholder="🔍 Search breeds..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="marketplace-search-input"
            />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="marketplace-sort-select"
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
      <div className="marketplace-grid">
        {filtered.map(pet => (
          <div
            key={pet.id}
            className="marketplace-card"
            onClick={() => setSelected(pet.id)}
          >
            {/* Image */}
            <div className="marketplace-card-img-container" style={{ background: pet.color }}>
              <img src={pet.imgUrl} alt={pet.name} />
              <button
                onClick={e => { e.stopPropagation(); toggleWishlist(pet.id); }}
                className="marketplace-wishlist-btn"
              >{wishlist.includes(pet.id) ? "❤️" : "🤍"}</button>
              {pet.vaccinated && (
                <div className="marketplace-vaccinated-badge">✓ Vaccinated</div>
              )}
            </div>

            {/* Info */}
            <div className="marketplace-card-info">
              <div className="marketplace-card-header">
                <div>
                  <div className="marketplace-card-title">{pet.name}</div>
                  <div className="marketplace-card-subtitle">{pet.breed} • {pet.gender}</div>
                </div>
                <div className="marketplace-card-price">
                  ₹{pet.price.toLocaleString()}
                </div>
              </div>
              <div className="marketplace-card-details">
                📍 {pet.location} &nbsp;•&nbsp; 🎂 {pet.age}
              </div>
              <div className="marketplace-card-details">
                🏪 {pet.seller}
              </div>
              <button className="btn-primary marketplace-card-btn">View Details</button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedPet && (
        <div className="marketplace-modal-overlay" onClick={() => setSelected(null)}>
          <div
            className="marketplace-modal-content"
            onClick={e => e.stopPropagation()}
          >
            <div className="marketplace-modal-img-container" style={{ background: selectedPet.color }}>
              <img src={selectedPet.imgUrl} alt={selectedPet.name} />
            </div>
            <div className="marketplace-modal-body">
              <div className="marketplace-modal-header">
                <h3 className="marketplace-modal-title">{selectedPet.name}</h3>
                <span className="marketplace-modal-price">
                  ₹{selectedPet.price.toLocaleString()}
                </span>
              </div>
              <div className="marketplace-modal-grid">
                {[["Breed", selectedPet.breed], ["Age", selectedPet.age], ["Gender", selectedPet.gender], ["Location", selectedPet.location], ["Seller", selectedPet.seller], ["Vaccinated", selectedPet.vaccinated ? "Yes ✓" : "No"]].map(([k, v]) => (
                  <div key={k} className="marketplace-modal-info-box">
                    <div className="marketplace-modal-info-label">{k}</div>
                    <div className="marketplace-modal-info-value">{v}</div>
                  </div>
                ))}
              </div>
              <div className="marketplace-modal-actions">
                <button className="btn-primary marketplace-modal-contact-btn"
                  onClick={() => { if (!user) { setSelected(null); openAuth("login"); } }}>
                  💬 Contact Seller
                </button>
                <button className="btn-outline marketplace-modal-wishlist-btn"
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
        <div className="marketplace-modal-overlay" onClick={() => setShowSellForm(false)}>
          <div className="marketplace-sell-form-content" onClick={e => e.stopPropagation()}>
            {sellSubmitted ? (
              <div className="marketplace-sell-success">
                <div className="marketplace-sell-success-icon">🎊</div>
                <h3 className="marketplace-sell-success-title">Listing Submitted!</h3>
                <p className="marketplace-sell-success-text">Your pet listing is under review and will be live within 24 hours.</p>
                <button className="btn-primary" onClick={() => { setShowSellForm(false); setSellSubmitted(false); }}>Done</button>
              </div>
            ) : (
              <>
                <h3 className="marketplace-sell-form-title">List Your Pet</h3>
                <div className="marketplace-sell-form-grid">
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
                <div className="marketplace-sell-form-actions">
                  <button className="btn-outline marketplace-sell-form-cancel" onClick={() => setShowSellForm(false)}>Cancel</button>
                  <button className="btn-primary marketplace-sell-form-submit" onClick={() => setSellSubmitted(true)}>Submit Listing</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
