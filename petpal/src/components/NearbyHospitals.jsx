import { useState } from "react";

const hospitals = [
  { id: 1, name: "PawCure Animal Hospital", type: "24/7 Emergency", address: "12 MG Road, Anna Nagar, Chennai", distance: "0.8 km", phone: "+91 98765 43210", rating: 4.8, open: true, speciality: "Surgery, Dentistry", lat: 13.0827, lng: 80.2707 },
  { id: 2, name: "VetCare Clinic", type: "General & Specialist", address: "45 T. Nagar, Chennai", distance: "1.4 km", phone: "+91 98765 12340", rating: 4.6, open: true, speciality: "Dermatology, Ophthalmology", lat: 13.0400, lng: 80.2332 },
  { id: 3, name: "Happy Paws Hospital", type: "Multi-specialty", address: "78 Adyar, Chennai", distance: "2.1 km", phone: "+91 90000 11223", rating: 4.9, open: false, speciality: "Orthopedics, Cardiology", lat: 13.0009, lng: 80.2565 },
  { id: 4, name: "City Pet Clinic", type: "General", address: "23 Velachery Main Road, Chennai", distance: "3.0 km", phone: "+91 91234 56789", rating: 4.4, open: true, speciality: "Vaccination, Deworming", lat: 12.9751, lng: 80.2201 },
  { id: 5, name: "Fauna Care Centre", type: "Exotic & Small Pets", address: "56 Mylapore, Chennai", distance: "3.6 km", phone: "+91 99887 76655", rating: 4.7, open: true, speciality: "Exotic Animals, Cats", lat: 13.0339, lng: 80.2679 },
  { id: 6, name: "PetLife Hospital", type: "24/7 Emergency", address: "89 OMR Road, Sholinganallur", distance: "4.8 km", phone: "+91 98000 44556", rating: 4.5, open: true, speciality: "ICU, Critical Care", lat: 12.8996, lng: 80.2270 },
];

const MapPlaceholder = ({ hospitals, selected, onSelect }) => (
  <div style={{
    background: "#E8F4EE",
    borderRadius: 20,
    height: "100%",
    minHeight: 480,
    position: "relative",
    overflow: "hidden",
    border: "1.5px solid rgba(26,122,110,0.15)"
  }}>
    {/* Map grid lines */}
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.3 }}>
      {[...Array(10)].map((_, i) => (
        <line key={`h${i}`} x1="0" y1={`${i * 10}%`} x2="100%" y2={`${i * 10}%`} stroke="#1A7A6E" strokeWidth="0.5" />
      ))}
      {[...Array(12)].map((_, i) => (
        <line key={`v${i}`} x1={`${i * 9}%`} y1="0" x2={`${i * 9}%`} y2="100%" stroke="#1A7A6E" strokeWidth="0.5" />
      ))}
    </svg>

    {/* Map label */}
    <div style={{
      position: "absolute", top: 16, left: 16,
      background: "white", borderRadius: 10,
      padding: "8px 14px", fontSize: 13,
      fontWeight: 600, color: "var(--teal)",
      boxShadow: "0 2px 12px rgba(0,0,0,0.08)"
    }}>📍 Chennai, Tamil Nadu</div>

    {/* Hospital pins */}
    {hospitals.map((h, i) => {
      const positions = [
        { top: "22%", left: "52%" }, { top: "58%", left: "32%" },
        { top: "72%", left: "58%" }, { top: "80%", left: "28%" },
        { top: "55%", left: "65%" }, { top: "88%", left: "42%" }
      ];
      const pos = positions[i] || { top: "50%", left: "50%" };
      const isSel = selected === h.id;
      return (
        <button
          key={h.id}
          onClick={() => onSelect(h.id)}
          style={{
            position: "absolute",
            top: pos.top, left: pos.left,
            transform: "translate(-50%,-100%)",
            background: isSel ? "var(--amber)" : (h.open ? "var(--teal)" : "#9AA"),
            color: "white",
            border: "none",
            borderRadius: 50,
            padding: "6px 12px",
            fontSize: 12,
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: isSel ? "0 4px 16px rgba(232,131,10,0.4)" : "0 2px 8px rgba(0,0,0,0.2)",
            transition: "all 0.2s",
            whiteSpace: "nowrap",
            zIndex: isSel ? 10 : 1,
            transform: `translate(-50%,-100%) scale(${isSel ? 1.15 : 1})`
          }}
        >
          🏥 {h.distance}
        </button>
      );
    })}

    {/* Current location */}
    <div style={{
      position: "absolute", top: "45%", left: "50%",
      transform: "translate(-50%,-50%)",
      width: 14, height: 14,
      background: "#2979FF",
      borderRadius: "50%",
      border: "3px solid white",
      boxShadow: "0 0 0 6px rgba(41,121,255,0.2)"
    }} />
    <div style={{
      position: "absolute", top: "37%", left: "54%",
      fontSize: 11, fontWeight: 600, color: "#2979FF",
      background: "white", padding: "3px 8px", borderRadius: 20,
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>You are here</div>
  </div>
);

export default function NearbyHospitals() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "open" ? hospitals.filter(h => h.open) :
    filter === "emergency" ? hospitals.filter(h => h.type.includes("24/7")) : hospitals;

  const selectedHospital = hospitals.find(h => h.id === selected);

  return (
    <div className="page-section">
      <div className="section-header">
        <span className="section-tag">🏥 Location Services</span>
        <h2>Nearby Pet Hospitals</h2>
        <p>Find trusted veterinary hospitals and clinics around you</p>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
        {[["all", "All Hospitals"], ["open", "Open Now"], ["emergency", "24/7 Emergency"]].map(([val, label]) => (
          <button
            key={val}
            onClick={() => setFilter(val)}
            style={{
              background: filter === val ? "var(--teal)" : "white",
              color: filter === val ? "white" : "var(--text-muted)",
              border: "1.5px solid " + (filter === val ? "var(--teal)" : "var(--border)"),
              padding: "9px 20px", borderRadius: 50,
              fontFamily: "DM Sans,sans-serif", fontSize: 14, fontWeight: 500,
              cursor: "pointer", transition: "all 0.2s"
            }}
          >{label}</button>
        ))}
        <div style={{
          marginLeft: "auto", display: "flex", alignItems: "center",
          gap: 8, fontSize: 14, color: "var(--text-muted)"
        }}>
          <span>📍</span> Showing results near Chennai
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 28 }}>
        {/* List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxHeight: 560, overflowY: "auto" }}>
          {filtered.map(h => (
            <div
              key={h.id}
              onClick={() => setSelected(h.id === selected ? null : h.id)}
              style={{
                background: selected === h.id ? "var(--teal-light)" : "white",
                border: `1.5px solid ${selected === h.id ? "var(--teal)" : "var(--border)"}`,
                borderRadius: 16,
                padding: "16px 18px",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <div>
                  <div style={{ fontFamily: "Fraunces,serif", fontSize: 16, fontWeight: 600 }}>{h.name}</div>
                  <div style={{ fontSize: 12, color: "var(--amber-dark)", fontWeight: 600, marginTop: 2 }}>{h.type}</div>
                </div>
                <span style={{
                  background: h.open ? "#E8FBF0" : "#FFF0EC",
                  color: h.open ? "#1A7A3E" : "var(--coral)",
                  padding: "4px 10px", borderRadius: 20,
                  fontSize: 11, fontWeight: 700
                }}>{h.open ? "● Open" : "● Closed"}</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 6 }}>📍 {h.address}</div>
              <div style={{ display: "flex", gap: 16, fontSize: 13, color: "var(--text-muted)" }}>
                <span>🚗 {h.distance}</span>
                <span>⭐ {h.rating}</span>
                <span>🔬 {h.speciality}</span>
              </div>
              {selected === h.id && (
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 13, marginBottom: 10 }}>📞 {h.phone}</div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button className="btn-primary" style={{ padding: "9px 18px", fontSize: 13, flex: 1 }}>
                      📅 Book Appointment
                    </button>
                    <button className="btn-outline" style={{ padding: "9px 18px", fontSize: 13 }}>
                      📞 Call
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Map */}
        <div>
          <MapPlaceholder hospitals={filtered} selected={selected} onSelect={setSelected} />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1.2fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
