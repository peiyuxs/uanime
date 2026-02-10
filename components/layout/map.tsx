"use client";
import React, { useState, useCallback, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF, CircleF } from '@react-google-maps/api';

const containerStyle = { width: '100%', height: '100vh' };
const defaultCenter = { lat: 1.343187, lng: 103.682812 };

function MyMapComponent() {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    // Using NEXT_PUBLIC prefix will reveal this to the browser BUT it has been restricted so it's OK
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || ""
  });

  const [map, setMap] = useState(null);
  const [userPos, setUserPos] = useState(defaultCenter);
  const [events, setEvents] = useState<any[]>([]);

  const onLoad = useCallback(function callback(mapInstance) {
    setMap(mapInstance);
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setUserPos({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => console.error("Location Error:", error),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []); // Empty array means this runs once on mount

  // Helper: try to extract latitude/longitude from a row object
  function extractLatLng(row: Record<string, string>) {
    const keys = Object.keys(row).reduce((acc: Record<string, string>, k) => {
      acc[k.toLowerCase()] = row[k];
      return acc;
    }, {} as Record<string, string>);

    const latKeys = ['lat', 'latitude', 'latitude_deg', 'lat_deg'];
    const lngKeys = ['lng', 'lon', 'longitude', 'long', 'lng_deg'];

    let lat: number | null = null;
    let lng: number | null = null;
    for (const k of latKeys) {
      if (keys[k]) {
        const v = parseFloat(keys[k].replace(/[^0-9eE+\-.]/g, ''));
        if (!Number.isNaN(v)) { lat = v; break; }
      }
    }
    for (const k of lngKeys) {
      if (keys[k]) {
        const v = parseFloat(keys[k].replace(/[^0-9eE+\-.]/g, ''));
        if (!Number.isNaN(v)) { lng = v; break; }
      }
    }

    if (lat !== null && lng !== null) return { lat, lng };
    return null;
  }

  // Haversine distance (meters)
  function distanceMeters(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
    const toRad = (v: number) => (v * Math.PI) / 180;
    const R = 6371000;
    const dLat = toRad(b.lat - a.lat);
    const dLon = toRad(b.lng - a.lng);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const sinDLat = Math.sin(dLat / 2);
    const sinDLon = Math.sin(dLon / 2);
    const aHar = sinDLat * sinDLat + sinDLon * sinDLon * Math.cos(lat1) * Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(aHar), Math.sqrt(1 - aHar));
    return R * c;
  }

  // Fetch events from server-side Google Sheets proxy
  useEffect(() => {
    // fetch only when we have a position
    if (!userPos) return;
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch('/api/events');
        if (!res.ok) return;
        const json = await res.json();
        const rows: Record<string, string>[] = json.data || [];

        // map rows into events with lat/lng where possible
        const mapped = rows.map((r) => ({ raw: r, coords: extractLatLng(r) }));

        // filter to those with coords and within 5km
        const nearby = mapped
          .filter((m) => m.coords)
          .map((m) => ({ ...m.raw, lat: m.coords!.lat, lng: m.coords!.lng }))
          .filter((e) => {
            const d = distanceMeters(userPos as any, { lat: Number(e.lat), lng: Number(e.lng) });
            return d <= 5000;
          });

        if (!cancelled) setEvents(nearby);
      } catch (err) {
        console.error('Failed to load events', err);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [userPos]);

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={userPos}
      zoom={14}
      onLoad={onLoad}
      options={{
        disableDefaultUI: true,
        zoomControl: true,
      }}
    >
      <MarkerF position={userPos} label="You" />
      {events.map((ev, i) => (
        <MarkerF
          key={i}
          position={{ lat: Number(ev.lat), lng: Number(ev.lng) }}
          title={(ev.name || ev.title || ev['Event'] || ev['event'] || '').toString()}
        />
      ))}
      <CircleF
        center={userPos}
        radius={1000}
        options={{
          fillColor: '#4285F4',
          fillOpacity: 0.1,
          strokeColor: '#4285F4',
          strokeWeight: 1,
        }}
      />
    </GoogleMap>
  );
}

export default React.memo(MyMapComponent);