import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix default marker icons in Leaflet + Vite/Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom marker icons
export const createIcon = (color = '#0D2137', size = 28) =>
  L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background:${color};
      width:${size}px;height:${size}px;
      border-radius:50%;border:3px solid white;
      box-shadow:0 2px 8px rgba(0,0,0,0.3);
      display:flex;align-items:center;justify-content:center;
    "></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });

export const stopIcon = createIcon('#0D2137', 22);
export const originIcon = createIcon('#0D2137', 28);
export const destinationIcon = createIcon('#EF4444', 28);
export const vehicleIcon = createIcon('#F5B731', 24);
export const userIcon = createIcon('#10B981', 26);

// Lagos center coordinates
export const LAGOS_CENTER = [6.5244, 3.3792];
export const LAGOS_BOUNDS = [[6.35, 3.05], [6.75, 3.65]];

// Component that fits the map to given bounds
function FitBounds({ bounds }) {
  const map = useMap();
  useEffect(() => {
    if (bounds && bounds.length >= 2) {
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [bounds, map]);
  return null;
}

// Component to fly to a location
function FlyTo({ position, zoom = 14 }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, zoom, { duration: 1.5 });
    }
  }, [position, zoom, map]);
  return null;
}

/**
 * Reusable Lagos Map component.
 * Props:
 *   - center: [lat, lng]
 *   - zoom: number
 *   - markers: [{ position: [lat, lng], icon, popupContent }]
 *   - polylines: [{ positions: [[lat,lng],...], color, dashArray }]
 *   - fitBounds: [[lat,lng], [lat,lng]]
 *   - flyTo: [lat, lng]
 *   - className: string
 *   - children: any extra map layers
 */
export default function LagosMap({
  center = LAGOS_CENTER,
  zoom = 12,
  markers = [],
  polylines = [],
  fitBounds,
  flyTo,
  className = '',
  style = {},
  children,
}) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className={`w-full h-full ${className}`}
      style={{ minHeight: '300px', ...style }}
      scrollWheelZoom={true}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {fitBounds && <FitBounds bounds={fitBounds} />}
      {flyTo && <FlyTo position={flyTo} />}

      {markers.map((m, i) => (
        <Marker key={i} position={m.position} icon={m.icon || stopIcon}>
          {m.popupContent && <Popup>{m.popupContent}</Popup>}
        </Marker>
      ))}

      {polylines.map((p, i) => (
        <Polyline
          key={i}
          positions={p.positions}
          pathOptions={{
            color: p.color || '#F5B731',
            weight: p.weight || 5,
            dashArray: p.dashArray || null,
            opacity: p.opacity || 0.8,
          }}
        />
      ))}

      {children}
    </MapContainer>
  );
}
