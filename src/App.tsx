
import { useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/auth";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState(
    localStorage.getItem("evUser") || ""
  );

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();
    setMessage("");

    if (!isLogin && password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const endpoint = isLogin ? "login" : "register";

      const response = await fetch(
        `${API_URL}/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(
            isLogin
              ? { email, password }
              : { name, email, password }
          ),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Something went wrong."
        );
      }

      if (!data.token || !data.user?.name) {
        throw new Error("Invalid server response.");
      }

      localStorage.setItem("evToken", data.token);
      localStorage.setItem("evUser", data.user.name);

      setUser(data.user.name);
      setMessage(data.message || "Success!");

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Cannot connect to server."
      );
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("evToken");
    localStorage.removeItem("evUser");

    setUser("");
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setMessage("");
  }

  if (user) {
    return (
      <main className="auth-page">
        <section className="auth-card welcome-card">
          <div className="brand-icon">⚡</div>

          <h1>EV Charge Nepal</h1>
          <p className="subtitle">
            Welcome, {user}!
          </p>

          <h2>You're logged in.</h2>

          <p>
            Find nearby EV charging stations and
            reserve your charging slot.
          </p>

          <button
            className="primary-button"
            onClick={logout}
          >
            Log Out
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="auth-page">
      <section className="auth-card">

        <div className="brand-icon">⚡</div>

        <h1>EV Charge Nepal</h1>

        <p className="subtitle">
          Your journey to smarter charging starts here.
        </p>

        <div className="auth-tabs">
          <button
            className={isLogin ? "tab active" : "tab"}
            type="button"
            onClick={() => {
              setIsLogin(true);
              setMessage("");
            }}
          >
            Login
          </button>

          <button
            className={!isLogin ? "tab active" : "tab"}
            type="button"
            onClick={() => {
              setIsLogin(false);
              setMessage("");
            }}
          >
            Register
          </button>
        </div>

        <h2>
          {isLogin ? "Welcome Back!" : "Create Account"}
        </h2>

        <p className="form-description">
          {isLogin
            ? "Login to find your charging station."
            : "Join EV Charge Nepal today."}
        </p>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>

              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete={
                isLogin
                  ? "current-password"
                  : "new-password"
              }
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                required
                minLength={8}
                autoComplete="new-password"
              />
            </div>
          )}

          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}

          <button
            className="primary-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Login"
                : "Create Account"}
          </button>

        </form>

        <p className="switch-text">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          {" "}

          <button
            type="button"
            className="text-button"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>

        <p className="secure-note">
          ⚡ Powering a greener Nepal
        </p>

      </section>
    </main>
  );
}

export default App;
