import React from 'react';
import { Users, MessageCircle, MapPin, Globe } from 'lucide-react';
import { CommunityRoom, Language } from '../types';
import { translations } from '../translations';

interface CommunityHubProps {
  userCountry?: string;
  language?: Language;
}

const ROOMS: CommunityRoom[] = [
  { id: '1', name: 'Global Flood Support', topic: 'Sharing relief updates', activeUsers: 1240, region: 'International' },
  { id: '2', name: 'USA Wildfire Recovery', topic: 'Cleanup coordination', activeUsers: 850, region: 'United States' },
  { id: '3', name: 'Mothers Support Circle', topic: 'Parenting during crisis', activeUsers: 420, region: 'Global' },
  { id: '4', name: 'Caribbean Hurricane Relief', topic: 'Rebuilding homes', activeUsers: 560, region: 'Caribbean' },
  { id: '5', name: 'Japan Earthquake Survivors', topic: 'Safety check-ins', activeUsers: 300, region: 'Japan' },
  { id: '6', name: 'India Monsoon Aid', topic: 'Supply distribution', activeUsers: 900, region: 'India' },
];

const CommunityHub: React.FC<CommunityHubProps> = ({ userCountry = 'Global', language = 'EN' }) => {
  const t = translations[language].community;

  // Sort rooms: Matches country first, then Global/International
  const sortedRooms = [...ROOMS].sort((a, b) => {
    const aMatch = a.region === userCountry ? 2 : (a.region === 'International' || a.region === 'Global') ? 1 : 0;
    const bMatch = b.region === userCountry ? 2 : (b.region === 'International' || b.region === 'Global') ? 1 : 0;
    return bMatch - aMatch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-indigo-900 text-white p-8 rounded-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
             <Globe size={20} className="text-indigo-300" />
             <h2 className="text-2xl font-bold">{t.title}</h2>
          </div>
          <p className="text-indigo-200 max-w-2xl">
            {t.subtitle} <strong>{userCountry}</strong>. {t.alone}
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-indigo-600 to-transparent opacity-30"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedRooms.map((room) => {
          const isLocal = room.region === userCountry;
          return (
            <div key={room.id} className={`bg-white p-6 rounded-xl shadow-sm border transition-all cursor-pointer group ${isLocal ? 'border-indigo-200 ring-2 ring-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium mb-2 ${isLocal ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
                    <MapPin size={10} /> {room.region}
                  </span>
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{room.name}</h3>
                  <p className="text-slate-500 text-sm mt-1">{room.topic}</p>
                </div>
                <div className="flex items-center gap-1 text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">
                  <Users size={14} />
                  <span className="text-xs font-medium">{room.activeUsers}</span>
                </div>
              </div>
              <button className="w-full py-2.5 bg-slate-50 text-slate-700 font-medium rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-all flex items-center justify-center gap-2">
                <MessageCircle size={18} />
                {t.join}
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex items-start gap-3">
        <div className="bg-orange-100 p-2 rounded-lg text-orange-600 mt-1">
          <Users size={20} />
        </div>
        <div>
          <h4 className="font-semibold text-orange-800">{t.guidelines}</h4>
          <p className="text-sm text-orange-700/80 mt-1">
            {t.guidelinesText}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CommunityHub;