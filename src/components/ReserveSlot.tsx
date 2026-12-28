
import { useMemo, useState, type FormEvent } from "react";
import type {
  Station,
  User,
  Booking,
  ChargerType,
} from "../types";

interface Props {
  user: User;
  stations: Station[];
  onBack: () => void;
  onBookingCreated: (booking: Booking) => void;
}

const API_URL = "http://localhost:5000/api/bookings";

const ReserveSlot = ({
  user,
  stations,
  onBack,
  onBookingCreated,
}: Props) => {
  const [stationId, setStationId] = useState("");
  const [connectorType, setConnectorType] =
    useState<ChargerType | "">("");

  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [duration, setDuration] = useState("1");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const selectedStation = stations.find(
    (station) => station.id === Number(stationId)
  );

  const availableConnectors =
    selectedStation?.chargerTypes ?? [];

  const totalAmount = useMemo(() => {
    if (!selectedStation) return 0;

    return selectedStation.price * Number(duration);
  }, [selectedStation, duration]);

  const minimumDate = new Date().toLocaleDateString("en-CA");

  const handleStationChange = (value: string) => {
    setStationId(value);
    setConnectorType("");
    setMessage("");
  };

  const handleBooking = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setMessage("");

    if (!selectedStation) {
      setMessage("Please select a charging station.");
      return;
    }

    if (selectedStation.status !== "active") {
      setMessage("This station is currently unavailable.");
      return;
    }

    if (selectedStation.availableSlots <= 0) {
      setMessage("No charging slots are currently available.");
      return;
    }

    if (!connectorType) {
      setMessage("Please select a compatible connector type.");
      return;
    }

    if (!availableConnectors.includes(connectorType)) {
      setMessage(
        "This connector is not available at this station."
      );
      return;
    }

    if (!date || !startTime) {
      setMessage("Please select a date and start time.");
      return;
    }

    if (date < minimumDate) {
      setMessage("Please select today or a future date.");
      return;
    }

    const start = new Date(`${date}T${startTime}:00`);

    if (
      Number.isNaN(start.getTime()) ||
      start <= new Date()
    ) {
      setMessage("Please select a future start time.");
      return;
    }

    const selectedDuration = Number(duration);

    if (
      !Number.isFinite(selectedDuration) ||
      selectedDuration < 1 ||
      selectedDuration > 4
    ) {
      setMessage("Please select a valid charging duration.");
      return;
    }

    const end = new Date(
      start.getTime() +
        selectedDuration * 60 * 60 * 1000
    );

    const endTime = `${String(end.getHours()).padStart(
      2,
      "0"
    )}:${String(end.getMinutes()).padStart(2, "0")}`;

    try {
      setLoading(true);

      const token = localStorage.getItem("evToken");

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          stationId: selectedStation.id,
          date,
          startTime,
          endTime,

          // Charging speed comes from the selected station.
          chargingType: selectedStation.chargingType,

          // Customer selects a compatible connector.
          connectorType,

          duration: selectedDuration,
          totalAmount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Booking failed."
        );
      }

      if (!data.booking) {
        throw new Error(
          "The server did not return a booking."
        );
      }

      onBookingCreated(data.booking as Booking);

      setMessage("Reservation created successfully.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to create reservation."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="reserve-page">
      <div className="reserve-card">

        <button
          className="back-home"
          type="button"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>

        <h1>Reserve a Charging Slot</h1>

        <p>
          Welcome, {user.name}. Select a station, compatible
          connector and reservation time.
        </p>

        <form onSubmit={handleBooking}>

          <label>Charging Station</label>

          <select
            value={stationId}
            onChange={(event) =>
              handleStationChange(event.target.value)
            }
            required
          >
            <option value="">Select a station</option>

            {stations
              .filter(
                (station) =>
                  station.status === "active" &&
                  station.availableSlots > 0
              )
              .map((station) => (
                <option
                  key={station.id}
                  value={station.id}
                >
                  {station.name} - {station.city}
                </option>
              ))}
          </select>

          {selectedStation && (
            <div className="selected-station">

              <h3>{selectedStation.name}</h3>

              <p>
                Location: {selectedStation.address}
              </p>

              <p>
                Province: {selectedStation.province}
              </p>

              <p>
                Available slots: {selectedStation.availableSlots}
              </p>

              <p>
                Price: NPR {selectedStation.price} per hour
              </p>

              <p>
                Charging speed: {selectedStation.chargingType}
              </p>

            </div>
          )}

          <label>Charger Connector Type</label>

          <select
            value={connectorType}
            onChange={(event) =>
              setConnectorType(
                event.target.value as ChargerType | ""
              )
            }
            required
            disabled={
              !selectedStation ||
              availableConnectors.length === 0
            }
          >
            <option value="">Select connector type</option>

            {availableConnectors.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          {selectedStation &&
            availableConnectors.length === 0 && (
              <p className="reserve-message">
                Connector information has not been added
                for this station. Please contact the
                station owner.
              </p>
            )}

          <label>Charging Speed</label>

          <input
            type="text"
            value={
              selectedStation
                ? selectedStation.chargingType
                : "Select a station first"
            }
            readOnly
          />

          <label>Reservation Date</label>

          <input
            type="date"
            value={date}
            min={minimumDate}
            onChange={(event) =>
              setDate(event.target.value)
            }
            required
          />

          <label>Start Time</label>

          <input
            type="time"
            value={startTime}
            onChange={(event) =>
              setStartTime(event.target.value)
            }
            required
          />

          <label>Charging Duration</label>

          <select
            value={duration}
            onChange={(event) =>
              setDuration(event.target.value)
            }
          >
            <option value="1">1 Hour</option>
            <option value="2">2 Hours</option>
            <option value="3">3 Hours</option>
            <option value="4">4 Hours</option>
          </select>

          <div className="booking-summary">

            <h3>Booking Summary</h3>

            <p>
              Station: {selectedStation?.name || "Not selected"}
            </p>

            <p>
              Connector: {connectorType || "Not selected"}
            </p>

            <p>
              Charging speed:{" "}
              {selectedStation?.chargingType || "Not selected"}
            </p>

            <p>Duration: {duration} hour(s)</p>

            <h2>Estimated Cost: NPR {totalAmount}</h2>

            <p>
              Payment status: Unpaid until payment is completed.
            </p>

          </div>

          {message && (
            <p className="reserve-message">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="primary-btn"
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : "Confirm Reservation"}
          </button>

        </form>
      </div>
    </section>
  );
};

export default ReserveSlot;
