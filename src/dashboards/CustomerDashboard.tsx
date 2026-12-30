
import React from "react";
import type { User } from "../types";
import Profile from "../components/Profile";
import "./CustomerDashboard.css";

interface Props {
  user: User;
  onLogout: () => void;
  onFindStations: () => void;
  onReserve: () => void;
  onViewReservations: () => void;
  onUpdateProfile: (updatedUser: User) => void;
}

const CustomerDashboard: React.FC<Props> = ({
  user,
  onLogout,
  onFindStations,
  onReserve,
  onViewReservations,
  onUpdateProfile,
}) => {
  return (
    <div className="customer-dashboard">

      {/* SIDEBAR */}
      <aside className="customer-sidebar">
        <div className="customer-brand">
          EV CHARGE <span>NEPAL.</span>
        </div>

        <p className="customer-sidebar-label">CUSTOMER MENU</p>

        <nav className="customer-menu">
          <button className="active" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            ◫ Dashboard
          </button>

          <button onClick={onFindStations}>
            ⌖ Find Stations
          </button>

          <button onClick={onReserve}>
            ⚡ Reserve a Slot
          </button>

          <button onClick={onViewReservations}>
            ▤ My Reservations
          </button>

          <button onClick={() => document.getElementById("customer-profile")?.scrollIntoView({ behavior: "smooth" })}>
            ◉ My Profile
          </button>
        </nav>

        <div className="customer-sidebar-footer">
          <p>EV Charge Nepal</p>
          <p>Find. Reserve. Charge. Drive.</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="customer-main">

        {/* TOPBAR */}
        <header className="customer-topbar">
          <div>
            <h2>Customer Dashboard</h2>
            <p>Manage your EV charging experience</p>
          </div>

          <div className="customer-top-user">
            {user.profilePhoto ? (
              <img src={user.profilePhoto} alt="Profile" />
            ) : (
              <div className="customer-avatar">
                {user.name?.charAt(0).toUpperCase() || "C"}
              </div>
            )}

            <strong>{user.name}</strong>

            <button className="customer-logout" onClick={onLogout}>
              Logout
            </button>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <div className="customer-content">

          {/* WELCOME BANNER */}
          <section className="customer-welcome">
            <span>WELCOME BACK</span>
            <h1>Hello, {user.name}! 👋</h1>
            <p>
              Ready for your next journey?
              Find a charging station or reserve your
              preferred charging slot.
            </p>
          </section>

          {/* OVERVIEW */}
          <div className="customer-section-heading">
            <div>
              <h2>Dashboard Overview</h2>
              <p>Your EV charging quick access</p>
            </div>
          </div>

          <div className="customer-stats">
            <div className="customer-stat-card">
              <div className="customer-stat-icon">⌖</div>
              <strong>Explore</strong>
              <p>Charging stations</p>
            </div>

            <div className="customer-stat-card">
              <div className="customer-stat-icon">⚡</div>
              <strong>Reserve</strong>
              <p>Available charging slots</p>
            </div>

            <div className="customer-stat-card">
              <div className="customer-stat-icon">▤</div>
              <strong>History</strong>
              <p>Your booking records</p>
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className="customer-section-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>What would you like to do today?</p>
            </div>
          </div>

          <div className="customer-action-grid">

            <div className="customer-action-card">
              <div className="customer-action-icon">📍</div>
              <h3>Find Charging Stations</h3>
              <p>
                Discover EV charging stations and
                explore their location and details.
              </p>
              <button onClick={onFindStations}>
                Explore Stations →
              </button>
            </div>

            <div className="customer-action-card">
              <div className="customer-action-icon">⚡</div>
              <h3>Reserve a Charging Slot</h3>
              <p>
                Check slot availability and reserve
                your preferred charging time.
              </p>
              <button onClick={onReserve}>
                Reserve Now →
              </button>
            </div>

            <div className="customer-action-card">
              <div className="customer-action-icon">📋</div>
              <h3>My Reservations</h3>
              <p>
                Review your reservations and
                booking status.
              </p>
              <button onClick={onViewReservations}>
                View Reservations →
              </button>
            </div>

          </div>

          {/* PROFILE */}
          <section
            className="customer-profile-area"
            id="customer-profile"
          >
            <h2>My Profile</h2>

            <Profile
              user={user}
              onUpdate={onUpdateProfile}
            />
          </section>

        </div>
      </main>
    </div>
  );
};

export default CustomerDashboard;
