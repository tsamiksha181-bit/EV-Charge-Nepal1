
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
  const faqs = [
    {
      question: "What is EV Charge Nepal?",
      answer:
        "EV Charge Nepal is a location-based platform that helps users discover EV charging stations and reserve available charging slots.",
    },
    {
      question: "How can I find charging stations?",
      answer:
        "You can explore available charging stations and view their location, charging type, price, and slot availability.",
    },
    {
      question: "Can I reserve a charging slot in advance?",
      answer:
        "Yes. Registered customers can select a station and reserve an available charging slot through the platform.",
    },
    {
      question: "Who can register as a station owner?",
      answer:
        "Station owners can register through the owner registration option and manage their station information and slot availability.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "Our official contact details will be published here soon. Please check this section for future updates.",
    },
  ];

  return (
    <div className="home-page">

      {/* NAVBAR */}
      <header className="ev-navbar">
        <div className="ev-logo">
          EV CHARGE <span>NEPAL.</span>
        </div>

        <nav className="ev-nav-links">
          <a href="#home">Home</a>
          <a href="#stations-section">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About Us</a>
          <a href="#faq">FAQ</a>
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

      {/* HERO */}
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

            <button className="outline-btn" onClick={onReserve}>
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
            alt="Modern electric vehicle"
          />

          <div className="car-caption">
            <span>DRIVE ELECTRIC. DRIVE SMART.</span>
            <strong>Welcome to the Future of Mobility.</strong>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="ev-feature-section" id="stations-section">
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

      {/* ABOUT US */}
      <section className="about-section" id="about">
        <div className="section-heading">
          <span>ABOUT OUR PLATFORM</span>
          <h2>Moving Nepal Towards a Greener Future.</h2>
          <p>
            EV Charge Nepal is a location-based EV charging
            station and smart slot reservation platform.
            It is designed to make charging stations easier
            to discover and charging slots easier to reserve.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              To simplify the EV charging experience by
              providing convenient access to station
              information and slot reservations.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon">🌱</div>
            <h3>Our Vision</h3>
            <p>
              To contribute towards a more accessible
              and sustainable electric mobility ecosystem
              in Nepal.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="offer-section">
        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>What We Offer</h2>
          <p>
            Useful features for EV customers and charging
            station owners.
          </p>
        </div>

        <div className="offer-grid">
          <div className="offer-card">
            <span>01</span>
            <h3>Station Discovery</h3>
            <p>
              Explore charging stations and view their
              location and available information.
            </p>
          </div>

          <div className="offer-card">
            <span>02</span>
            <h3>Slot Reservation</h3>
            <p>
              Check available slots and reserve a suitable
              charging time.
            </p>
          </div>

          <div className="offer-card">
            <span>03</span>
            <h3>Station Management</h3>
            <p>
              Station owners can manage station details
              and update charging slot availability.
            </p>
          </div>

          <div className="offer-card">
            <span>04</span>
            <h3>Booking History</h3>
            <p>
              Customers can review their reservation
              information through their dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* STATION OWNERS */}
      <section className="owner-section">
        <div className="owner-content">
          <span>FOR STATION OWNERS</span>
          <h2>Manage Your Charging Station Easily.</h2>
          <p>
            EV Charge Nepal provides station owners with
            a platform to manage station information,
            charging slots, and availability.
          </p>

          <button onClick={onRegister}>
            Register Your Account →
          </button>
        </div>

        <div className="owner-highlight">
          <div>⚡</div>
          <h3>Connect with EV Users</h3>
          <p>
            Make your station information accessible
            to customers exploring charging options.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section" id="faq">
        <div className="section-heading">
          <span>NEED HELP?</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Find answers to common questions about
            EV Charge Nepal.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details className="faq-item" key={index}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section">
        <div>
          <span>CONTACT & SUPPORT</span>
          <h2>We're Working to Serve You Better.</h2>
          <p>
            Official customer support contact details
            will be added here soon. Please check back
            for updates.
          </p>
        </div>

        <div className="contact-card">
          <h3>Customer Support</h3>
          <p>Phone: Coming Soon</p>
          <p>Email: Coming Soon</p>
          <p>Location: Nepal</p>
        </div>
      </section>

      {/* CTA */}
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

        <p>Find. Reserve. Charge. Drive.</p>

        <div className="ev-footer-links">
          <a href="#home">Home</a>
          <a href="#stations-section">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About Us</a>
          <a href="#faq">FAQ</a>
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
