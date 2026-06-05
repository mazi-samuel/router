import React, { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { MapPin, Navigation as NavigationIcon, Clock, AlertTriangle, Search, X, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import LagosMap, { originIcon, destinationIcon, stopIcon, vehicleIcon, LAGOS_CENTER } from '../../components/shared/LagosMap';
import { stopsAPI } from '../../api/client';

// Lagos bus stop data (used as fallback when backend is unavailable)
const LAGOS_STOPS = [
  { id: 's1', name: 'Ikeja City Mall', lat: 6.6018, lng: 3.3515, type: 'BRT' },
  { id: 's2', name: 'CMS Terminal', lat: 6.4488, lng: 3.4075, type: 'BRT' },
  { id: 's3', name: 'Yaba Bus Stop', lat: 6.5095, lng: 3.3711, type: 'Danfo' },
  { id: 's4', name: 'Obalende', lat: 6.4541, lng: 3.4195, type: 'Danfo' },
  { id: 's5', name: 'Victoria Island', lat: 6.4281, lng: 3.4219, type: 'Ferry' },
  { id: 's6', name: 'Lekki Phase 1', lat: 6.4474, lng: 3.4742, type: 'Danfo' },
  { id: 's7', name: 'Oshodi Terminal', lat: 6.5568, lng: 3.3425, type: 'BRT' },
  { id: 's8', name: 'Mile 12', lat: 6.5877, lng: 3.3910, type: 'Danfo' },
  { id: 's9', name: 'Ikorodu Terminal', lat: 6.6194, lng: 3.5105, type: 'BRT' },
  { id: 's10', name: 'Marina', lat: 6.4477, lng: 3.4055, type: 'Ferry' },
  { id: 's11', name: 'Fadeyi', lat: 6.5200, lng: 3.3750, type: 'Danfo' },
  { id: 's12', name: 'Ojota', lat: 6.5729, lng: 3.3790, type: 'BRT' },
  { id: 's13', name: 'Berger', lat: 6.6130, lng: 3.3395, type: 'Danfo' },
  { id: 's14', name: 'Ajah Bus Stop', lat: 6.4669, lng: 3.5729, type: 'Danfo' },
  { id: 's15', name: 'Festac Town', lat: 6.4665, lng: 3.2836, type: 'Danfo' },
  { id: 's16', name: 'Apapa Wharf', lat: 6.4486, lng: 3.3636, type: 'Ferry' },
  { id: 's17', name: 'Mushin', lat: 6.5341, lng: 3.3518, type: 'Danfo' },
  { id: 's18', name: 'Surulere', lat: 6.4969, lng: 3.3517, type: 'Danfo' },
  { id: 's19', name: 'Maryland', lat: 6.5669, lng: 3.3648, type: 'BRT' },
  { id: 's20', name: 'Anthony Village', lat: 6.5621, lng: 3.3715, type: 'BRT' },
];

export default function LiveMap() {
  const { savedPlaces } = useSelector(s => s.transit);
  const navigate = useNavigate();
  const [fromInput, setFromInput] = useState('');
  const [toInput, setToInput] = useState('');
  const [fromResults, setFromResults] = useState([]);
  const [toResults, setToResults] = useState([]);
  const [selectedFrom, setSelectedFrom] = useState(null);
  const [selectedTo, setSelectedTo] = useState(null);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(false);

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      setLoadingLocation(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation([pos.coords.latitude, pos.coords.longitude]);
          setLoadingLocation(false);
        },
        () => setLoadingLocation(false),
        { enableHighAccuracy: true, timeout: 5000 }
      );
    }
  }, []);

  // Search stops (try API first, fallback to local data)
  const searchStops = useCallback(async (query) => {
    if (!query || query.length < 2) return [];
    try {
      const res = await stopsAPI.search(query);
      return res.data?.stops || [];
    } catch {
      // Fallback to local data
      return LAGOS_STOPS.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase())
      );
    }
  }, []);

  // Debounced search for "From"
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (fromInput.length >= 2) {
        const results = await searchStops(fromInput);
        setFromResults(results);
        setShowFromDropdown(true);
      } else {
        setFromResults([]);
        setShowFromDropdown(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [fromInput, searchStops]);

  // Debounced search for "To"
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (toInput.length >= 2) {
        const results = await searchStops(toInput);
        setToResults(results);
        setShowToDropdown(true);
      } else {
        setToResults([]);
        setShowToDropdown(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [toInput, searchStops]);

  const selectFrom = (stop) => {
    setSelectedFrom(stop);
    setFromInput(stop.name);
    setShowFromDropdown(false);
  };

  const selectTo = (stop) => {
    setSelectedTo(stop);
    setToInput(stop.name);
    setShowToDropdown(false);
  };

  const handleFindRoutes = () => {
    if (selectedFrom && selectedTo) {
      navigate(`/routes/compare?from=${selectedFrom.id}&to=${selectedTo.id}&fromName=${encodeURIComponent(selectedFrom.name)}&toName=${encodeURIComponent(selectedTo.name)}`);
    }
  };

  // Build map markers
  const mapMarkers = [];
  if (userLocation) {
    mapMarkers.push({
      position: userLocation,
      icon: originIcon,
      popupContent: <span className="font-bold">Your Location</span>,
    });
  }
  // Show all stops as markers
  LAGOS_STOPS.forEach(stop => {
    mapMarkers.push({
      position: [stop.lat, stop.lng],
      icon: stopIcon,
      popupContent: (
        <div>
          <strong>{stop.name}</strong>
          <br />
          <span className="text-xs text-gray-500">{stop.type}</span>
          <br />
          <button
            className="text-xs text-blue-600 underline mt-1"
            onClick={() => { setToInput(stop.name); setSelectedTo(stop); }}
          >
            Set as destination
          </button>
        </div>
      ),
    });
  });

  if (selectedFrom) {
    mapMarkers.push({
      position: [selectedFrom.lat, selectedFrom.lng],
      icon: originIcon,
      popupContent: <span className="font-bold text-navy-800">From: {selectedFrom.name}</span>,
    });
  }
  if (selectedTo) {
    mapMarkers.push({
      position: [selectedTo.lat, selectedTo.lng],
      icon: destinationIcon,
      popupContent: <span className="font-bold text-danger">To: {selectedTo.name}</span>,
    });
  }

  // Route line between selected stops
  const polylines = [];
  if (selectedFrom && selectedTo) {
    polylines.push({
      positions: [
        [selectedFrom.lat, selectedFrom.lng],
        [selectedTo.lat, selectedTo.lng],
      ],
      color: '#F5B731',
      weight: 5,
      dashArray: '10, 6',
    });
  }

  const fitBounds = selectedFrom && selectedTo
    ? [[selectedFrom.lat, selectedFrom.lng], [selectedTo.lat, selectedTo.lng]]
    : null;

  return (
    <div className="h-[calc(100vh-var(--topbar-height))] flex flex-col md:flex-row -m-6 animate-fade-in relative">
      {/* Sidebar Panel */}
      <div className="w-full md:w-[400px] flex-shrink-0 bg-surface-white border-r border-surface-dim overflow-y-auto z-10 flex flex-col shadow-card">
        <div className="p-6 pb-4">
          <h1 className="text-xl font-extrabold text-text-primary mb-1">Live Map & Routes</h1>
          <p className="text-text-secondary text-xs mb-4">Find your optimal path across Lagos.</p>

          {/* Search Inputs */}
          <div className="space-y-3 relative">
            <div className="absolute left-[17px] top-[26px] bottom-[26px] w-[2px] bg-surface-muted z-0"></div>

            {/* From Input */}
            <div className="relative z-10">
              <div className="relative">
                <div className="absolute left-[12px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-[3px] border-navy-800 bg-white" />
                <input
                  className="input-field pl-10 h-12 bg-surface-white"
                  placeholder="Where from?"
                  value={fromInput}
                  onChange={e => { setFromInput(e.target.value); setSelectedFrom(null); }}
                  onFocus={() => fromResults.length && setShowFromDropdown(true)}
                />
                {fromInput && (
                  <button onClick={() => { setFromInput(''); setSelectedFrom(null); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary">
                    <X size={16} />
                  </button>
                )}
              </div>
              {showFromDropdown && fromResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-elevated mt-1 max-h-48 overflow-y-auto z-30 border border-surface-dim">
                  {fromResults.map(stop => (
                    <button key={stop.id} onClick={() => selectFrom(stop)} className="w-full text-left px-4 py-3 hover:bg-surface transition-colors flex items-center gap-3 border-b border-surface-dim last:border-b-0">
                      <MapPin size={16} className="text-navy-800 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-text-primary">{stop.name}</p>
                        <p className="text-[10px] text-text-muted uppercase">{stop.type}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* To Input */}
            <div className="relative z-10">
              <div className="relative">
                <div className="absolute left-[12px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-[3px] border-danger bg-white" />
                <input
                  className="input-field pl-10 h-12 bg-surface-white"
                  placeholder="Where to?"
                  value={toInput}
                  onChange={e => { setToInput(e.target.value); setSelectedTo(null); }}
                  onFocus={() => toResults.length && setShowToDropdown(true)}
                />
                {toInput && (
                  <button onClick={() => { setToInput(''); setSelectedTo(null); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary">
                    <X size={16} />
                  </button>
                )}
              </div>
              {showToDropdown && toResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-elevated mt-1 max-h-48 overflow-y-auto z-30 border border-surface-dim">
                  {toResults.map(stop => (
                    <button key={stop.id} onClick={() => selectTo(stop)} className="w-full text-left px-4 py-3 hover:bg-surface transition-colors flex items-center gap-3 border-b border-surface-dim last:border-b-0">
                      <MapPin size={16} className="text-danger shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-text-primary">{stop.name}</p>
                        <p className="text-[10px] text-text-muted uppercase">{stop.type}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={handleFindRoutes}
              disabled={!selectedFrom || !selectedTo}
              className="btn btn-navy flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Find Routes
            </button>
          </div>
        </div>

        {/* Saved Places & Quick Actions */}
        {!toInput && (
          <div className="px-6 flex-1 bg-surface py-4">
            {/* Use Current Location */}
            <button
              onClick={() => {
                if (userLocation) {
                  // Find nearest stop
                  let nearest = LAGOS_STOPS[0];
                  let minDist = Infinity;
                  LAGOS_STOPS.forEach(s => {
                    const d = Math.hypot(s.lat - userLocation[0], s.lng - userLocation[1]);
                    if (d < minDist) { minDist = d; nearest = s; }
                  });
                  selectFrom(nearest);
                }
              }}
              className="w-full mb-4 p-3 rounded-xl bg-surface-white border border-surface-dim flex items-center gap-3 hover:border-navy-800 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center text-success">
                {loadingLocation ? <Loader2 size={18} className="animate-spin" /> : <NavigationIcon size={18} />}
              </div>
              <div className="text-left">
                <p className="font-semibold text-sm text-text-primary">Use Current Location</p>
                <p className="text-xs text-text-muted">Find the nearest bus stop to you</p>
              </div>
            </button>

            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">Saved Places</h3>
            <div className="space-y-2">
              {savedPlaces.map(place => (
                <div key={place.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-white cursor-pointer transition-colors border border-transparent hover:border-surface-dim"
                  onClick={() => {
                    // Match saved place to a stop
                    const match = LAGOS_STOPS.find(s => s.name.toLowerCase().includes(place.name.toLowerCase()));
                    if (match) selectTo(match);
                    else { setToInput(place.name); }
                  }}
                >
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: place.color + '1A', color: place.color }}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-text-primary">{place.name}</p>
                    <p className="text-xs text-text-muted">{place.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Real Interactive Map */}
      <div className="flex-1 relative min-h-[50vh] md:min-h-0">
        <LagosMap
          center={userLocation || LAGOS_CENTER}
          zoom={12}
          markers={mapMarkers}
          polylines={polylines}
          fitBounds={fitBounds}
        />

        {/* Floating Traffic Banner */}
        <div className="absolute top-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-max bg-surface-white rounded-xl shadow-elevated p-3 flex items-center gap-3 text-sm z-[1000]">
          <div className="w-2 h-2 rounded-full bg-danger animate-pulse" />
          <span className="font-semibold text-navy-800">Heavy Traffic:</span>
          <span className="text-text-secondary">Third Mainland Bridge (Expected delay: 25m)</span>
        </div>
      </div>
    </div>
  );
}
