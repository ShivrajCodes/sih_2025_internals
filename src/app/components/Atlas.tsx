"use client";

import React, { useState } from "react";
import styled from "styled-components";
import { MapContainer, TileLayer } from "react-leaflet";
import { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useRouter } from "next/navigation";

// Define state maps with LatLngExpression type
interface StateMap {
  name: string;
  center: LatLngExpression;
  zoom: number;
}

const states: StateMap[] = [
  { name: "Madhya Pradesh", center: [23.4733, 77.9470], zoom: 6 },
  { name: "Tripura", center: [23.9408, 91.9882], zoom: 8 },
  { name: "Odisha", center: [20.9517, 85.0985], zoom: 7 },
  { name: "Telangana", center: [17.9784, 79.5941], zoom: 7 },
];

const Atlas: React.FC = () => {
  const [selectedState, setSelectedState] = useState<StateMap | null>(states[0]);
  const router = useRouter();

  return (
    <AtlasWrapper>
      {/* Back button */}
      <button className="back-btn" onClick={() => router.push("/")}>
        ⬅ Back
      </button>

      <div className="content">
        {/* Dropdown */}
        <label htmlFor="state-select">Select State:</label>
        <select
          id="state-select"
          value={selectedState?.name}
          onChange={(e) =>
            setSelectedState(
              states.find((s) => s.name === e.target.value) || null
            )
          }
        >
          {states.map((state) => (
            <option key={state.name} value={state.name}>
              {state.name}
            </option>
          ))}
        </select>

        {/* Map */}
        <div className="map-container">
          {selectedState && (
            <MapContainer
              center={selectedState.center}
              zoom={selectedState.zoom}
              style={{ height: "500px", width: "700px" }}
              key={selectedState.name} // ensures re-render when changing state
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
              />
            </MapContainer>
          )}
        </div>
      </div>
    </AtlasWrapper>
  );
};

const AtlasWrapper = styled.div`
  height: 100vh;
  width: 100%;
  background: linear-gradient(135deg, #a8e6cf, #ffffff);
  display: flex;
  flex-direction: column;
  padding: 20px;

  .back-btn {
    background: #fbca1f;
    border: 2px solid black;
    border-radius: 0.3em;
    padding: 8px 14px;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 2px 2px black;
    width: fit-content;
    margin-bottom: 20px;
    transition: 0.2s;
  }

  .back-btn:hover {
    transform: translate(-2px, -2px);
    box-shadow: 4px 4px black;
  }

  .content {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }

  select {
    padding: 10px;
    font-size: 1.1rem;
    border: 2px solid black;
    border-radius: 0.4em;
    background: #fff;
    font-family: Georgia, serif;
    cursor: pointer;
  }

  .map-container {
    margin-top: 20px;
    width: 700px;
    height: 500px;
    border: 3px solid black;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  }
`;

export default Atlas;
