import React, { useState } from 'react';
import { MapPin, Tent, HeartHandshake, Navigation, Info, Phone } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface MapMarker {
  id: string;
  type: 'safe' | 'medical' | 'volunteer';
  x: number; // percentage
  y: number; // percentage
  title: string;
  description: string;
  contact?: string;
}

interface SafeMapProps {
  language?: Language;
}

const MARKERS: MapMarker[] = [
  { id: '1', type: 'safe', x: 20, y: 30, title: 'Central Relief Center', description: 'Shelter, Food, Water available. Capacity: 85%', contact: 'Emergency Hotline 1' },
  { id: '2', type: 'safe', x: 60, y: 50, title: 'City Hall Safe Zone', description: '24/7 Police protection. Dry rations.', contact: 'Emergency Hotline 2' },
  { id: '3', type: 'medical', x: 40, y: 60, title: 'Red Cross Medical Camp', description: 'First aid, Tetanus shots, General checkup.', contact: 'Medical Emergency' },
  { id: '4', type: 'volunteer', x: 75, y: 25, title: 'Psychosocial Support Team', description: 'Group therapy sessions every hour.', contact: 'Volunteer Coordinator' },
  { id: '5', type: 'volunteer', x: 30, y: 80, title: 'Community Kitchen', description: 'Hot meals served 3 times a day.', contact: 'N/A' },
];

const SafeMap: React.FC<SafeMapProps> = ({ language = 'EN' }) => {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [userLocation, setUserLocation] = useState({ x: 50, y: 50 });
  const t = translations[language].map;

  const getIcon = (type: string) => {
    switch (type) {
      case 'safe': return <Tent size={20} className="text-white" />;
      case 'medical': return <div className="font-bold text-white text-lg">+</div>;
      case 'volunteer': return <HeartHandshake size={20} className="text-white" />;
      default: return <MapPin size={20} />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'safe': return 'bg-green-600';
      case 'medical': return 'bg-red-600';
      case 'volunteer': return 'bg-blue-600';
      default: return 'bg-slate-600';
    }
  };

  const getTypeName = (type: string) => {
    return t.types[type] || type;
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-white p-8 rounded-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">{t.title}</h2>
          <p className="text-slate-300 max-w-2xl">
            {t.subtitle}
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-blue-900 to-transparent opacity-50"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Map Area */}
        <div className="lg:col-span-2 bg-slate-100 rounded-2xl relative overflow-hidden border border-slate-200 shadow-inner group">
          {/* Simulated Map Background */}
          <div className="absolute inset-0 opacity-10" 
               style={{ 
                 backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', 
                 backgroundSize: '20px 20px' 
               }}>
          </div>
          
          {/* Roads simulation */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 stroke-slate-400" strokeWidth="2" fill="none">
             <path d="M0,100 Q300,150 600,100 T1000,300" />
             <path d="M200,0 Q250,300 200,600" />
             <path d="M600,0 Q550,300 600,600" />
             <path d="M0,400 Q400,350 800,400" />
          </svg>

          {/* User Location */}
          <div 
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20"
            style={{ left: `${userLocation.x}%`, top: `${userLocation.y}%` }}
          >
            <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
            <div className="w-20 h-20 bg-blue-500/20 rounded-full absolute -translate-y-1/2 top-1/2 animate-ping"></div>
            <span className="bg-slate-800 text-white text-[10px] px-2 py-0.5 rounded-full mt-1 font-bold">You</span>
          </div>

          {/* Markers */}
          {MARKERS.map((marker) => (
            <button
              key={marker.id}
              onClick={() => setSelectedMarker(marker)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform hover:scale-110 z-10 ${selectedMarker?.id === marker.id ? 'scale-125 z-30' : ''}`}
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
            >
              <div className={`w-10 h-10 ${getColor(marker.type)} rounded-full shadow-lg flex items-center justify-center border-2 border-white`}>
                {getIcon(marker.type)}
              </div>
              <div className="bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-bold shadow-sm mt-1 whitespace-nowrap">
                {marker.title}
              </div>
            </button>
          ))}
          
          <div className="absolute bottom-4 right-4 bg-white p-2 rounded-lg shadow-md text-xs space-y-2">
             <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-600 rounded-full"></div> {t.types.safe}</div>
             <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-600 rounded-full"></div> {t.types.medical}</div>
             <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-600 rounded-full"></div> {t.types.volunteer}</div>
          </div>
        </div>

        {/* Info Panel */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col h-full">
          <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
            <Info size={20} className="text-teal-600" />
            {t.details}
          </h3>

          {selectedMarker ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-2 ${getColor(selectedMarker.type)}`}>
                  {getTypeName(selectedMarker.type).toUpperCase()}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 leading-tight">{selectedMarker.title}</h2>
              </div>
              
              <div className="space-y-4">
                <p className="text-slate-600 bg-slate-50 p-4 rounded-xl">
                  {selectedMarker.description}
                </p>
                
                {selectedMarker.contact && (
                  <div className="flex items-center gap-3 text-slate-700">
                    <Phone size={18} className="text-slate-400" />
                    <span className="font-mono font-medium">{selectedMarker.contact}</span>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-slate-100 mt-auto">
                <button className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-teal-700 transition-colors">
                  <Navigation size={18} />
                  {t.directions}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 text-center p-8">
              <MapPin size={48} className="mb-4 opacity-20" />
              <p>{t.select}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SafeMap;