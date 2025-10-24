// GoogleMapPure.jsx
// Fully functional Google Map with pure JavaScript integration inside React
// - Uses Google Maps JS API (loaded via script tag)
// - Click anywhere to add markers
// - Each marker opens an InfoWindow on click
// - No external React libraries
"use client";

import React, { useEffect, useRef } from "react";

export default function GoogleMapPure() {
  const mapRef = useRef(null);
  const googleMap = useRef(null);
  const markersRef = useRef([]);

  // Load Google Maps script once
  const loadGoogleMapsScript = (apiKey) => {
    return new Promise((resolve) => {
      if (window.google && window.google.maps) {
        resolve(window.google.maps);
        return;
      }

      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(window.google.maps);
      document.head.appendChild(script);
    });
  };

  // Initialize map
  useEffect(() => {
    const initMap = async () => {
      const maps = await loadGoogleMapsScript("YOUR_GOOGLE_MAPS_API_KEY");

      googleMap.current = new maps.Map(mapRef.current, {
        center: { lat: 28.6139, lng: 77.209 }, // Default: New Delhi
        zoom: 10,
      });

      // Click event: Add marker on click
      googleMap.current.addListener("click", (e) => {
        addMarker(e.latLng, maps);
      });
    };

    initMap();
  }, []);

  const addMarker = (location, maps) => {
    const marker = new maps.Marker({
      position: location,
      map: googleMap.current,
      animation: maps.Animation.DROP,
    });
    // Inside addMarker()
    marker.setIcon("https://maps.google.com/mapfiles/ms/icons/blue-dot.png");

    const infoWindow = new maps.InfoWindow({
      content: `
        <div style="font-size:14px;">
          <strong>Marker Info</strong><br />
          Lat: ${location.lat().toFixed(5)}<br />
          Lng: ${location.lng().toFixed(5)}
        </div>
      `,
    });

    marker.addListener("click", () => {
      // Close all other info windows
      markersRef.current.forEach(({ info }) => info.close());
      infoWindow.open({
        anchor: marker,
        map: googleMap.current,
      });
    });

    markersRef.current.push({ marker, info: infoWindow });
  };

  return (
    <div style={{ width: "100%", height: "80vh", borderRadius: "8px" }}>
      <div
        ref={mapRef}
        style={{ width: "100%", height: "100%", borderRadius: "8px" }}
      />
    </div>
  );
}
