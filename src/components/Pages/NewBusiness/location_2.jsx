

import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './location_2.css';

const Location_2 = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Results passed from previous page
  const results = location.state?.results;

  // Print full results when component loads
  useEffect(() => {
    console.log("FULL RESULTS OBJECT:", results);

    if (results?.recommended_clusters) {
      results.recommended_clusters.forEach((cluster, index) => {
        console.log(`Cluster ${index + 1} data:`, cluster);
      });
    }
  }, [results]);

  const handleCardClick = (clusterInfo) => {
    console.log("Clicked Cluster Info:", clusterInfo);
    navigate('/cluster-details', { state: { clusterInfo } });
  };

  return (
    <div className="cluster-container">
      <h2>Cluster Recommendations</h2>

      {!results && <p>No results available.</p>}

      {results?.recommended_clusters?.length === 0 && (
        <p>No cluster recommendations found.</p>
      )}

      {results?.recommended_clusters?.length > 0 && (
        <>
          {results.recommended_clusters.map((clusterInfo, index) => (
            <div
              key={index}
              className={`cluster-card ${
                index % 2 === 0 ? 'left-slide' : 'right-slide'
              }`}
              onClick={() => handleCardClick(clusterInfo)}
            >
              {/* Cluster Title */}
              <h3>{clusterInfo.cluster}</h3>

              {/* Neighborhoods */}
              <h4>Recommended Neighborhoods:</h4>
              {clusterInfo.neighborhood_areas?.length > 0 ? (
                <ul>
                  {clusterInfo.neighborhood_areas.map((area, i) => (
                    <li key={i}>{area}</li>
                  ))}
                </ul>
              ) : (
                <p>No neighborhoods found.</p>
              )}
              
              <p><strong>Traffic Score:</strong> {clusterInfo.traffic_score}</p>
            </div>
          ))}
        </>
      )}
      {results && (
        <pre style={{ marginTop: '20px', background: '#111', color: '#0f0', padding: '10px' }}>
          {JSON.stringify(results, null, 2)}
        </pre>
      )}
    </div>
  );
};

export default Location_2;
