import { useState } from "react";

const serviceTypes = [
  { value: "vet", label: "🩺 Veterinary Consultation" },
  { value: "grooming", label: "✂️ Pet Grooming" },
  { value: "boarding", label: "🏠 Pet Boarding" },
  { value: "breeding", label: "🐣 Breeding Consultation" },
  { value: "vaccination", label: "💉 Vaccination" },
  { value: "dental", label: "🦷 Dental Care" },
];

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

const providers = {
  vet: ["Dr. Ananya Krishnan", "Dr. Ravi Subramanian", "Dr. Meena Pillai"],
  grooming: ["Style Paws Studio", "FurFresh Grooming", "Pawfect Salon"],
  boarding: ["PetStay Lodge", "Happy Tails Boarding", "Cozy Paws Resort"],
  breeding: ["Elite Breeders India", "PureBreed Connect", "Chennai Kennel Club"],
  vaccination: ["Dr. Ananya Krishnan", "Dr. Ravi Subramanian", "City Vet Clinic"],
  dental: ["Dr. Meena Pillai", "SmilePets Dental", "VetCare Oral Centre"],
};

export default function BookingForm({ user, openAuth }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    petName: "", petType: "dog", breed: "", age: "",
    service: "", provider: "", date: "", time: "",
    ownerName: user?.name || "", phone: "", email: user?.email || "",
    notes: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const handleSubmit = () => {
    if (!user) { openAuth("signup"); return; }
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="page-section" style={{ textAlign: "center", maxWidth: 560 }}>
      <div style={{ fontSize: 72, marginBottom: 20 }}>🎉</div>
      <h2 style={{ fontFamily: "Fraunces,serif", fontSize: 32, marginBottom: 14 }}>Booking Confirmed!</h2>
      <p style={{ fontSize: 16, color: "var(--text-muted)", marginBottom: 28 }}>
        Your appointment for <strong>{form.petName}</strong> has been booked with <strong>{form.provider}</strong> on {form.date} at {form.time}.
      </p>
      <div style={{
        background: "var(--teal-light)", borderRadius: 20, padding: 24, marginBottom: 28, textAlign: "left"
      }}>
        <div style={{ fontWeight: 600, marginBottom: 12, color: "var(--teal-dark)" }}>Booking Summary</div>
        {[
          ["Service", serviceTypes.find(s => s.value === form.service)?.label || form.service],
          ["Pet", `${form.petName} (${form.petType})`],
          ["Date & Time", `${form.date} at ${form.time}`],
          ["Provider", form.provider],
          ["Contact", form.phone]
        ].map(([k, v]) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 14, borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
            <span style={{ color: "var(--text-muted)" }}>{k}</span>
            <span style={{ fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>
      <button className="btn-primary" onClick={() => { setSubmitted(false); setStep(1); setForm({ petName: "", petType: "dog", breed: "", age: "", service: "", provider: "", date: "", time: "", ownerName: user?.name || "", phone: "", email: user?.email || "", notes: "" }); }}>
        Book Another Service
      </button>
    </div>
  );

  return (
    <div className="page-section" style={{ maxWidth: 760 }}>
      <div className="section-header">
        <span className="section-tag">📅 Appointments</span>
        <h2>Book a Service</h2>
        <p>Schedule an appointment for your pet in just a few steps</p>
      </div>

      {/* Steps */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: 48 }}>
        {["Pet Details", "Service", "Schedule", "Contact"].map((label, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: step > i + 1 ? "var(--teal)" : step === i + 1 ? "var(--amber)" : "white",
                border: `2px solid ${step > i + 1 ? "var(--teal)" : step === i + 1 ? "var(--amber)" : "var(--border)"}`,
                color: step >= i + 1 ? "white" : "var(--text-muted)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700, fontSize: 14, margin: "0 auto 6px",
                transition: "all 0.3s"
              }}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <div style={{ fontSize: 12, fontWeight: 500, color: step === i + 1 ? "var(--text)" : "var(--text-muted)", whiteSpace: "nowrap" }}>{label}</div>
            </div>
            {i < 3 && <div style={{ width: 60, height: 2, background: step > i + 1 ? "var(--teal)" : "var(--border)", margin: "0 8px", marginBottom: 24, flexShrink: 0 }} />}
          </div>
        ))}
      </div>

      <div style={{ background: "white", borderRadius: 24, padding: "36px 40px", boxShadow: "var(--shadow)" }}>
        {/* Step 1: Pet Details */}
        {step === 1 && (
          <div>
            <h3 style={{ fontFamily: "Fraunces,serif", fontSize: 22, marginBottom: 28 }}>Tell us about your pet</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div>
                <label>Pet Name *</label>
                <input value={form.petName} onChange={e => set("petName", e.target.value)} placeholder="e.g. Buddy" />
              </div>
              <div>
                <label>Pet Type *</label>
                <select value={form.petType} onChange={e => set("petType", e.target.value)}>
                  <option value="dog">🐕 Dog</option>
                  <option value="cat">🐈 Cat</option>
                  <option value="other">🐇 Other</option>
                </select>
              </div>
              <div>
                <label>Breed</label>
                <input value={form.breed} onChange={e => set("breed", e.target.value)} placeholder="e.g. Labrador" />
              </div>
              <div>
                <label>Age</label>
                <input value={form.age} onChange={e => set("age", e.target.value)} placeholder="e.g. 2 years" />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Service */}
        {step === 2 && (
          <div>
            <h3 style={{ fontFamily: "Fraunces,serif", fontSize: 22, marginBottom: 28 }}>Choose a service</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
              {serviceTypes.map(s => (
                <div
                  key={s.value}
                  onClick={() => set("service", s.value)}
                  style={{
                    border: `2px solid ${form.service === s.value ? "var(--amber)" : "var(--border)"}`,
                    background: form.service === s.value ? "var(--amber-light)" : "white",
                    borderRadius: 14, padding: "16px 18px",
                    cursor: "pointer", fontSize: 15, fontWeight: 500,
                    transition: "all 0.2s", color: form.service === s.value ? "var(--amber-dark)" : "var(--text)"
                  }}
                >{s.label}</div>
              ))}
            </div>
            {form.service && (
              <div>
                <label>Select Provider *</label>
                <select value={form.provider} onChange={e => set("provider", e.target.value)}>
                  <option value="">-- Choose a provider --</option>
                  {(providers[form.service] || []).map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Schedule */}
        {step === 3 && (
          <div>
            <h3 style={{ fontFamily: "Fraunces,serif", fontSize: 22, marginBottom: 28 }}>Pick a date & time</h3>
            <div style={{ marginBottom: 24 }}>
              <label>Preferred Date *</label>
              <input type="date" value={form.date} onChange={e => set("date", e.target.value)}
                min={new Date().toISOString().split("T")[0]} />
            </div>
            <div>
              <label>Available Time Slots</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 8 }}>
                {timeSlots.map(t => (
                  <button
                    key={t}
                    onClick={() => set("time", t)}
                    style={{
                      background: form.time === t ? "var(--teal)" : "white",
                      color: form.time === t ? "white" : "var(--text)",
                      border: `1.5px solid ${form.time === t ? "var(--teal)" : "var(--border)"}`,
                      borderRadius: 10, padding: "10px 8px",
                      fontSize: 13, fontWeight: 500, cursor: "pointer",
                      fontFamily: "DM Sans,sans-serif", transition: "all 0.2s"
                    }}
                  >{t}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Contact */}
        {step === 4 && (
          <div>
            <h3 style={{ fontFamily: "Fraunces,serif", fontSize: 22, marginBottom: 28 }}>Your contact details</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div>
                <label>Your Name *</label>
                <input value={form.ownerName} onChange={e => set("ownerName", e.target.value)} placeholder="Full name" />
              </div>
              <div>
                <label>Phone Number *</label>
                <input value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+91 98765 43210" />
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <label>Email Address</label>
                <input type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="your@email.com" />
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <label>Additional Notes</label>
                <textarea value={form.notes} onChange={e => set("notes", e.target.value)}
                  placeholder="Any specific concerns or requirements..." rows={3}
                  style={{ resize: "vertical" }} />
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 36, paddingTop: 28, borderTop: "1px solid var(--border)" }}>
          <button
            className="btn-outline"
            onClick={() => setStep(s => s - 1)}
            style={{ visibility: step === 1 ? "hidden" : "visible" }}
          >← Back</button>
          <button
            className="btn-primary"
            onClick={() => step < 4 ? setStep(s => s + 1) : handleSubmit()}
          >
            {step === 4 ? (user ? "Confirm Booking 🎉" : "Sign in to Book") : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
