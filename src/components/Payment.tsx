
import { useState } from "react";
import type {
  Booking,
  Station,
  PaymentMethod,
} from "../types";
import "./Payment.css";

interface PaymentProps {
  booking: Booking;
  station: Station;
  onBack: () => void;
  onPaymentComplete: (
    bookingId: number,
    method: PaymentMethod
  ) => void;
}

const Payment = ({
  booking,
  station,
  onBack,
  onPaymentComplete,
}: PaymentProps) => {
  const [method, setMethod] =
    useState<PaymentMethod>("esewa");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Advance payment calculation
  const totalAmount = Number(booking.totalAmount);

  const advanceAmount =
    booking.advanceAmount ??
    Math.round(totalAmount * 0.30);

  const remainingAmount =
    booking.remainingAmount ??
    totalAmount - advanceAmount;

  const isPaid = booking.paymentStatus === "paid";

  const isPending =
    booking.paymentStatus === "pending" &&
    booking.paymentMethod === "cash";

  const handlePayment = () => {
    setMessage("");

    if (isPaid) {
      setMessage("Advance payment has already been recorded.");
      return;
    }

    if (isPending) {
      setMessage(
        "Your cash advance payment is pending owner verification."
      );
      return;
    }

    if (method === "esewa" || method === "khalti") {
      setMessage(
        `${method === "esewa" ? "eSewa" : "Khalti"} integration is not connected yet. Please use Cash at Station for now.`
      );
      return;
    }

    try {
      setLoading(true);

      onPaymentComplete(booking.id, method);

      setMessage(
        "Cash advance selected successfully. Please pay NPR " +
          advanceAmount.toLocaleString() +
          " at the charging station. Your booking will be confirmed after the owner verifies your payment."
      );
    } catch {
      setMessage("Unable to process your payment selection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">
      <div className="payment-card">

        <h1>EV Charge Nepal</h1>
        <h2>Advance Payment</h2>

        <div className="payment-summary">
          <h3>Booking Summary</h3>

          <p>
            <strong>Booking ID:</strong> {booking.id}
          </p>

          <p>
            <strong>Station:</strong> {station.name}
          </p>

          <p>
            <strong>City:</strong> {station.city}
          </p>

          <p>
            <strong>Address:</strong> {station.address}
          </p>

          <p>
            <strong>Date:</strong> {booking.date}
          </p>

          <p>
            <strong>Time:</strong>{" "}
            {booking.startTime} - {booking.endTime}
          </p>

          <p>
            <strong>Charging Speed:</strong>{" "}
            {booking.chargingType}
          </p>

          <p>
            <strong>Connector Type:</strong>{" "}
            {booking.connectorType ?? "Not recorded"}
          </p>

          <hr />

          <p>
            <strong>Total Estimated Cost:</strong>{" "}
            NPR {totalAmount.toLocaleString()}
          </p>

          <p>
            <strong>Advance Payment (30%):</strong>{" "}
            NPR {advanceAmount.toLocaleString()}
          </p>

          <p>
            <strong>Remaining Amount (70%):</strong>{" "}
            NPR {remainingAmount.toLocaleString()}
          </p>

          <h3>
            Advance Amount: NPR{" "}
            {advanceAmount.toLocaleString()}
          </h3>

          <p>
            <strong>Payment Status:</strong>{" "}
            {booking.paymentStatus.toUpperCase()}
          </p>

          {isPending && (
            <p className="payment-message">
              Your cash payment is waiting for owner verification.
            </p>
          )}

          {isPaid && (
            <p className="payment-message">
              Your advance payment has been recorded.
            </p>
          )}
        </div>

        <h3>Select Payment Method</h3>

        <div className="payment-options">
          <label>
            <input
              type="radio"
              name="payment"
              value="esewa"
              checked={method === "esewa"}
              disabled={isPaid || isPending}
              onChange={() => {
                setMethod("esewa");
                setMessage("");
              }}
            />
            eSewa
            <small>Online payment integration pending</small>
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="khalti"
              checked={method === "khalti"}
              disabled={isPaid || isPending}
              onChange={() => {
                setMethod("khalti");
                setMessage("");
              }}
            />
            Khalti
            <small>Online payment integration pending</small>
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={method === "cash"}
              disabled={isPaid || isPending}
              onChange={() => {
                setMethod("cash");
                setMessage("");
              }}
            />
            Cash at Station
            <small>Pay advance at the charging station</small>
          </label>
        </div>

        {message && (
          <p className="payment-message">
            {message}
          </p>
        )}

        <div className="payment-buttons">
          <button
            type="button"
            onClick={onBack}
            className="back-button"
          >
            Back
          </button>

          <button
            type="button"
            onClick={handlePayment}
            disabled={loading || isPaid || isPending}
            className="pay-button"
          >
            {loading
              ? "Please wait..."
              : isPaid
                ? "Payment Completed"
                : isPending
                  ? "Verification Pending"
                  : method === "cash"
                    ? "Confirm Cash Advance"
                    : "Pay Advance"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Payment;
