import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, Clock, ShieldCheck, ArrowRight, Navigation as NavigationIcon, Loader2 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import LagosMap, { originIcon, destinationIcon, LAGOS_CENTER } from '../../components/shared/LagosMap';
import { routesAPI } from '../../api/client';

// Lagos bus stop reference data (fallback)
const LAGOS_STOPS = {
  s1: { id: 's1', name: 'Ikeja City Mall', lat: 6.6018, lng: 3.3515 },
  s2: { id: 's2', name: 'CMS Terminal', lat: 6.4488, lng: 3.4075 },
  s3: { id: 's3', name: 'Yaba Bus Stop', lat: 6.5095, lng: 3.3711 },
  s4: { id: 's4', name: 'Obalende', lat: 6.4541, lng: 3.4195 },
  s5: { id: 's5', name: 'Victoria Island', lat: 6.4281, lng: 3.4219 },
  s6: { id: 's6', name: 'Lekki Phase 1', lat: 6.4474, lng: 3.4742 },
  s7: { id: 's7', name: 'Oshodi Terminal', lat: 6.5568, lng: 3.3425 },
  s8: { id: 's8', name: 'Mile 12', lat: 6.5877, lng: 3.3910 },
  s9: { id: 's9', name: 'Ikorodu Terminal', lat: 6.6194, lng: 3.5105 },
  s10: { id: 's10', name: 'Marina', lat: 6.4477, lng: 3.4055 },
  s11: { id: 's11', name: 'Fadeyi', lat: 6.5200, lng: 3.3750 },
  s12: { id: 's12', name: 'Ojota', lat: 6.5729, lng: 3.3790 },
};

// Calculate distance (Haversine) in km
function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Generate route options based on distance
function generateRouteOptions(from, to) {
  const dist = haversineKm(from.lat, from.lng, to.lat, to.lng);
  const baseFare = 100;
  const ratePerKm = 50;
  const baseFareCalc = Math.round(baseFare + dist * ratePerKm);
  const baseTime = Math.round(dist * 4.5); // ~4.5 min per km average in Lagos traffic

  return [
    {
      id: 'r1',
      label: 'Recommended',
      tag: 'Best Balance',
      tagColor: 'badge-gold',
      time: `${baseTime} min`,
      timeMinutes: baseTime,
      fare: baseFareCalc,
      modes: ['Walk', 'BRT', 'Walk'],
      modeIcons: ['🚶‍♂️', '🚌', '🚶‍♂️'],
      details: `Take BRT from ${from.name} to ${to.name}. ${Math.round(dist)}km route.`,
      color: '#F5B731',
      selected: true,
      waypoints: [
        [from.lat, from.lng],
        [(from.lat + to.lat) / 2 + 0.008, (from.lng + to.lng) / 2 - 0.005],
        [to.lat, to.lng],
      ],
      stops: [
        { name: from.name, type: 'Origin', price: 0, timeOffset: 0 },
        { name: 'Ojota Terminal', type: 'BRT Stop', price: Math.round(baseFareCalc * 0.45), timeOffset: Math.round(baseTime * 0.35) },
        { name: 'Yaba Terminal', type: 'BRT Stop', price: Math.round(baseFareCalc * 0.75), timeOffset: Math.round(baseTime * 0.7) },
        { name: to.name, type: 'Destination', price: baseFareCalc, timeOffset: baseTime }
      ]
    },
    {
      id: 'r2',
      label: 'Fastest',
      tag: `Saves ${Math.round(baseTime * 0.2)}m`,
      tagColor: 'badge-success',
      time: `${Math.round(baseTime * 0.8)} min`,
      timeMinutes: Math.round(baseTime * 0.8),
      fare: Math.round(baseFareCalc * 1.6),
      modes: ['Walk', 'Danfo', 'Keke'],
      modeIcons: ['🚶‍♂️', '🚐', '🛺'],
      details: `Danfo to midpoint, then Keke to ${to.name}. Direct but more expensive.`,
      color: '#10B981',
      selected: false,
      waypoints: [
        [from.lat, from.lng],
        [(from.lat + to.lat) / 2 - 0.005, (from.lng + to.lng) / 2 + 0.008],
        [to.lat, to.lng],
      ],
      stops: [
        { name: from.name, type: 'Origin', price: 0, timeOffset: 0 },
        { name: 'Palmgrove', type: 'Danfo Stop', price: Math.round(baseFareCalc * 1.6 * 0.4), timeOffset: Math.round(baseTime * 0.8 * 0.35) },
        { name: 'Sabo Yaba', type: 'Danfo Stop', price: Math.round(baseFareCalc * 1.6 * 0.8), timeOffset: Math.round(baseTime * 0.8 * 0.7) },
        { name: to.name, type: 'Destination', price: Math.round(baseFareCalc * 1.6), timeOffset: Math.round(baseTime * 0.8) }
      ]
    },
    {
      id: 'r3',
      label: 'Cheapest',
      tag: `Saves ₦${Math.round(baseFareCalc * 0.4)}`,
      tagColor: 'badge-info',
      time: `${Math.round(baseTime * 1.4)} min`,
      timeMinutes: Math.round(baseTime * 1.4),
      fare: Math.round(baseFareCalc * 0.6),
      modes: ['Walk', 'Rail', 'Walk'],
      modeIcons: ['🚶‍♂️', '🚃', '🚶‍♂️'],
      details: `Blue Line rail with longer walking. Budget friendly.`,
      color: '#3B82F6',
      selected: false,
      waypoints: [
        [from.lat, from.lng],
        [(from.lat + to.lat) / 2 + 0.003, (from.lng + to.lng) / 2 + 0.012],
        [to.lat, to.lng],
      ],
      stops: [
        { name: from.name, type: 'Origin', price: 0, timeOffset: 0 },
        { name: 'Mile 12', type: 'Rail Station', price: Math.round(baseFareCalc * 0.6 * 0.35), timeOffset: Math.round(baseTime * 1.4 * 0.35) },
        { name: 'Fadeyi', type: 'Rail Station', price: Math.round(baseFareCalc * 0.6 * 0.7), timeOffset: Math.round(baseTime * 1.4 * 0.7) },
        { name: to.name, type: 'Destination', price: Math.round(baseFareCalc * 0.6), timeOffset: Math.round(baseTime * 1.4) }
      ]
    },
  ];
}

export default function RouteComparison() {
  const [searchParams] = useSearchParams();
  const fromId = searchParams.get('from');
  const toId = searchParams.get('to');
  const fromName = searchParams.get('fromName') || 'Origin';
  const toName = searchParams.get('toName') || 'Destination';

  const fromStop = LAGOS_STOPS[fromId] || { id: fromId, name: fromName, lat: 6.6018, lng: 3.3515 };
  const toStop = LAGOS_STOPS[toId] || { id: toId, name: toName, lat: 6.4281, lng: 3.4219 };

  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try API first, fall back to local calculation
    const fetchRoutes = async () => {
      setLoading(true);
      try {
        const res = await routesAPI.plan(fromId, toId);
        setRoutes(res.data?.routes || generateRouteOptions(fromStop, toStop));
      } catch {
        setRoutes(generateRouteOptions(fromStop, toStop));
      }
      setLoading(false);
    };
    fetchRoutes();
  }, [fromId, toId]);

  const selectRoute = (id) => {
    setRoutes(routes.map(r => ({ ...r, selected: r.id === id })));
  };

  const selectedRoute = routes.find(r => r.selected) || routes[0];

  // Map data
  const markers = [
    { position: [fromStop.lat, fromStop.lng], icon: originIcon, popupContent: <strong>From: {fromStop.name}</strong> },
    { position: [toStop.lat, toStop.lng], icon: destinationIcon, popupContent: <strong>To: {toStop.name}</strong> },
  ];

  const polylines = selectedRoute?.waypoints
    ? [{ positions: selectedRoute.waypoints, color: selectedRoute.color, weight: 6 }]
    : [];

  const fitBounds = [[fromStop.lat, fromStop.lng], [toStop.lat, toStop.lng]];

  return (
    <div className="h-[calc(100vh-var(--topbar-height))] flex flex-col md:flex-row -m-6 animate-fade-in relative">
      {/* Sidebar Panel */}
      <div className="w-full md:w-[450px] flex-shrink-0 bg-surface-white border-r border-surface-dim overflow-y-auto z-10 flex flex-col shadow-card">
        {/* Header */}
        <div className="p-5 border-b border-surface-dim sticky top-0 bg-surface-white z-20">
          <div className="flex items-center gap-3 mb-4">
            <Link to="/live-map" className="w-8 h-8 rounded-full hover:bg-surface flex items-center justify-center text-text-secondary transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <h1 className="text-xl font-bold text-text-primary">Route Options</h1>
          </div>
          <div className="flex items-center gap-3 px-2">
            <div className="flex flex-col items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full border-2 border-navy-800 bg-white" />
              <div className="w-0.5 h-6 bg-surface-muted" />
              <div className="w-2.5 h-2.5 rounded-full border-2 border-danger bg-white" />
            </div>
            <div className="flex-1 space-y-3">
              <p className="text-sm font-semibold text-text-primary">{fromStop.name}</p>
              <p className="text-sm font-semibold text-text-primary">{toStop.name}</p>
            </div>
            <Link to="/live-map" className="btn btn-outline btn-sm">Edit</Link>
          </div>
        </div>

        {/* Route List */}
        <div className="p-5 space-y-4 flex-1">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 size={32} className="animate-spin text-navy-800" />
              <span className="ml-3 text-text-secondary font-semibold">Calculating routes...</span>
            </div>
          ) : (
            routes.map(route => (
              <div
                key={route.id}
                onClick={() => selectRoute(route.id)}
                className={`card p-4 cursor-pointer border-2 transition-all ${route.selected ? 'border-navy-800 bg-navy-800/5 shadow-md' : 'border-transparent hover:border-surface-muted'}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-text-primary">{route.label}</h3>
                    <span className={`badge ${route.tagColor} text-[10px]`}>{route.tag}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-lg text-text-primary">₦{route.fare.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5 text-lg">
                    {route.modeIcons.map((icon, i) => (
                      <React.Fragment key={i}>
                        <span>{icon}</span>
                        {i < route.modeIcons.length - 1 && <ArrowRight size={12} className="text-text-muted mx-0.5" />}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 text-text-secondary font-semibold">
                    <Clock size={16} />
                    <span>{route.time}</span>
                  </div>
                </div>

                <p className="text-xs text-text-muted">{route.details}</p>

                {route.selected && (
                  <div className="mt-4 pt-4 border-t border-surface-dim">
                    {/* Journey Details / Stops Sequence */}
                    <div className="mb-5 space-y-3">
                      <h4 className="text-[11px] font-bold text-navy-800 uppercase tracking-wider">Journey Details & Bus Stops</h4>
                      <div className="relative pl-6 space-y-4">
                        <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-surface-muted" />
                        {route.stops?.map((stop, sIdx) => (
                          <div key={sIdx} className="relative flex items-start justify-between text-sm">
                            <div className="absolute left-[-23px] top-[5px] w-3 h-3 rounded-full border-2 bg-white" 
                              style={{ borderColor: stop.type === 'Origin' ? '#0D2137' : stop.type === 'Destination' ? '#EF4444' : route.color }} 
                            />
                            <div>
                              <p className="font-semibold text-text-primary text-xs leading-none">{stop.name}</p>
                              <p className="text-[10px] text-text-muted mt-1">{stop.type} • +{stop.timeOffset} mins</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-text-secondary text-xs">₦{stop.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Link to="/navigation" className="btn btn-navy w-full justify-center">
                      Start Navigation <NavigationIcon size={16} />
                    </Link>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Real Interactive Map */}
      <div className="flex-1 relative min-h-[50vh] md:min-h-0">
        <LagosMap
          center={LAGOS_CENTER}
          zoom={12}
          markers={markers}
          polylines={polylines}
          fitBounds={fitBounds}
        />

        {/* Route Stats overlay */}
        {selectedRoute && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md rounded-2xl p-4 flex items-center gap-6 shadow-elevated z-[1000]">
            <div className="text-center">
              <span className="text-text-muted text-xs uppercase block mb-1">Time</span>
              <span className="text-navy-800 font-bold text-lg">{selectedRoute.time}</span>
            </div>
            <div className="w-px h-8 bg-surface-muted" />
            <div className="text-center">
              <span className="text-text-muted text-xs uppercase block mb-1">Fare</span>
              <span className="text-navy-800 font-bold text-lg">₦{selectedRoute.fare.toLocaleString()}</span>
            </div>
            <div className="w-px h-8 bg-surface-muted" />
            <div className="text-center">
              <span className="text-text-muted text-xs uppercase block mb-1">Safety</span>
              <span className="text-success font-bold text-lg flex items-center gap-1 justify-center">
                High <ShieldCheck size={16} />
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
