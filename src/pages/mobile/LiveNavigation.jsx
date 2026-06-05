import React, { useState, useEffect } from 'react';
import { ArrowLeft, Navigation as NavigationIcon, MapPin, AlertTriangle, PhoneCall, Bus } from 'lucide-react';
import { Link } from 'react-router-dom';
import LagosMap, { originIcon, destinationIcon, userIcon, LAGOS_CENTER } from '../../components/shared/LagosMap';

// Simulated waypoints along a BRT route (Ikeja → CMS)
const ROUTE_WAYPOINTS = [
  [6.6018, 3.3515], // Ikeja
  [6.5880, 3.3480],
  [6.5729, 3.3790], // Ojota
  [6.5568, 3.3425], // Oshodi area
  [6.5341, 3.3518], // Mushin
  [6.5095, 3.3711], // Yaba
  [6.4969, 3.3517], // Surulere
  [6.4700, 3.3850],
  [6.4488, 3.4075], // CMS
];

const STOPS = [
  { name: 'Ikeja Terminal', lat: 6.6018, lng: 3.3515, eta: '0 min' },
  { name: 'Ojota', lat: 6.5729, lng: 3.3790, eta: '10 min' },
  { name: 'Yaba', lat: 6.5095, lng: 3.3711, eta: '22 min' },
  { name: 'CMS Terminal', lat: 6.4488, lng: 3.4075, eta: '38 min' },
];

export default function LiveNavigation() {
  const [progress, setProgress] = useState(0);
  const [currentWaypointIndex, setCurrentWaypointIndex] = useState(0);
  const [userPos, setUserPos] = useState(ROUTE_WAYPOINTS[0]);
  const [tripActive, setTripActive] = useState(true);

  // Simulate movement along route
  useEffect(() => {
    if (!tripActive) return;
    const timer = setInterval(() => {
      setCurrentWaypointIndex(prev => {
        const next = Math.min(prev + 1, ROUTE_WAYPOINTS.length - 1);
        setUserPos(ROUTE_WAYPOINTS[next]);
        setProgress(Math.round((next / (ROUTE_WAYPOINTS.length - 1)) * 100));
        if (next >= ROUTE_WAYPOINTS.length - 1) {
          setTripActive(false);
          clearInterval(timer);
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [tripActive]);

  // Track real user GPS (phone as tracker)
  useEffect(() => {
    if (!navigator.geolocation) return;
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        // In production, this would update the server via WebSocket
        // vehiclesAPI.updateLocation(pos.coords.latitude, pos.coords.longitude);
        console.log('GPS Update:', pos.coords.latitude, pos.coords.longitude);
      },
      null,
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  const remainingKm = ((ROUTE_WAYPOINTS.length - 1 - currentWaypointIndex) / (ROUTE_WAYPOINTS.length - 1) * 18).toFixed(1);
  const remainingMin = Math.round((ROUTE_WAYPOINTS.length - 1 - currentWaypointIndex) / (ROUTE_WAYPOINTS.length - 1) * 38);

  // Map markers
  const markers = [
    { position: ROUTE_WAYPOINTS[0], icon: originIcon, popupContent: <strong>Start: Ikeja Terminal</strong> },
    { position: ROUTE_WAYPOINTS[ROUTE_WAYPOINTS.length - 1], icon: destinationIcon, popupContent: <strong>End: CMS Terminal</strong> },
    { position: userPos, icon: userIcon, popupContent: <strong>You are here</strong> },
  ];

  // Route polyline
  const polylines = [
    // Completed portion
    { positions: ROUTE_WAYPOINTS.slice(0, currentWaypointIndex + 1), color: '#10B981', weight: 6 },
    // Remaining portion
    { positions: ROUTE_WAYPOINTS.slice(currentWaypointIndex), color: '#F5B731', weight: 5, dashArray: '10, 6' },
  ];

  return (
    <div className="h-screen flex flex-col relative overflow-hidden animate-fade-in">
      {/* Full-screen Map */}
      <div className="absolute inset-0 z-0">
        <LagosMap
          center={userPos}
          zoom={13}
          markers={markers}
          polylines={polylines}
          flyTo={userPos}
        />
      </div>

      {/* Top Bar */}
      <div className="z-10 p-4 pt-12 flex items-center justify-between">
        <Link to="/routes" className="w-10 h-10 rounded-full bg-white/90 backdrop-blur shadow-elevated flex items-center justify-center text-navy-800">
          <ArrowLeft size={20} />
        </Link>
        <div className="px-4 py-2 rounded-full bg-danger/10 border border-danger/30 text-danger text-xs font-bold flex items-center gap-2 backdrop-blur-sm bg-white/90 shadow-elevated">
          <AlertTriangle size={14} /> Report Traffic
        </div>
      </div>

      {/* Navigation Instruction Card */}
      <div className="z-10 mx-4 mt-2 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-elevated border border-surface-dim">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-navy-800">
            <NavigationIcon size={24} className="rotate-45" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-extrabold text-navy-800 mb-1">
              {currentWaypointIndex < ROUTE_WAYPOINTS.length - 1
                ? `Heading to ${STOPS[Math.min(Math.floor(currentWaypointIndex / 2) + 1, STOPS.length - 1)].name}`
                : '🎉 You have arrived!'}
            </h2>
            <p className="text-text-secondary text-sm">
              {currentWaypointIndex < ROUTE_WAYPOINTS.length - 1
                ? `${remainingKm} km remaining`
                : 'CMS Terminal — Trip Complete'}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      {/* Bottom Panel */}
      <div className="z-10 bg-surface-white text-text-primary rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.15)]">
        {/* Progress bar */}
        <div className="h-2 w-full bg-surface-muted rounded-t-3xl overflow-hidden">
          <div className="h-full bg-success transition-all duration-1000 ease-linear" style={{ width: `${progress}%` }} />
        </div>

        <div className="p-6">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-3xl font-extrabold text-navy-800">
                {remainingMin} <span className="text-lg text-text-muted font-bold">min</span>
              </p>
              <p className="text-sm font-semibold text-text-secondary mt-1">
                {remainingKm} km remaining • ETA {new Date(Date.now() + remainingMin * 60000).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <div className="text-right">
              <span className={`badge ${progress >= 100 ? 'badge-success' : 'badge-gold'} mb-1`}>
                {progress >= 100 ? 'Arrived' : 'On Time'}
              </span>
            </div>
          </div>

          {/* Next Stop */}
          {currentWaypointIndex < ROUTE_WAYPOINTS.length - 1 && (
            <div className="flex items-center gap-4 mb-6 p-3 bg-surface rounded-xl">
              <div className="w-10 h-10 rounded-full bg-navy-800/10 flex items-center justify-center text-navy-800">
                <Bus size={20} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Next: {STOPS[Math.min(Math.floor(currentWaypointIndex / 2) + 1, STOPS.length - 1)].name}</p>
                <p className="text-xs text-text-muted">
                  ETA: {STOPS[Math.min(Math.floor(currentWaypointIndex / 2) + 1, STOPS.length - 1)].eta}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-3">
            <Link to="/dashboard" className="col-span-2 btn btn-danger py-4 text-sm justify-center rounded-xl font-bold">
              End Trip
            </Link>
            <button className="btn bg-surface-muted text-text-primary hover:bg-surface-dim py-4 rounded-xl flex items-center justify-center">
              <PhoneCall size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
