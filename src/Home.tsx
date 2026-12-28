
import "./Home.css";

interface HomeProps {
  onLogin: () => void;
  onRegister: () => void;
  onFindStations: () => void;
  onReserve: () => void;
}

function Home({
  onLogin,
  onRegister,
  onFindStations,
  onReserve,
}: HomeProps) {
  return (
    <div className="home-page">

      {/* NAVIGATION BAR */}
      <header className="ev-navbar">
        <div className="ev-logo">
          EV CHARGE <span>NEPAL.</span>
        </div>

        <nav className="ev-nav-links">
          <a href="#home">Home</a>
          <a href="#stations-section">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </nav>

        <div className="ev-nav-actions">
          <button className="login-btn" onClick={onLogin}>
            Login
          </button>

          <button className="register-btn" onClick={onRegister}>
            Get Started
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="ev-hero" id="home">

        <div className="hero-content">
          <span className="hero-tag">
            THE SMARTER WAY TO CHARGE
          </span>

          <h1>
            Find Your Charge.
            <br />
            <span>Power Your Journey.</span>
          </h1>

          <p>
            Discover EV charging stations across Nepal.
            Check available charging slots, compare prices,
            and reserve your charging space before you arrive.
          </p>

          <div className="hero-buttons">
            <button onClick={onFindStations}>
              Explore Stations →
            </button>

            <button
              className="outline-btn"
              onClick={onReserve}
            >
              Reserve a Slot
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <strong>01</strong>
              <span>Find a Station</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Choose a Slot</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Start Charging</span>
            </div>
          </div>
        </div>

        <div className="hero-car">
          <img
            src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1400&q=90"
            alt="Modern electric car"
          />

          <div className="car-caption">
            <span>DRIVE ELECTRIC. DRIVE SMART.</span>
            <strong>Welcome to the Future of Mobility.</strong>
          </div>
        </div>

      </section>

      {/* FEATURES SECTION */}
      <section
        className="ev-feature-section"
        id="stations-section"
      >
        <div className="section-heading">
          <span>WHY EV CHARGE NEPAL</span>

          <h2>
            Everything You Need,
            <br />
            All in One Place.
          </h2>

          <p>
            Make your electric vehicle charging experience
            simple, convenient, and stress-free.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">⌖</div>
            <h3>Find Nearby Stations</h3>
            <p>
              Explore EV charging stations in different
              cities and locations across Nepal.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Check Available Slots</h3>
            <p>
              View station details, charging types,
              prices, and available charging slots.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">▣</div>
            <h3>Smart Reservation</h3>
            <p>
              Reserve your preferred charging slot
              in advance and save time.
            </p>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="ev-how-section" id="how-it-works">

        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Charge in Three Easy Steps</h2>
          <p>
            Your next charging experience is just a few
            clicks away.
          </p>
        </div>

        <div className="steps-grid">

          <div>
            <strong>01</strong>
            <h3>Search Stations</h3>
            <p>
              Find EV charging stations according to
              your preferred location.
            </p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Reserve Your Slot</h3>
            <p>
              Select a station, check slot availability,
              and reserve your charging time.
            </p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Charge Your EV</h3>
            <p>
              Visit your selected station and enjoy
              a convenient charging experience.
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        className="ev-feature-section"
        id="about"
      >
        <div className="section-heading">
          <span>ABOUT OUR PLATFORM</span>
          <h2>Moving Nepal Towards a Greener Future.</h2>
          <p>
            EV Charge Nepal is a location-based EV charging
            station and smart slot reservation platform.
            Our goal is to make charging stations easier
            to discover and charging slots easier to reserve.
          </p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="ev-cta-section">
        <h2>Ready to Power Your Next Journey?</h2>

        <p>
          Find a charging station and reserve your slot
          with EV Charge Nepal.
        </p>

        <button onClick={onRegister}>
          Get Started Today →
        </button>
      </section>

      {/* FOOTER */}
      <footer className="ev-footer">

        <h3>
          EV CHARGE <span>NEPAL.</span>
        </h3>

        <p>
          Find. Reserve. Charge. Drive.
        </p>

        <div className="ev-footer-links">
          <a href="#home">Home</a>
          <a href="#stations-section">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <span>
          © {new Date().getFullYear()} EV Charge Nepal.
          All Rights Reserved.
        </span>

      </footer>

    </div>
  );
}

export default Home;
