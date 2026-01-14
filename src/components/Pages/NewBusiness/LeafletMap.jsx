import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import "leaflet.markercluster";
import "./LeafletMap.css";

const LeafletMap = ({ locations }) => {
  const mapRef = useRef(null);
  const leafletMapRef = useRef(null);
  const markerClusterGroupRef = useRef(null);

  useEffect(() => {
    // 1️⃣ Initialize map only once (Default: Chennai)
    if (!leafletMapRef.current) {
      leafletMapRef.current = L.map(mapRef.current).setView(
        [13.0827, 80.2707], // Chennai
        12
      );

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(leafletMapRef.current);

      markerClusterGroupRef.current = L.markerClusterGroup();
      leafletMapRef.current.addLayer(markerClusterGroupRef.current);
    }

    // 2️⃣ Update markers when locations change
    if (locations && locations.length > 0) {
      markerClusterGroupRef.current.clearLayers();

      // Custom marker icon
      const customIcon = L.divIcon({
        html: `<div class="custom-marker">📍</div>`,
        className: "custom-div-icon",
        iconSize: [48, 48],
        iconAnchor: [24, 48],
        popupAnchor: [0, -48],
      });

      // Add markers safely
      locations.forEach(({ lat, lon, name }) => {
        if (!isNaN(lat) && !isNaN(lon)) {
          const marker = L.marker([lat, lon], { icon: customIcon }).bindPopup(`
            <div class="popup-content">
              <h2>${name}</h2>
              <p>Click below to view more details.</p>
              <button onclick="alert('More details about ${name}')">
                View Details
              </button>
            </div>
          `);
          markerClusterGroupRef.current.addLayer(marker);
        }
      });

      // 3️⃣ Fit map only to VALID bounds
      const validBounds = locations
        .filter(loc => !isNaN(loc.lat) && !isNaN(loc.lon))
        .map(loc => [loc.lat, loc.lon]);

      if (validBounds.length > 0) {
        leafletMapRef.current.fitBounds(validBounds, {
          padding: [40, 40],
        });
      }
    }
  }, [locations]);

  return <div ref={mapRef} className="leaflet-map-container"></div>;
};

export default LeafletMap;
