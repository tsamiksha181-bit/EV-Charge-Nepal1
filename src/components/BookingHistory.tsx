
import { useMemo, useState } from "react";
import type { Booking, Station } from "../types";
import "./BookingHistory.css";

interface Props {
  bookings: Booking[];
  stations: Station[];
  onBack: () => void;
  onCancelBooking: (bookingId: number) => void;
}

function BookingHistory({
  bookings,
  stations,
  onBack,
  onCancelBooking,
}: Props) {
  const [filter, setFilter] = useState("all");

  const filteredBookings = useMemo(() => {
    return [...bookings]
      .filter((booking) =>
        filter === "all" ? true : booking.status === filter
      )
      .sort((a, b) => b.id - a.id);
  }, [bookings, filter]);

  const getStation = (stationId: number) =>
    stations.find((station) => station.id === stationId);

  const getDuration = (booking: Booking) => {
    if (
      typeof booking.duration === "number" &&
      booking.duration > 0
    ) {
      return booking.duration;
    }

    const [startHour, startMinute] =
      booking.startTime.split(":").map(Number);

    const [endHour, endMinute] =
      booking.endTime.split(":").map(Number);

    if (
      [startHour, startMinute, endHour, endMinute].some(
        Number.isNaN
      )
    ) {
      return null;
    }

    let minutes =
      endHour * 60 +
      endMinute -
      (startHour * 60 + startMinute);

    if (minutes < 0) minutes += 24 * 60;

    return minutes / 60;
  };

  const formatStatus = (value: string) =>
    value.charAt(0).toUpperCase() + value.slice(1);

  const formatMoney = (amount: number) =>
    `NPR ${amount.toLocaleString("en-IN")}`;

  return (
    <div className="booking-history-page">
      <div className="booking-history-container">

        <button
          className="back-btn"
          type="button"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

        <h1>My Booking History</h1>

        <p>
          View and manage your EV charging reservations.
        </p>

        <div className="booking-filter">
          <label htmlFor="booking-filter">
            Filter bookings:
          </label>

          <select
            id="booking-filter"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="all">All Bookings</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="empty-bookings">
            <h2>No bookings found</h2>
            <p>Your reservations will appear here.</p>
          </div>
        ) : (
          <div className="booking-list">
            {filteredBookings.map((booking) => {
              const station = getStation(booking.stationId);
              const duration = getDuration(booking);

              const advanceAmount =
                booking.advanceAmount ??
                Math.round(booking.totalAmount * 0.30);

              const remainingAmount =
                booking.remainingAmount ??
                booking.totalAmount - advanceAmount;

              const canCancel =
                booking.status === "pending" ||
                booking.status === "confirmed";

              return (
                <div className="booking-card" key={booking.id}>

                  <div className="booking-card-header">
                    <h2>
                      {station?.name ?? "Unknown Station"}
                    </h2>

                    <span className={`status ${booking.status}`}>
                      {formatStatus(booking.status)}
                    </span>
                  </div>

                  <p>
                    <strong>Booking ID:</strong> {booking.id}
                  </p>

                  <p>
                    <strong>Location:</strong>{" "}
                    {station?.address ?? "Not available"}
                  </p>

                  <p>
                    <strong>Date:</strong> {booking.date}
                  </p>

                  <p>
                    <strong>Time:</strong>{" "}
                    {booking.startTime} – {booking.endTime}
                  </p>

                  <p>
                    <strong>Charging Speed:</strong>{" "}
                    {booking.chargingType}
                  </p>

                  <p>
                    <strong>Connector Type:</strong>{" "}
                    {booking.connectorType ?? "Not recorded"}
                  </p>

                  <p>
                    <strong>Duration:</strong>{" "}
                    {duration !== null
                      ? `${duration} hour(s)`
                      : "Not available"}
                  </p>

                  <hr />

                  <h3>Payment Details</h3>

                  <p>
                    <strong>Total Estimated Cost:</strong>{" "}
                    {formatMoney(booking.totalAmount)}
                  </p>

                  <p>
                    <strong>Advance Payment (30%):</strong>{" "}
                    {formatMoney(advanceAmount)}
                  </p>

                  <p>
                    <strong>Remaining Amount (70%):</strong>{" "}
                    {formatMoney(remainingAmount)}
                  </p>

                  <p>
                    <strong>Payment Method:</strong>{" "}
                    {booking.paymentMethod
                      ? formatStatus(booking.paymentMethod)
                      : "Not selected"}
                  </p>

                  <p>
                    <strong>Payment Status:</strong>{" "}
                    {formatStatus(booking.paymentStatus)}
                  </p>

                  {booking.refundStatus &&
                    booking.refundStatus !== "not_applicable" && (
                      <>
                        <p>
                          <strong>Refund Status:</strong>{" "}
                          {formatStatus(booking.refundStatus)}
                        </p>

                        {booking.refundAmount !== undefined && (
                          <p>
                            <strong>Refund Amount:</strong>{" "}
                            {formatMoney(booking.refundAmount)}
                          </p>
                        )}
                      </>
                    )}

                  {canCancel && (
                    <button
                      className="cancel-booking-btn"
                      type="button"
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure you want to cancel this booking?"
                          )
                        ) {
                          onCancelBooking(booking.id);
                        }
                      }}
                    >
                      Cancel Booking
                    </button>
                  )}

                  {booking.status === "cancelled" && (
                    <p className="cancelled-message">
                      This booking has been cancelled.
                    </p>
                  )}

                  {booking.status === "completed" && (
                    <p>
                      This booking has been completed.
                    </p>
                  )}

                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

export default BookingHistory;
