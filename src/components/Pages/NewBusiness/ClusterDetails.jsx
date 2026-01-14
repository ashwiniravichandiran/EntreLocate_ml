import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import LeafletMap from "./LeafletMap";
import "./ClusterDetails.css";

const ClusterDetails = () => {
  const location = useLocation();
  const clusterInfo = location.state?.clusterInfo;
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    const fetchCoordinates = async (address) => {
      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        address
      )}&format=json&limit=1`;

      const response = await fetch(url);
      const data = await response.json();

      if (data && data[0]) {
        return {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon),
          name: address,
        };
      }
      return null;
    };

    const loadCoordinates = async () => {
      if (clusterInfo?.neighborhood_areas) {
        const results = await Promise.all(
          clusterInfo.neighborhood_areas.map(fetchCoordinates)
        );
        setLocations(results.filter(Boolean));
      }
    };

    loadCoordinates();
  }, [clusterInfo]);

  return (
    <div className="cluster-details-page">

      {/* 1️⃣ Cluster Title */}
      <h2 className="cluster-title">
        Cluster {clusterInfo?.cluster}
      </h2>

      {/* 2️⃣ Recommended Neighborhoods */}
      <div className="cluster-section">
        <h4>Recommended neighborhoods:</h4>
        <ul>
          {clusterInfo?.neighborhood_areas?.map((area, index) => (
            <li key={index}>{area}</li>
          ))}
        </ul>
      </div>

      {/* 3️⃣ Estimated Foot Traffic */}
      <div className="cluster-section">
        <p className="traffic">
          <strong>Estimated foot traffic:</strong>{" "}
          {clusterInfo?.traffic_score ?? "N/A"}
        </p>
      </div>

      {/* 4️⃣ Map */}
      <div className="map-wrapper">
        <LeafletMap locations={locations} />
      </div>

    </div>
  );
};

export default ClusterDetails;
