
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const stationIcon = L.icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const locations = [
  { name: "Kathmandu", position: [27.7172, 85.324] as [number, number] },
  { name: "Pokhara", position: [28.2096, 83.9856] as [number, number] },
  { name: "Butwal", position: [27.7006, 83.4484] as [number, number] },
  { name: "Bharatpur", position: [27.6833, 84.4333] as [number, number] },
  { name: "Biratnagar", position: [26.4525, 87.2718] as [number, number] },
  { name: "Nepalgunj", position: [28.05, 81.6167] as [number, number] },
  { name: "Dhangadhi", position: [28.695, 80.593] as [number, number] },
  { name: "Janakpur", position: [26.7288, 85.9263] as [number, number] },
];

function MapView() {
  return (
    <div className="map-container">
      <MapContainer
        center={[28.2, 84.0]}
        zoom={7}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {locations.map((location) => (
          <Marker
            key={location.name}
            position={location.position}
            icon={stationIcon}
          >
            <Popup>
              <strong>{location.name}</strong>
              <br />
              Example charging-station area
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;