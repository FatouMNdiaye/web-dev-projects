import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { apiRequest } from "../utils/api";
import "../styles/map.css";

// This helps place reports on the map based on common Dakar-area names.
// If a place is unknown, we show it in the list but without a marker.
const placeCoordinates = {
  "keur massar": [14.784, -17.315],
  pikine: [14.755, -17.395],
  guediawaye: [14.776, -17.395],
  "guédiawaye": [14.776, -17.395],
  mbao: [14.735, -17.335],
  rufisque: [14.716, -17.273],
  dalifort: [14.738, -17.425],
  dakar: [14.7167, -17.4677],
  thiaroye: [14.742, -17.377],
  yeumbeul: [14.77, -17.35],
  parcelles: [14.759, -17.441],
  "medina gounass": [14.765, -17.375],
};

function getCoordinates(report) {
  // Use saved coordinates if they exist
  if (report.latitude && report.longitude) {
    return [Number(report.latitude), Number(report.longitude)];
  }

  // Try to match the place name
  const key = (report.place || "").toLowerCase().trim();
  if (placeCoordinates[key]) {
    return placeCoordinates[key];
  }

  // Try partial match (example: "Keur Massar, Dakar")
  const foundKey = Object.keys(placeCoordinates).find((name) => key.includes(name));
  if (foundKey) {
    return placeCoordinates[foundKey];
  }

  return null;
}

function Map() {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  //mapRef is the place where we display the map, while mapInstanceRef refers to the map itself."

  const [reports, setReports] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load validated reports from the backend
  useEffect(() => {
    async function loadReports() {
      try {
        const data = await apiRequest("/api/reports/public");
        setReports(data);
        if (data.length > 0) {
          setSelected(data[0]);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadReports();
  }, []);

  // Create the map and markers
  useEffect(() => {
    // If the map was already created, remove it first 
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    if (!mapRef.current) {
      return;
    }

    const map = L.map(mapRef.current).setView([14.75, -17.35], 11);
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
    }).addTo(map);

    reports.forEach((report) => {
      const coords = getCoordinates(report);
      if (!coords) {
        return;
      }

      const marker = L.circleMarker(coords, {
        radius: 9,
        color: "#ffffff",
        weight: 2,
        fillColor:
          report.severity === "High"
            ? "#e74c3c"
            : report.severity === "Moderate"
            ? "#f39c12"
            : "#22966d",
        fillOpacity: 1,
      }).addTo(map);

      marker.on("click", () => {
        setSelected(report);
      });
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [reports]);

  return (
    <>
      <div className="demo-bar">
        <div className="demo-inner">
          <strong>COMMUNITY MAP</strong>
          <span>Only reports validated by an admin appear on this map.</span>
        </div>
      </div>

      <main className="container">
        <section className="page-intro">
          <p className="eyebrow">FLOOD MONITORING</p>
          <h1>Flood Map</h1>
          <p className="lead">
            Explore validated flood reports shared by the community. Select a
            marker to see the details.
          </p>
        </section>

        {loading && <p>Loading reports...</p>}
        {error && <p className="error">{error}</p>}

        <section className="layout">
          <div className="map-area">
            <div id="map" ref={mapRef}></div>
          </div>

          <div className="obs">
            <p className="eyebrow">SELECTED OBSERVATION</p>

            {selected ? (
              <>
                <h2>{selected.place}</h2>
                <p>
                  <strong>Severity:</strong> {selected.severity}
                </p>
                <p>
                  <strong>Date:</strong> {selected.date} at {selected.time}
                </p>
                <p>{selected.description}</p>
                {selected.landmark && (
                  <p>
                    <strong>Landmark:</strong> {selected.landmark}
                  </p>
                )}
                <p>
                  <strong>Status:</strong> {selected.status}
                </p>
              </>
            ) : (
              <p>No validated reports yet. Reports will appear here after admin validation.</p>
            )}

            <Link to="/report" className="btn">
              Report a flood
            </Link>
          </div>
        </section>

        <section style={{ marginTop: "24px" }}>
          <h2>Validated reports</h2>
          {reports.length === 0 && !loading ? (
            <p>No validated reports yet.</p>
          ) : (
            <ul>
              {reports.map((report) => (
                <li key={report.id} style={{ marginBottom: "8px" }}>
                  <button
                    className="link-action"
                    onClick={() => setSelected(report)}
                  >
                    {report.place} - {report.severity} ({report.date})
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}

export default Map;
