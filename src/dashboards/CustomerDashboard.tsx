import React from "react";
import type { User } from "../types";

interface Props {
  user: User;
  onLogout: () => void;
  onFindStations: () => void;
  onReserve: () => void;
  onViewReservations: () => void;
}

const CustomerDashboard: React.FC<Props> = ({
  user,
  onLogout,
  onFindStations,
  onReserve,
  onViewReservations,
}) => {
  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <h2>EV Charge Nepal</h2>
        <button onClick={onLogout}>Logout</button>
      </nav>

      <div className="dashboard-content">
        <h1>Welcome, {user.name}!</h1>
        <p>Customer Dashboard</p>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Find Charging Stations</h3>
            <p>Find EV charging stations across Nepal.</p>
            <button onClick={onFindStations}>
              Find Stations
            </button>
          </div>

          <div className="dashboard-card">
            <h3>Reserve a Charging Slot</h3>
            <p>Book an available charging slot in advance.</p>
            <button onClick={onReserve}>
              Reserve Now
            </button>
          </div>

          <div className="dashboard-card">
            <h3>My Reservations</h3>
            <p>View your booking history and reservation status.</p>
            <button onClick={onViewReservations}>
              View Reservations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;