"use client";

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Polygon, Polyline, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { MapData } from "@/lib/useAgentStream";

interface CrisisMapProps {
  mapData: MapData | null;
}

const LAHORE_CENTER: [number, number] = [31.4697, 74.2728];
const INITIAL_ZOOM = 13;

export default function CrisisMap({ mapData }: CrisisMapProps) {
  return (
    <MapContainer
      center={LAHORE_CENTER}
      zoom={INITIAL_ZOOM}
      className="h-full w-full"
      zoomControl
      scrollWheelZoom={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        subdomains="abcd"
        maxZoom={19}
      />

      {mapData && (
        <>
          {/* Flood Zone — pulsing red polygon */}
          <Polygon
            positions={mapData.flood_zone_coords as [number, number][]}
            pathOptions={{
              color: "#ef4444",
              fillColor: "#ef4444",
              fillOpacity: 0.3,
              weight: 2,
              dashArray: "6 4",
            }}
            className="flood-zone"
          />

          {/* Crisis epicenter marker */}
          <CircleMarker
            center={mapData.crisis_center as [number, number]}
            radius={10}
            pathOptions={{
              color: "#ef4444",
              fillColor: "#ef4444",
              fillOpacity: 0.9,
              weight: 2,
            }}
          >
            <Popup className="dark-popup">
              <div className="font-mono text-xs">
                <p className="font-bold text-red-400">⚠ CRISIS EPICENTER</p>
                <p className="text-gray-300">Johar Town, Lahore</p>
                <p className="text-gray-400">Urban Flooding · HIGH severity</p>
              </div>
            </Popup>
          </CircleMarker>

          {/* Reroute path — animated green dashed line */}
          <Polyline
            positions={mapData.reroute_path as [number, number][]}
            pathOptions={{
              color: "#22c55e",
              weight: 4,
              dashArray: "10 6",
              opacity: 0.9,
            }}
          />

          {/* WASA dispatch point */}
          <CircleMarker
            center={mapData.dispatch_point as [number, number]}
            radius={8}
            pathOptions={{
              color: "#22d3ee",
              fillColor: "#22d3ee",
              fillOpacity: 0.85,
              weight: 2,
            }}
          >
            <Popup>
              <div className="font-mono text-xs">
                <p className="font-bold text-cyan-400">🚛 WASA DISPATCH</p>
                <p className="text-gray-300">Pump unit en route</p>
                <p className="text-gray-400">ETA: 12 minutes</p>
              </div>
            </Popup>
          </CircleMarker>
        </>
      )}
    </MapContainer>
  );
}
