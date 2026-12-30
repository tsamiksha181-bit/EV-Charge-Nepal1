import { useMemo, useState } from "react";
import type { Station, Booking } from "../types";
import "./AdminManagement.css";

type AdminSection = "users" | "stations" | "reservations";

interface AdminManagementProps {
  stations: Station[];
  bookings: Booking[];
  section: AdminSection;
  onBack: () => void;
}

function AdminManagement({
  stations,
  bookings,
  section,
  onBack,
}: AdminManagementProps) {
  const [search, setSearch] = useState("");

  const filteredStations = useMemo(() => {
    return stations.filter((station) => {
      const searchText = search.toLowerCase();

      return (
        station.name.toLowerCase().includes(searchText) ||
        station.city.toLowerCase().includes(searchText) ||
        station.address.toLowerCase().includes(searchText)
      );
    });
  }, [stations, search]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const station = stations.find(
        (item) => item.id === booking.stationId
      );

      const searchText = search.toLowerCase();

      return (
        String(booking.id).includes(searchText) ||
        String(booking.userId).includes(searchText) ||
        (station?.name.toLowerCase().includes(searchText) ?? false)
      );
    });
  }, [bookings, stations, search]);

  const getStationName = (stationId: number) => {
    return (
      stations.find((station) => station.id === stationId)?.name ??
      "Unknown Station"
    );
  };

  const getStatusClass = (status: string) => {
    return status.toLowerCase();
  };

  const sectionTitle = {
    users: "User Management",
    stations: "Station Management",
    reservations: "Reservation Management",
  };

  return (
    <div className="admin-management-page">
      <div className="admin-management-header">
        <div>
          <button className="admin-back-btn" onClick={onBack}>
            ← Back to Dashboard
          </button>

          <h1>{sectionTitle[section]}</h1>

          <p>
            Manage and monitor EV Charge Nepal system information.
          </p>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="admin-management-stats">
        <div className="management-stat-card">
          <span className="management-stat-icon">👥</span>
          <div>
            <h3>Registered Users</h3>
            <strong>{new Set(bookings.map((b) => b.userId)).size}</strong>
            <small>Users with reservations</small>
          </div>
        </div>

        <div className="management-stat-card">
          <span className="management-stat-icon">⚡</span>
          <div>
            <h3>Total Stations</h3>
            <strong>{stations.length}</strong>
            <small>Charging stations</small>
          </div>
        </div>

        <div className="management-stat-card">
          <span className="management-stat-icon">📅</span>
          <div>
            <h3>Total Reservations</h3>
            <strong>{bookings.length}</strong>
            <small>All booking records</small>
          </div>
        </div>
      </div>

      {/* USERS SECTION */}
      {section === "users" && (
        <div className="management-content">
          <div className="management-title-row">
            <div>
              <h2>User Overview</h2>
              <p>Overview of users who have made reservations.</p>
            </div>
          </div>

          <div className="management-info">
            <span>👤</span>
            <div>
              <h3>User information</h3>
              <p>
                This page currently shows unique customer IDs from
                reservation records. To display every registered
                customer's name, email, and role, connect the users
                list from your backend.
              </p>
            </div>
          </div>

          <div className="management-table-wrapper">
            <table className="management-table">
              <thead>
                <tr>
                  <th>Customer ID</th>
                  <th>Total Reservations</th>
                </tr>
              </thead>

              <tbody>
                {Array.from(
                  new Set(bookings.map((booking) => booking.userId))
                ).map((userId) => (
                  <tr key={userId}>
                    <td>Customer #{userId}</td>
                    <td>
                      {
                        bookings.filter(
                          (booking) => booking.userId === userId
                        ).length
                      }
                    </td>
                  </tr>
                ))}

                {bookings.length === 0 && (
                  <tr>
                    <td colSpan={2} className="management-empty">
                      No customer reservation records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* STATIONS SECTION */}
      {section === "stations" && (
        <div className="management-content">
          <div className="management-title-row">
            <div>
              <h2>All Charging Stations</h2>
              <p>View charging station details and availability.</p>
            </div>

            <span className="management-count">
              {stations.length} Stations
            </span>
          </div>

          <input
            type="text"
            className="management-search"
            placeholder="Search by station name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="management-table-wrapper">
            <table className="management-table">
              <thead>
                <tr>
                  <th>Station Name</th>
                  <th>Location</th>
                  <th>Charging Type</th>
                  <th>Price</th>
                  <th>Available Slots</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredStations.map((station) => (
                  <tr key={station.id}>
                    <td>
                      <strong>{station.name}</strong>
                    </td>
                    <td>
                      {station.city}, {station.province}
                    </td>
                    <td>{station.chargingType}</td>
                    <td>Rs. {station.price}</td>
                    <td>
                      {station.availableSlots}/{station.totalSlots}
                    </td>
                    <td>
                      <span
                        className={`management-status ${getStatusClass(
                          station.status
                        )}`}
                      >
                        {station.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredStations.length === 0 && (
                  <tr>
                    <td colSpan={6} className="management-empty">
                      No charging stations found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* RESERVATIONS SECTION */}
      {section === "reservations" && (
        <div className="management-content">
          <div className="management-title-row">
            <div>
              <h2>All Reservations</h2>
              <p>Monitor customer charging slot reservations.</p>
            </div>

            <span className="management-count">
              {bookings.length} Reservations
            </span>
          </div>

          <input
            type="text"
            className="management-search"
            placeholder="Search by booking ID, customer ID or station..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="management-table-wrapper">
            <table className="management-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer ID</th>
                  <th>Station</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>#{booking.id}</td>
                    <td>#{booking.userId}</td>
                    <td>{getStationName(booking.stationId)}</td>
                    <td>{booking.date}</td>
                    <td>
                      {booking.startTime} - {booking.endTime}
                    </td>
                    <td>Rs. {booking.totalAmount}</td>
                    <td>
                      <span
                        className={`management-status ${getStatusClass(
                          booking.paymentStatus
                        )}`}
                      >
                        {booking.paymentStatus}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`management-status ${getStatusClass(
                          booking.status
                        )}`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredBookings.length === 0 && (
                  <tr>
                    <td colSpan={8} className="management-empty">
                      No reservations found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminManagement;