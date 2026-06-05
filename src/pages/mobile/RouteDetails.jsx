import React from 'react';
import { ArrowLeft, Clock, MapPin, Share2, Navigation as NavigationIcon, MoreVertical, Bus, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const ROUTE_DETAILS_DATA = {
  r1: {
    title: 'Recommended Option',
    duration: '45 min',
    eta: '12:45 PM',
    fare: 750,
    stops: [
      { name: 'Ikeja City Mall', type: 'Origin Stop', price: 0, timeOffset: 0, icon: '🚶‍♂️' },
      { name: 'Maryland Terminal', type: 'BRT Boarding', price: 250, timeOffset: 5, icon: '🚌' },
      { name: 'Fadeyi Bus Stop', type: 'BRT Stop', price: 450, timeOffset: 20, icon: '🚌' },
      { name: 'Yaba Terminal', type: 'BRT Stop', price: 600, timeOffset: 32, icon: '🚌' },
      { name: 'CMS Terminal', type: 'Destination Stop', price: 750, timeOffset: 45, icon: '🚶‍♂️' }
    ]
  },
  r2: {
    title: 'Fastest Route',
    duration: '35 min',
    eta: '12:35 PM',
    fare: 1200,
    stops: [
      { name: 'Ikeja City Mall', type: 'Origin Stop', price: 0, timeOffset: 0, icon: '🚶‍♂️' },
      { name: 'Maryland Intersection', type: 'Danfo Boarding', price: 400, timeOffset: 5, icon: '🚐' },
      { name: 'Palmgrove Stop', type: 'Danfo Transit', price: 800, timeOffset: 15, icon: '🚐' },
      { name: 'Sabo Yaba Hub', type: 'Keke Connection', price: 1000, timeOffset: 25, icon: '🛺' },
      { name: 'Victoria Island Hub', type: 'Destination Stop', price: 1200, timeOffset: 35, icon: '🚶‍♂️' }
    ]
  },
  r3: {
    title: 'Cheapest Option',
    duration: '65 min',
    eta: '1:05 PM',
    fare: 450,
    stops: [
      { name: 'Ikeja City Mall', type: 'Origin Stop', price: 0, timeOffset: 0, icon: '🚶‍♂️' },
      { name: 'Mile 12 Rail Station', type: 'Train Boarding', price: 150, timeOffset: 15, icon: '🚃' },
      { name: 'Fadeyi Rail Station', type: 'Train Transit', price: 300, timeOffset: 45, icon: '🚃' },
      { name: 'CMS Terminal Hub', type: 'Destination Stop', price: 450, timeOffset: 65, icon: '🚶‍♂️' }
    ]
  }
};

export default function RouteDetails() {
  const { id } = useParams();
  const route = ROUTE_DETAILS_DATA[id] || ROUTE_DETAILS_DATA.r1;

  return (
    <div className="min-h-screen bg-surface pb-6 animate-fade-in">
      {/* Header with Map Background */}
      <div className="relative h-64 bg-navy-800 rounded-b-3xl overflow-hidden shadow-elevated">
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: `radial-gradient(rgba(255,255,255,0.2) 2px, transparent 2px)`,
          backgroundSize: '24px 24px'
        }} />
        
        {/* Route Line on Map */}
        <svg className="absolute inset-0 w-full h-full">
          <path d="M 20% 70% C 40% 60%, 60% 40%, 80% 30%" fill="none" stroke="#F5B731" strokeWidth="6" strokeDasharray="8,4" />
          <circle cx="20%" cy="70%" r="6" fill="#FFFFFF" />
          <circle cx="80%" cy="30%" r="6" fill="#10B981" />
        </svg>

        {/* Top Controls */}
        <div className="absolute top-0 left-0 right-0 p-4 pt-12 flex justify-between items-center bg-gradient-to-b from-navy-900/80 to-transparent">
          <Link to="/routes" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white">
              <Share2 size={18} />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-white">
              <MoreVertical size={18} />
            </button>
          </div>
        </div>

        {/* Route Info Overlay */}
        <div className="absolute bottom-4 left-4 right-4 glass-dark rounded-2xl p-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">{route.duration}</h2>
            <p className="text-white/70 text-sm">Arrive by {route.eta}</p>
          </div>
          <div className="text-right">
            <h2 className="text-xl font-bold text-gold">₦{route.fare}</h2>
            <p className="text-success text-sm flex items-center gap-1 justify-end"><ShieldCheck size={14} /> High Safety</p>
          </div>
        </div>
      </div>

      {/* Route Timeline */}
      <div className="p-6">
        <h3 className="font-bold text-text-primary mb-6">Journey Details & Bus Stops</h3>
        
        <div className="relative space-y-6 pl-8">
          <div className="absolute left-[11px] top-2 bottom-6 w-0.5 border-l-2 border-dashed border-surface-muted" />
          
          {route.stops.map((stop, index) => (
            <div key={index} className="relative">
              <div className="absolute -left-10 top-0 w-8 h-8 rounded-full border-2 border-navy-800 bg-surface-white flex items-center justify-center text-navy-800 z-10 font-bold text-sm shadow-sm">
                <span>{stop.icon}</span>
              </div>
              <div className="bg-surface-white rounded-xl p-4 shadow-card border border-surface-dim hover:border-gold/30 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-text-primary text-sm">{stop.name}</h4>
                    <p className="text-[10px] text-text-muted mt-1">{stop.type} • +{stop.timeOffset} mins</p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-navy-800 text-xs">₦{stop.price}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Action Bar */}
      <div className="sticky bottom-0 left-0 right-0 p-4 bg-surface-white border-t border-surface-dim shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 mt-6">
        <Link to="/navigation" className="btn btn-navy w-full py-4 text-base justify-center rounded-xl font-bold shadow-elevated gap-2">
          Start Live Navigation <NavigationIcon size={18} />
        </Link>
      </div>
    </div>
  );
}
