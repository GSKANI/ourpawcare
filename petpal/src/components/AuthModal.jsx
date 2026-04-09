import { useState } from "react";
import "./AuthModal.css";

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
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal-content" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="auth-modal-header">
          <div className="auth-modal-icon">🐾</div>
          <h2 className="auth-modal-title">
            {tab === "login" ? "Welcome Back!" : "Join PawCare"}
          </h2>
          <p className="auth-modal-subtitle">
            {tab === "login" ? "Sign in to manage your pet services" : "Create your account and book your first appointment"}
          </p>
          <button className="auth-modal-close-btn" onClick={onClose}>×</button>
        </div>

        {/* Tabs */}
        <div className="auth-modal-tabs">
          {[["login", "Log In"], ["signup", "Sign Up"]].map(([t, label]) => (
            <button
              key={t}
              onClick={() => { setTab(t); setErrors({}); }}
              className={`auth-modal-tab-btn ${tab === t ? "active" : "inactive"}`}
            >{label}</button>
          ))}
        </div>

        {/* Form */}
        <div className="auth-modal-form-container">
          <div className="auth-modal-form-fields">
            {tab === "signup" && (
              <div>
                <label>Full Name</label>
                <input
                  value={form.name}
                  onChange={e => set("name", e.target.value)}
                  placeholder="Your name"
                  style={{ borderColor: errors.name ? "var(--coral)" : undefined }}
                />
                {errors.name && <span className="auth-modal-error-text">{errors.name}</span>}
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
              {errors.email && <span className="auth-modal-error-text">{errors.email}</span>}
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
              <div className="auth-modal-password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={e => set("password", e.target.value)}
                  placeholder="••••••••"
                  className="auth-modal-password-input"
                  style={{ borderColor: errors.password ? "var(--coral)" : undefined }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="auth-modal-password-toggle"
                >
                  {showPassword ? "👁️‍🗨️" : "👁️"}
                </button>
              </div>
              {errors.password && <span className="auth-modal-error-text">{errors.password}</span>}
            </div>

            {tab === "signup" && (
              <div>
                <label>I have a</label>
                <div className="auth-modal-pet-type-container">
                  {[["dog", "🐕 Dog"], ["cat", "🐈 Cat"], ["both", "🐾 Both"]].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => set("petType", val)}
                      className={`auth-modal-pet-type-btn ${form.petType === val ? "active" : "inactive"}`}
                    >{label}</button>
                  ))}
                </div>
              </div>
            )}

            {tab === "login" && (
              <div className="auth-modal-remember-me-row">
                <label className="auth-modal-remember-me-label">
                  <input type="checkbox" className="auth-modal-checkbox" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} />
                  Remember me
                </label>
                <a href="#" className="auth-modal-forgot-password">Forgot password?</a>
              </div>
            )}

            <button
              className="btn-primary auth-modal-submit-btn"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "⏳ Please wait..." : tab === "login" ? "Sign In →" : "Create Account →"}
            </button>

            <div className="auth-modal-divider">
              <div className="auth-modal-divider-line" />
              <span className="auth-modal-divider-text">Or</span>
              <div className="auth-modal-divider-line" />
            </div>

            <button
              className="auth-modal-google-btn"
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

            <div className="auth-modal-footer">
              {tab === "login" ? "Don't have an account? " : "Already have an account? "}
              <button
                className="auth-modal-switch-btn"
                onClick={() => { setTab(tab === "login" ? "signup" : "login"); setErrors({}); }}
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
