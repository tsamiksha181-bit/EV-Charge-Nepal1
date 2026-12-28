
import { useState } from "react";
import type { User, Station } from "../types";
import "./SlotManagement.css";

interface Props {
  user: User;
  stations: Station[];
  onBack: () => void;
  onSaveSlots: (updatedStations: Station[]) => void;
}

function SlotManagement({
  user,
  stations,
  onBack,
  onSaveSlots,
}: Props) {
  const [updatedStations, setUpdatedStations] =
    useState<Station[]>(stations);

  const [message, setMessage] = useState("");

  // Only show stations belonging to the logged-in owner
  const ownerStations = updatedStations.filter(
    (station) => station.ownerId === user.id
  );

  // Update total slots
  const handleTotalSlotsChange = (
    stationId: number,
    value: number
  ) => {
    const total = Math.max(0, value);

    setUpdatedStations((previous) =>
      previous.map((station) => {
        if (station.id !== stationId) return station;

        const available = Math.min(
          station.availableSlots,
          total
        );

        return {
          ...station,
          totalSlots: total,
          availableSlots: available,
        };
      })
    );

    setMessage("");
  };

  // Update available slots
  const handleAvailableSlotsChange = (
    stationId: number,
    value: number
  ) => {
    setUpdatedStations((previous) =>
      previous.map((station) => {
        if (station.id !== stationId) return station;

        const available = Math.max(
          0,
          Math.min(value, station.totalSlots)
        );

        return {
          ...station,
          availableSlots: available,
        };
      })
    );

    setMessage("");
  };

  // Save slot changes
  const handleSave = () => {
    const invalidStation = ownerStations.find(
      (station) =>
        station.totalSlots < 0 ||
        station.availableSlots < 0 ||
        station.availableSlots > station.totalSlots
    );

    if (invalidStation) {
      setMessage("Please enter valid slot information.");
      return;
    }

    onSaveSlots(updatedStations);
    setMessage("Slot information updated successfully!");
  };

  return (
    <div className="slot-management-page">
      <div className="slot-management-header">
        <div>
          <h2>Slot Management</h2>
          <p>Manage charging slot availability for your stations.</p>
        </div>

        <button
          className="slot-back-button"
          onClick={onBack}
        >
          Back to Dashboard
        </button>
      </div>

      {message && (
        <p className="slot-message">{message}</p>
      )}

      {ownerStations.length === 0 ? (
        <div className="no-stations">
          <h3>No Stations Found</h3>
          <p>
            You have not added any charging stations yet.
            Add a station first to manage its slots.
          </p>
        </div>
      ) : (
        <>
          <div className="slot-summary">
            <div className="slot-summary-card">
              <h3>{ownerStations.length}</h3>
              <p>Your Stations</p>
            </div>

            <div className="slot-summary-card">
              <h3>
                {ownerStations.reduce(
                  (sum, station) => sum + station.totalSlots,
                  0
                )}
              </h3>
              <p>Total Slots</p>
            </div>

            <div className="slot-summary-card">
              <h3>
                {ownerStations.reduce(
                  (sum, station) => sum + station.availableSlots,
                  0
                )}
              </h3>
              <p>Available Slots</p>
            </div>
          </div>

          <div className="slot-station-list">
            {ownerStations.map((station) => (
              <div
                className="slot-station-card"
                key={station.id}
              >
                <div className="slot-station-info">
                  <h3>{station.name}</h3>

                  <p>
                    <strong>Location:</strong>{" "}
                    {station.address}, {station.city}
                  </p>

                  <p>
                    <strong>Charging Speed:</strong>{" "}
                    {station.chargingType}
                  </p>

                  <p>
                    <strong>Connectors:</strong>{" "}
                    {station.chargerTypes?.join(", ") ||
                      "Not specified"}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    {station.status}
                  </p>
                </div>

                <div className="slot-input-group">
                  <div className="slot-input">
                    <label htmlFor={`total-${station.id}`}>
                      Total Slots
                    </label>

                    <input
                      id={`total-${station.id}`}
                      type="number"
                      min="0"
                      step="1"
                      value={station.totalSlots}
                      onChange={(event) =>
                        handleTotalSlotsChange(
                          station.id,
                          Number(event.target.value)
                        )
                      }
                    />
                  </div>

                  <div className="slot-input">
                    <label htmlFor={`available-${station.id}`}>
                      Available Slots
                    </label>

                    <input
                      id={`available-${station.id}`}
                      type="number"
                      min="0"
                      max={station.totalSlots}
                      step="1"
                      value={station.availableSlots}
                      onChange={(event) =>
                        handleAvailableSlotsChange(
                          station.id,
                          Number(event.target.value)
                        )
                      }
                    />
                  </div>
                </div>

                <div className="slot-availability">
                  <span>
                    {station.availableSlots} of{" "}
                    {station.totalSlots} slots available
                  </span>

                  <div className="slot-progress">
                    <div
                      className="slot-progress-fill"
                      style={{
                        width:
                          station.totalSlots > 0
                            ? `${
                                (station.availableSlots /
                                  station.totalSlots) *
                                100
                              }%`
                            : "0%",
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="slot-actions">
            <button
              className="slot-save-button"
              onClick={handleSave}
            >
              Save Changes
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default SlotManagement;
