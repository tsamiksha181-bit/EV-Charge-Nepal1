
import { useEffect, useState } from "react";
import type { User } from "../types";
import Profile from "../components/Profile";
import "./AdminDashboard.css";

interface Props {
  user: User;
  onLogout: () => void;
  onManageUsers: () => void;
  onManageStations: () => void;
  onViewReservations: () => void;
  onUpdateProfile: (updatedUser: User) => void;
}

interface DashboardStats {
  totalUsers: number;
  totalStations: number;
  totalReservations: number;
  pending: number;
  confirmed: number;
  cancelled: number;
}

export function AdminDashboard({
  user,
  onLogout,
  onManageUsers,
  onManageStations,
  onViewReservations,
  onUpdateProfile,
}: Props) {
  const [stats] = useState<DashboardStats>({
    totalUsers: 120,
    totalStations: 25,
    totalReservations: 86,
    pending: 12,
    confirmed: 64,
    cancelled: 10,
  });

  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    setLastUpdated(new Date());
  }, []);

  const refreshDemoStats = () => {
    setLastUpdated(new Date());
  };

  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-icon">⚡</span>
          <div>
            <h2>EV Charge Nepal</h2>
            <span>Administration</span>
          </div>
        </div>

        <p className="admin-menu-label">MAIN MENU</p>

        <nav className="admin-menu">
          <a
            href="#admin-overview"
            className="admin-menu-link active"
          >
            <span>▦</span>
            Overview
          </a>

          <button
            type="button"
            className="admin-menu-link"
            onClick={onManageUsers}
          >
            <span>♙</span>
            Manage Users
          </button>

          <button
            type="button"
            className="admin-menu-link"
            onClick={onManageStations}
          >
            <span>⌖</span>
            Manage Stations
          </button>

          <button
            type="button"
            className="admin-menu-link"
            onClick={onViewReservations}
          >
            <span>▤</span>
            Reservations
          </button>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-sidebar-note">
            <span>⚡</span>
            <p>
              Managing EV charging services across Nepal.
            </p>
          </div>

          <button
            type="button"
            className="admin-logout-button"
            onClick={onLogout}
          >
            <span>↪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main" id="admin-overview">

        {/* TOPBAR */}
        <header className="admin-topbar">
          <div>
            <span className="admin-page-label">
              ADMINISTRATION
            </span>
            <h2>Admin Dashboard</h2>
          </div>

          <div className="admin-top-user">
            {user.profilePhoto ? (
              <img
                src={user.profilePhoto}
                alt="Admin Profile"
                className="admin-avatar"
              />
            ) : (
              <span className="admin-avatar admin-avatar-initial">
                {user.name?.charAt(0).toUpperCase() || "A"}
              </span>
            )}

            <div className="admin-user-details">
              <strong>{user.name}</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <div className="admin-content">

          {/* WELCOME SECTION */}
          <section className="admin-welcome">
            <div>
              <span className="admin-welcome-tag">
                ADMIN CONTROL PANEL
              </span>

              <h1>Welcome, {user.name}!</h1>

              <p>
                Manage users, charging stations and customer
                reservations from one place.
              </p>
            </div>

            <div className="admin-welcome-icon">
              ⚡
            </div>
          </section>

          {/* PLATFORM STATISTICS */}
          <section className="admin-live-stats">
            <div className="admin-section-heading">
              <div>
                <h2>Platform Overview</h2>
                <p>
                  Summary of EV Charge Nepal activities.
                </p>
              </div>

              <button
                type="button"
                className="admin-refresh-button"
                onClick={refreshDemoStats}
              >
                ↻ Refresh
              </button>
            </div>

            <div className="admin-live-stats-grid">

              <article className="admin-live-card">
                <div className="admin-live-card-top">
                  <h3>Total Users</h3>
                  <span className="admin-live-icon users-icon">
                    ♙
                  </span>
                </div>
                <strong>{stats.totalUsers}</strong>
                <p>Registered customer and owner accounts</p>
              </article>

              <article className="admin-live-card">
                <div className="admin-live-card-top">
                  <h3>Total Stations</h3>
                  <span className="admin-live-icon stations-icon">
                    ⌖
                  </span>
                </div>
                <strong>{stats.totalStations}</strong>
                <p>Charging stations on the platform</p>
              </article>

              <article className="admin-live-card">
                <div className="admin-live-card-top">
                  <h3>Total Reservations</h3>
                  <span className="admin-live-icon reservations-icon">
                    ▤
                  </span>
                </div>
                <strong>{stats.totalReservations}</strong>
                <p>Total customer booking records</p>
              </article>

            </div>

            <p className="admin-last-updated">
              Last refreshed: {lastUpdated.toLocaleTimeString()}
            </p>
          </section>

          {/* RESERVATION OVERVIEW */}
          <section className="admin-reservation-overview">
            <div className="admin-section-heading">
              <div>
                <h2>Reservation Overview</h2>
                <p>Current booking status summary.</p>
              </div>
            </div>

            <div className="admin-reservation-status">

              <div className="admin-status-item pending-status">
                <span>Pending</span>
                <strong>{stats.pending}</strong>
              </div>

              <div className="admin-status-item confirmed-status">
                <span>Confirmed</span>
                <strong>{stats.confirmed}</strong>
              </div>

              <div className="admin-status-item cancelled-status">
                <span>Cancelled</span>
                <strong>{stats.cancelled}</strong>
              </div>

            </div>
          </section>

          {/* SYSTEM MANAGEMENT */}
          <section className="admin-overview-section">
            <div className="admin-section-heading">
              <div>
                <h2>System Management</h2>
                <p>Choose an area you want to manage.</p>
              </div>
            </div>

            <div className="admin-stats-grid">

              <article className="admin-stat-card">
                <div className="admin-stat-icon users-icon">
                  ♙
                </div>
                <div>
                  <span>USER MANAGEMENT</span>
                  <h3>Registered Users</h3>
                  <p>Manage customer and owner accounts.</p>
                </div>
                <button
                  type="button"
                  onClick={onManageUsers}
                  aria-label="Manage users"
                >
                  →
                </button>
              </article>

              <article className="admin-stat-card">
                <div className="admin-stat-icon stations-icon">
                  ⌖
                </div>
                <div>
                  <span>STATION MANAGEMENT</span>
                  <h3>Charging Stations</h3>
                  <p>Review and manage station information.</p>
                </div>
                <button
                  type="button"
                  onClick={onManageStations}
                  aria-label="Manage stations"
                >
                  →
                </button>
              </article>

              <article className="admin-stat-card">
                <div className="admin-stat-icon reservations-icon">
                  ▤
                </div>
                <div>
                  <span>BOOKING MANAGEMENT</span>
                  <h3>Reservations</h3>
                  <p>Monitor customer booking records.</p>
                </div>
                <button
                  type="button"
                  onClick={onViewReservations}
                  aria-label="View reservations"
                >
                  →
                </button>
              </article>

            </div>
          </section>

          {/* QUICK ACTIONS */}
          <section className="admin-actions-section">
            <div className="admin-section-heading">
              <div>
                <h2>Quick Actions</h2>
                <p>Access the main administration features.</p>
              </div>
            </div>

            <div className="admin-action-grid">

              <button
                type="button"
                className="admin-action-card"
                onClick={onManageUsers}
              >
                <span className="admin-action-symbol">♙</span>
                <span>
                  <strong>Manage Users</strong>
                  <small>View and manage registered accounts.</small>
                </span>
                <span className="admin-action-arrow">→</span>
              </button>

              <button
                type="button"
                className="admin-action-card"
                onClick={onManageStations}
              >
                <span className="admin-action-symbol">⌖</span>
                <span>
                  <strong>Manage Stations</strong>
                  <small>Review charging station details.</small>
                </span>
                <span className="admin-action-arrow">→</span>
              </button>

              <button
                type="button"
                className="admin-action-card"
                onClick={onViewReservations}
              >
                <span className="admin-action-symbol">▤</span>
                <span>
                  <strong>View Reservations</strong>
                  <small>Check customer reservation records.</small>
                </span>
                <span className="admin-action-arrow">→</span>
              </button>

            </div>
          </section>

          {/* ADMIN PROFILE */}
          <section className="admin-profile-section">
            <div className="admin-section-heading">
              <div>
                <h2>My Profile</h2>
                <p>
                  View and update your administrator information.
                </p>
              </div>
            </div>

            <div className="admin-profile-card">
              <Profile
                user={user}
                onUpdate={onUpdateProfile}
              />
            </div>
          </section>

          {/* FOOTER */}
          <footer className="admin-footer">
            <p>© EV Charge Nepal | Admin Panel</p>
            <span>
              Supporting Nepal's EV Charging Network
            </span>
          </footer>

        </div>
      </main>
    </div>
  );
}
