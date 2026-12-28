
import type { User, Booking, Station } from "../types";

interface Props {
  user: User;
  bookings: Booking[];
  stations: Station[];
  onLogout: () => void;
  onManageStations: () => void;
  onManageSlots: () => void;
  onViewBookings: () => void;
  onVerifyPayment: (bookingId: number) => void;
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
}: Props) => {
  const ownerStations = stations.filter(
    (station) => station.ownerId === user.id
  );

  const pendingPayments = bookings.filter((booking) => {
    const station = stations.find(
      (item) => item.id === booking.stationId
    );

    return (
      station?.ownerId === user.id &&
      booking.paymentMethod === "cash" &&
      booking.paymentStatus === "pending" &&
      booking.status !== "cancelled"
    );
  });

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <h2>EV Charge Nepal</h2>
        <button onClick={onLogout}>Logout</button>
      </nav>

      <div className="dashboard-content">
        <h1>Welcome, {user.name}!</h1>
        <p>Station Owner Dashboard</p>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>Manage Stations</h3>
            <p>Add, update and manage your charging stations.</p>
            <button onClick={onManageStations}>
              Manage Stations
            </button>
          </div>

          <div className="dashboard-card">
            <h3>Manage Charging Slots</h3>
            <p>Update charging slot availability.</p>
            <button onClick={onManageSlots}>
              Manage Slots
            </button>
          </div>

          <div className="dashboard-card">
            <h3>Customer Bookings</h3>
            <p>View customer reservations.</p>
            <button onClick={onViewBookings}>
              View Bookings
            </button>
          </div>
        </div>

        <section className="dashboard-card">
          <h2>Pending Cash Payments</h2>

          {pendingPayments.length === 0 ? (
            <p>No pending cash payments.</p>
          ) : (
            pendingPayments.map((booking) => {
              const station = stations.find(
                (item) => item.id === booking.stationId
              );

              const advanceAmount =
                booking.advanceAmount ??
                Math.round(booking.totalAmount * 0.3);

              return (
                <div key={booking.id} className="payment-item">
                  <h3>Booking #{booking.id}</h3>
                  <p>
                    Station: {station?.name ?? "Unknown"}
                  </p>
                  <p>
                    Date: {booking.date}
                  </p>
                  <p>
                    Advance Amount: Rs. {advanceAmount}
                  </p>
                  <p>Payment Method: Cash</p>
                  <p>Payment Status: Pending</p>

                  <button
                    onClick={() =>
                      onVerifyPayment(booking.id)
                    }
                  >
                    Verify Cash Payment
                  </button>
                </div>
              );
            })
          )}
        </section>

        <section className="dashboard-card">
          <h2>My Stations</h2>
          <p>Total Stations: {ownerStations.length}</p>
        </section>
      </div>
    </div>
  );
};

export default OwnerDashboard;
