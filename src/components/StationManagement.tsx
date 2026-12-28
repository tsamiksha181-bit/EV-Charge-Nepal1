
import { useState } from "react";
import type { User, Station, ChargerType, ChargingSpeed } from "../types";
import "./StationManagement.css";

interface Props {
  stations: Station[];
  user: User;
  onBack: () => void;
  onUpdateStations: (updatedStations: Station[]) => void;
}

const connectorOptions: ChargerType[] = [
  "AC Type 2",
  "CCS2",
  "CHAdeMO",
  "GB/T",
];

function StationManagement({
  stations,
  user,
  onBack,
  onUpdateStations,
}: Props) {
  const [stationList, setStationList] = useState<Station[]>(stations);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    city: "",
    province: "",
    address: "",
    price: 15,
    chargingType: "Fast Charging" as ChargingSpeed,
    chargerTypes: ["AC Type 2"] as ChargerType[],
    totalSlots: 5,
    availableSlots: 5,
    status: "active" as "active" | "inactive",
  });

  const ownerStations = stationList.filter(
    (station) => station.ownerId === user.id
  );

  const resetForm = () => {
    setForm({
      name: "",
      city: "",
      province: "",
      address: "",
      price: 15,
      chargingType: "Fast Charging",
      chargerTypes: ["AC Type 2"],
      totalSlots: 5,
      availableSlots: 5,
      status: "active",
    });

    setEditingId(null);
  };

  const updateForm = (field: string, value: string | number) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const toggleConnector = (connector: ChargerType) => {
    setForm((previous) => ({
      ...previous,
      chargerTypes: previous.chargerTypes.includes(connector)
        ? previous.chargerTypes.filter((item) => item !== connector)
        : [...previous.chargerTypes, connector],
    }));
  };

  const handleEdit = (station: Station) => {
    setEditingId(station.id);

    setForm({
      name: station.name,
      city: station.city,
      province: station.province,
      address: station.address,
      price: station.price,
      chargingType: station.chargingType,
      chargerTypes: station.chargerTypes ?? [],
      totalSlots: station.totalSlots,
      availableSlots: station.availableSlots,
      status: station.status,
    });

    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (stationId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this station?"
    );

    if (!confirmed) return;

    const updated = stationList.filter(
      (station) =>
        station.id !== stationId || station.ownerId !== user.id
    );

    setStationList(updated);
    onUpdateStations(updated);
    setMessage("Station deleted successfully!");

    if (editingId === stationId) {
      resetForm();
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (
      !form.name.trim() ||
      !form.city.trim() ||
      !form.province.trim() ||
      !form.address.trim()
    ) {
      setMessage("Please complete all station details.");
      return;
    }

    if (form.price <= 0) {
      setMessage("Price must be greater than zero.");
      return;
    }

    if (
      form.totalSlots < 1 ||
      form.availableSlots < 0 ||
      form.availableSlots > form.totalSlots
    ) {
      setMessage("Please enter valid slot numbers.");
      return;
    }

    if (form.chargerTypes.length === 0) {
      setMessage("Please select at least one connector type.");
      return;
    }

    let updated: Station[];

    if (editingId !== null) {
      updated = stationList.map((station) =>
        station.id === editingId && station.ownerId === user.id
          ? {
              ...station,
              ...form,
            }
          : station
      );
    } else {
      const newStation: Station = {
        id: Date.now(),
        ...form,
        ownerId: user.id,
      };

      updated = [...stationList, newStation];
    }

    setStationList(updated);
    onUpdateStations(updated);

    setMessage(
      editingId !== null
        ? "Station updated successfully!"
        : "Station added successfully!"
    );

    resetForm();
  };

  return (
    <div className="station-management-page">
      <div className="station-management-header">
        <div>
          <h2>Station Management</h2>
          <p>Add, edit and manage your EV charging stations.</p>
        </div>

        <button onClick={onBack}>Back to Dashboard</button>
      </div>

      {message && (
        <p className="station-management-message">{message}</p>
      )}

      <section className="station-form-card">
        <h3>
          {editingId !== null ? "Edit Station" : "Add New Station"}
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="station-form-grid">
            <label>
              Station Name
              <input
                type="text"
                value={form.name}
                onChange={(event) =>
                  updateForm("name", event.target.value)
                }
                required
              />
            </label>

            <label>
              City
              <input
                type="text"
                value={form.city}
                onChange={(event) =>
                  updateForm("city", event.target.value)
                }
                required
              />
            </label>

            <label>
              Province
              <input
                type="text"
                value={form.province}
                onChange={(event) =>
                  updateForm("province", event.target.value)
                }
                required
              />
            </label>

            <label>
              Address
              <input
                type="text"
                value={form.address}
                onChange={(event) =>
                  updateForm("address", event.target.value)
                }
                required
              />
            </label>

            <label>
              Price per Unit (NPR)
              <input
                type="number"
                min="1"
                value={form.price}
                onChange={(event) =>
                  updateForm("price", Number(event.target.value))
                }
                required
              />
            </label>

            <label>
              Charging Speed
              <select
                value={form.chargingType}
                onChange={(event) =>
                  updateForm(
                    "chargingType",
                    event.target.value as ChargingSpeed
                  )
                }
              >
                <option value="Normal Charging">Normal Charging</option>
                <option value="Fast Charging">Fast Charging</option>
              </select>
            </label>

            <label>
              Total Slots
              <input
                type="number"
                min="1"
                value={form.totalSlots}
                onChange={(event) =>
                  updateForm("totalSlots", Number(event.target.value))
                }
                required
              />
            </label>

            <label>
              Available Slots
              <input
                type="number"
                min="0"
                max={form.totalSlots}
                value={form.availableSlots}
                onChange={(event) =>
                  updateForm(
                    "availableSlots",
                    Number(event.target.value)
                  )
                }
                required
              />
            </label>

            <label>
              Station Status
              <select
                value={form.status}
                onChange={(event) =>
                  updateForm(
                    "status",
                    event.target.value as "active" | "inactive"
                  )
                }
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </label>
          </div>

          <div className="connector-selection">
            <p>Supported Connector Types</p>

            {connectorOptions.map((connector) => (
              <label key={connector}>
                <input
                  type="checkbox"
                  checked={form.chargerTypes.includes(connector)}
                  onChange={() => toggleConnector(connector)}
                />
                {connector}
              </label>
            ))}
          </div>

          <div className="station-form-actions">
            <button type="submit">
              {editingId !== null ? "Update Station" : "Add Station"}
            </button>

            {editingId !== null && (
              <button type="button" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="managed-stations">
        <h3>Your Charging Stations</h3>

        {ownerStations.length === 0 ? (
          <p>You have not added any stations yet.</p>
        ) : (
          <div className="managed-station-grid">
            {ownerStations.map((station) => (
              <div className="managed-station-card" key={station.id}>
                <h4>{station.name}</h4>

                <p>{station.address}, {station.city}</p>
                <p>Province: {station.province}</p>
                <p>Price: NPR {station.price}</p>
                <p>Charging: {station.chargingType}</p>
                <p>
                  Connectors: {station.chargerTypes?.join(", ") || "Not specified"}
                </p>
                <p>
                  Slots: {station.availableSlots}/{station.totalSlots} available
                </p>
                <p>Status: {station.status}</p>

                <div className="managed-station-actions">
                  <button onClick={() => handleEdit(station)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(station.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default StationManagement;
