
import type { User } from "../types";

interface Props {
  user: User;
  onLogout: () => void;
  onManageUsers: () => void;
  onManageStations: () => void;
  onViewReservations: () => void;
}

export function AdminDashboard({
  user,
  onLogout,
  onManageUsers,
  onManageStations,
  onViewReservations,
}: Props) {
  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <h2>EV Charge Nepal</h2>
        <button onClick={onLogout}>Logout</button>
      </nav>

      <div className="dashboard-content">
        <h1>Welcome, {user.name}!</h1>
        <p>Admin Dashboard</p>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Manage Users</h3>
            <p>View and manage registered customers and station owners.</p>
            <button onClick={onManageUsers}>
              Manage Users
            </button>
          </div>

          <div className="dashboard-card">
            <h3>Manage Stations</h3>
            <p>Review and manage charging stations across Nepal.</p>
            <button onClick={onManageStations}>
              Manage Stations
            </button>
          </div>

          <div className="dashboard-card">
            <h3>Reservations</h3>
            <p>Monitor customer reservations and their status.</p>
            <button onClick={onViewReservations}>
              View Reservations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}