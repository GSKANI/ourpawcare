import { useState } from "react";

export default function AuthModal({ tab, setTab, onClose, setUser }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", petType: "dog" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email.includes("@")) e.email = "Enter a valid email";
    if (form.password.length < 6) e.password = "Password must be 6+ characters";
    if (tab === "signup" && !form.name.trim()) e.name = "Name is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setLoading(true);
    setTimeout(() => {
      setUser({ name: form.name || form.email.split("@")[0], email: form.email });
      setLoading(false);
      onClose();
    }, 900);
  };

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "rgba(28,26,22,0.55)",
      zIndex: 500,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 24
    }} onClick={onClose}>
      <div
        style={{
          background: "white",
          borderRadius: 28,
          width: "100%",
          maxWidth: 440,
          overflow: "hidden",
          boxShadow: "0 24px 80px rgba(28,26,22,0.2)"
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, #E8830A, #E05A3A)",
          padding: "32px 36px 28px",
          color: "white", position: "relative"
        }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🐾</div>
          <h2 style={{ fontFamily: "Fraunces,serif", fontSize: 26, fontWeight: 700, margin: 0 }}>
            {tab === "login" ? "Welcome Back!" : "Join PawCare"}
          </h2>
          <p style={{ opacity: 0.85, fontSize: 14, marginTop: 6 }}>
            {tab === "login" ? "Sign in to manage your pet services" : "Create your account and book your first appointment"}
          </p>
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 16, right: 16,
              background: "rgba(255,255,255,0.2)", border: "none",
              color: "white", width: 32, height: 32,
              borderRadius: "50%", cursor: "pointer", fontSize: 16,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}
          >×</button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid var(--border)" }}>
          {[["login", "Log In"], ["signup", "Sign Up"]].map(([t, label]) => (
            <button
              key={t}
              onClick={() => { setTab(t); setErrors({}); }}
              style={{
                flex: 1,
                padding: "16px",
                background: "none",
                border: "none",
                borderBottom: tab === t ? "2.5px solid var(--amber)" : "2.5px solid transparent",
                color: tab === t ? "var(--amber-dark)" : "var(--text-muted)",
                fontFamily: "DM Sans,sans-serif",
                fontSize: 15, fontWeight: tab === t ? 600 : 400,
                cursor: "pointer", transition: "all 0.2s"
              }}
            >{label}</button>
          ))}
        </div>

        {/* Form */}
        <div style={{ padding: "28px 36px 32px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {tab === "signup" && (
              <div>
                <label>Full Name</label>
                <input
                  value={form.name}
                  onChange={e => set("name", e.target.value)}
                  placeholder="Your name"
                  style={{ borderColor: errors.name ? "var(--coral)" : undefined }}
                />
                {errors.name && <span style={{ fontSize: 12, color: "var(--coral)", marginTop: 4, display: "block" }}>{errors.name}</span>}
              </div>
            )}

            <div>
              <label>Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={e => set("email", e.target.value)}
                placeholder="you@example.com"
                style={{ borderColor: errors.email ? "var(--coral)" : undefined }}
              />
              {errors.email && <span style={{ fontSize: 12, color: "var(--coral)", marginTop: 4, display: "block" }}>{errors.email}</span>}
            </div>

            {tab === "signup" && (
              <div>
                <label>Phone Number</label>
                <input
                  value={form.phone}
                  onChange={e => set("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
            )}

            <div>
              <label>Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={e => set("password", e.target.value)}
                  placeholder="••••••••"
                  style={{ borderColor: errors.password ? "var(--coral)" : undefined, paddingRight: 40, width: "100%", boxSizing: "border-box" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                    background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: 16
                  }}
                >
                  {showPassword ? "👁️‍🗨️" : "👁️"}
                </button>
              </div>
              {errors.password && <span style={{ fontSize: 12, color: "var(--coral)", marginTop: 4, display: "block" }}>{errors.password}</span>}
            </div>

            {tab === "signup" && (
              <div>
                <label>I have a</label>
                <div style={{ display: "flex", gap: 12 }}>
                  {[["dog", "🐕 Dog"], ["cat", "🐈 Cat"], ["both", "🐾 Both"]].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => set("petType", val)}
                      style={{
                        flex: 1, padding: "10px",
                        background: form.petType === val ? "var(--amber-light)" : "white",
                        border: `1.5px solid ${form.petType === val ? "var(--amber)" : "var(--border)"}`,
                        borderRadius: 10, cursor: "pointer",
                        fontFamily: "DM Sans,sans-serif", fontSize: 13, fontWeight: 500,
                        color: form.petType === val ? "var(--amber-dark)" : "var(--text)",
                        transition: "all 0.2s"
                      }}
                    >{label}</button>
                  ))}
                </div>
              </div>
            )}

            {tab === "login" && (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: -8 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-muted)", cursor: "pointer" }}>
                  <input type="checkbox" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} style={{ width: 14, height: 14, accentColor: "var(--amber)" }} />
                  Remember me
                </label>
                <a href="#" style={{ fontSize: 13, color: "var(--amber)", textDecoration: "none" }}>Forgot password?</a>
              </div>
            )}

            <button
              className="btn-primary"
              style={{ width: "100%", padding: "14px", fontSize: 16, marginTop: 4, opacity: loading ? 0.7 : 1 }}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "⏳ Please wait..." : tab === "login" ? "Sign In →" : "Create Account →"}
            </button>

            <div style={{ display: "flex", alignItems: "center", margin: "4px 0", gap: 12 }}>
              <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
              <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500, textTransform: "uppercase" }}>Or</span>
              <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            </div>

            <button
              style={{
                width: "100%", padding: "12px", fontSize: 15, fontWeight: 600,
                background: "white", border: "1px solid var(--border)", borderRadius: 12,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                cursor: "pointer", color: "var(--text)", transition: "all 0.2s"
              }}
              onClick={() => {
                setLoading(true);
                setTimeout(() => {
                  setUser({ name: "Google User", email: "google@example.com" });
                  setLoading(false);
                  onClose();
                }, 900);
              }}
              disabled={loading}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            <div style={{ textAlign: "center", fontSize: 14, color: "var(--text-muted)" }}>
              {tab === "login" ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => { setTab(tab === "login" ? "signup" : "login"); setErrors({}); }}
                style={{ background: "none", border: "none", color: "var(--amber)", fontWeight: 600, cursor: "pointer", fontSize: 14, fontFamily: "DM Sans,sans-serif" }}
              >
                {tab === "login" ? "Sign up" : "Log in"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
