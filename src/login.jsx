
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import "./Login.css";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function switchMode(loginMode: boolean) {
    setIsLogin(loginMode);
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!isLogin && password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (isLogin) {
      alert("Login submitted for: " + email);
    } else {
      alert("Registration submitted for: " + email);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-container">

        <div className="auth-visual">
          <nav className="auth-brand">
            <span className="brand-icon">⚡</span>
            <span>EV CHARGE <b>NEPAL</b></span>
          </nav>

          <div className="visual-content">
            <span className="visual-tag">SMART EV CHARGING</span>
            <h1>
              Power Your
              <br />
              Journey <span>Electrically.</span>
            </h1>
            <p>
              Find nearby EV charging stations, check available
              slots and reserve your charging session with ease.
            </p>

            <div className="visual-features">
              <div>✓ Find charging stations</div>
              <div>✓ Reserve slots in advance</div>
              <div>✓ Explore charging across Nepal</div>
            </div>
          </div>

          <div className="visual-car">
            <img
              src="/ev-car.png"
              alt="Modern electric car"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="visual-bottom">
            <span>Drive Smart. Charge Easy.</span>
            <span>🇳🇵 Made for Nepal</span>
          </div>
        </div>

        <div className="auth-form-side">
          <div className="mobile-brand">
            ⚡ EV CHARGE NEPAL
          </div>

          <div className="auth-card">
            <div className="auth-heading">
              <span className="welcome-label">
                {isLogin ? "WELCOME BACK" : "JOIN OUR COMMUNITY"}
              </span>

              <h2>
                {isLogin ? "Sign in to your account" : "Create your account"}
              </h2>

              <p>
                {isLogin
                  ? "Enter your details to continue your journey."
                  : "Get started with smarter EV charging."}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                type="button"
                className={isLogin ? "active" : ""}
                onClick={() => switchMode(true)}
              >
                Login
              </button>

              <button
                type="button"
                className={!isLogin ? "active" : ""}
                onClick={() => switchMode(false)}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                  />
                </div>
              )}

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>

                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete={
                      isLogin ? "current-password" : "new-password"
                    }
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label>Confirm Password</label>

                  <div className="password-wrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm your password"
                      minLength={8}
                      autoComplete="new-password"
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowConfirmPassword((prev) => !prev)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <button type="submit" className="submit-btn">
                {isLogin ? "Sign In" : "Create Account"}
                <span>→</span>
              </button>
            </form>

            <div className="auth-footer">
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => switchMode(!isLogin)}
              >
                {isLogin ? " Register Now" : " Login"}
              </button>
            </div>

            <div className="auth-security">
              <span>🔒</span>
              Your account information stays protected.
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
