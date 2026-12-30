
import type { User, Booking, Station } from "../types";
import Profile from "../components/Profile";
import "./OwnerDashboard.css";

interface Props {
  user: User;
  bookings: Booking[];
  stations: Station[];
  onLogout: () => void;
  onManageStations: () => void;
  onManageSlots: () => void;
  onViewBookings: () => void;
  onVerifyPayment: (bookingId: number) => void;
  onUpdateProfile: (updatedUser: User) => void;
}

const OwnerDashboard = ({
  user,
  bookings,
  stations,
  onLogout,
  onManageStations,
  onManageSlots,
  onViewBookings,
  onVerifyPayment,
  onUpdateProfile,
}: Props) => {

  // OWNER'S STATIONS
  const ownerStations = stations.filter(
    (station) => station.ownerId === user.id
  );

  // BOOKINGS BELONGING TO OWNER'S STATIONS
  const ownerBookings = bookings.filter((booking) =>
    ownerStations.some(
      (station) => station.id === booking.stationId
    )
  );

  // PENDING CASH PAYMENTS
  const pendingPayments = ownerBookings.filter(
    (booking) =>
      booking.paymentMethod === "cash" &&
      booking.paymentStatus === "pending" &&
      booking.status !== "cancelled"
  );

  // ACTIVE BOOKINGS
  const activeBookings = ownerBookings.filter(
    (booking) =>
      booking.status !== "cancelled" &&
      booking.status !== "completed"
  );

  return (
    <div className="owner-dashboard">

      {/* SIDEBAR */}
      <aside className="owner-sidebar">

        <div className="owner-brand">
          EV CHARGE <span>NEPAL.</span>
        </div>

        <p className="owner-menu-label">OWNER MENU</p>

        <nav className="owner-menu">

          <button
            className="active"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
          >
            ◫ Dashboard
          </button>

          <button onClick={onManageStations}>
            ⌖ Manage Stations
          </button>

          <button onClick={onManageSlots}>
            ⚡ Manage Slots
          </button>

          <button onClick={onViewBookings}>
            ▤ Customer Bookings
          </button>

          <button
            onClick={() =>
              document.getElementById("owner-payments")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            ₹ Pending Payments
          </button>

          <button
            onClick={() =>
              document.getElementById("owner-profile")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            ◉ My Profile
          </button>

        </nav>

        <div className="owner-sidebar-footer">
          <p>EV Charge Nepal</p>
          <p>Station Management Portal</p>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="owner-main">

        {/* TOPBAR */}
        <header className="owner-topbar">

          <div>
            <h2>Owner Dashboard</h2>
            <p>Manage your charging stations</p>
          </div>

          <div className="owner-top-user">

            {user.profilePhoto ? (
              <img src={user.profilePhoto} alt="Profile" />
            ) : (
              <div className="owner-avatar">
                {user.name?.charAt(0).toUpperCase() || "O"}
              </div>
            )}

            <strong>{user.name}</strong>

            <button onClick={onLogout}>
              Logout
            </button>

          </div>

        </header>

        <div className="owner-content">

          {/* WELCOME */}
          <section className="owner-welcome">
            <span>STATION OWNER PORTAL</span>

            <h1>Welcome, {user.name}! 👋</h1>

            <p>
              Manage your charging stations, monitor customer
              bookings, update slot availability and verify
              cash payments from one place.
            </p>
          </section>

          {/* OVERVIEW */}
          <div className="owner-section-heading">
            <div>
              <h2>Business Overview</h2>
              <p>Your station management summary</p>
            </div>
          </div>

          <div className="owner-stats">

            <div className="owner-stat-card">
              <div className="owner-stat-icon">⌖</div>
              <strong>{ownerStations.length}</strong>
              <p>Total Stations</p>
            </div>

            <div className="owner-stat-card">
              <div className="owner-stat-icon">▤</div>
              <strong>{ownerBookings.length}</strong>
              <p>Total Bookings</p>
            </div>

            <div className="owner-stat-card">
              <div className="owner-stat-icon">⏳</div>
              <strong>{activeBookings.length}</strong>
              <p>Active Bookings</p>
            </div>

            <div className="owner-stat-card">
              <div className="owner-stat-icon">₹</div>
              <strong>{pendingPayments.length}</strong>
              <p>Pending Cash Payments</p>
            </div>

          </div>

          {/* QUICK ACTIONS */}
          <div className="owner-section-heading">
            <div>
              <h2>Management</h2>
              <p>Manage your charging business</p>
            </div>
          </div>

          <div className="owner-action-grid">

            <div className="owner-action-card">
              <div className="owner-action-icon">📍</div>
              <h3>Manage Stations</h3>
              <p>
                Add, update and manage your EV charging stations.
              </p>
              <button onClick={onManageStations}>
                Manage Stations →
              </button>
            </div>

            <div className="owner-action-card">
              <div className="owner-action-icon">⚡</div>
              <h3>Manage Charging Slots</h3>
              <p>
                Update slot information and availability
                for your stations.
              </p>
              <button onClick={onManageSlots}>
                Manage Slots →
              </button>
            </div>

            <div className="owner-action-card">
              <div className="owner-action-icon">📋</div>
              <h3>Customer Bookings</h3>
              <p>
                Review customer reservations for your stations.
              </p>
              <button onClick={onViewBookings}>
                View Bookings →
              </button>
            </div>

          </div>

          {/* PENDING PAYMENTS */}
          <section
            className="owner-panel"
            id="owner-payments"
          >

            <div className="owner-section-heading">
              <div>
                <h2>Pending Cash Payments</h2>
                <p>
                  Review and verify cash payments for your bookings.
                </p>
              </div>

              <span className="owner-pending-badge">
                {pendingPayments.length} Pending
              </span>
            </div>

            {pendingPayments.length === 0 ? (
              <div className="owner-empty">
                <div>✓</div>
                <h3>No Pending Payments</h3>
                <p>
                  There are currently no cash payments waiting
                  for verification.
                </p>
              </div>
            ) : (
              <div className="owner-payment-list">

                {pendingPayments.map((booking) => {

                  const station = ownerStations.find(
                    (item) => item.id === booking.stationId
                  );

                  const advanceAmount =
                    booking.advanceAmount ??
                    Math.round(booking.totalAmount * 0.3);

                  return (
                    <div
                      key={booking.id}
                      className="owner-payment-item"
                    >

                      <div className="owner-payment-heading">
                        <h3>Booking #{booking.id}</h3>
                        <span>Pending Verification</span>
                      </div>

                      <div className="owner-payment-details">
                        <p>
                          <strong>Station:</strong>{" "}
                          {station?.name ?? "Unknown"}
                        </p>

                        <p>
                          <strong>Date:</strong> {booking.date}
                        </p>

                        <p>
                          <strong>Advance Amount:</strong>{" "}
                          Rs. {advanceAmount}
                        </p>

                        <p>
                          <strong>Payment Method:</strong> Cash
                        </p>

                        <p>
                          <strong>Payment Status:</strong> Pending
                        </p>
                      </div>

                      <button
                        onClick={() => onVerifyPayment(booking.id)}
                      >
                        Verify Cash Payment
                      </button>

                    </div>
                  );
                })}

              </div>
            )}

          </section>

          {/* MY STATIONS */}
          <section className="owner-panel">

            <div className="owner-section-heading">
              <div>
                <h2>My Charging Stations</h2>
                <p>Stations registered under your account</p>
              </div>

              <button onClick={onManageStations}>
                Manage All →
              </button>
            </div>

            {ownerStations.length === 0 ? (
              <div className="owner-empty">
                <div>⌖</div>
                <h3>No Stations Added Yet</h3>
                <p>
                  Add your first charging station to get started.
                </p>

                <button onClick={onManageStations}>
                  Add a Station
                </button>
              </div>
            ) : (
              <div className="owner-station-grid">

                {ownerStations.map((station) => (
                  <div
                    className="owner-station-card"
                    key={station.id}
                  >
                    <div className="owner-station-icon">⚡</div>

                    <h3>{station.name}</h3>

                    <p>Station ID: {station.id}</p>

                    <span>Registered Station</span>
                  </div>
                ))}

              </div>
            )}

          </section>

          {/* PROFILE */}
          <section
            className="owner-profile-panel"
            id="owner-profile"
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

export default OwnerDashboard;
