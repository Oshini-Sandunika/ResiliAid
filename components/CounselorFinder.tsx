import React, { useState } from 'react';
import { MapPin, Star, MessageCircle, Phone, Video, User } from 'lucide-react';
import { Counselor, Language } from '../types';
import { translations } from '../translations';

interface CounselorFinderProps {
  language?: Language;
}

const MOCK_COUNSELORS: Counselor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Miller',
    title: 'Clinical Psychologist',
    specialty: ['Trauma', 'Anxiety', 'Disaster Relief'],
    image: 'https://picsum.photos/200/200?random=1',
    available: true,
    languages: ['EN', 'ES'],
    location: 'New York, USA (Online Available)'
  },
  {
    id: '2',
    name: 'Mr. Kumar Rajendran',
    title: 'Licensed Counselor',
    specialty: ['Grief', 'Child Psychology'],
    image: 'https://picsum.photos/200/200?random=2',
    available: true,
    languages: ['EN', 'HI'],
    location: 'Mumbai, India (Online Available)'
  },
  {
    id: '3',
    name: 'Ms. Elena Rossi',
    title: 'Psychosocial Support Officer',
    specialty: ['PTSD', 'Family Therapy'],
    image: 'https://picsum.photos/200/200?random=3',
    available: false,
    languages: ['IT', 'EN'],
    location: 'Rome, Italy'
  },
  {
    id: '4',
    name: 'Dr. Kenji Tanaka',
    title: 'Trauma Specialist',
    specialty: ['Disaster Relief', 'Anxiety'],
    image: 'https://picsum.photos/200/200?random=4',
    available: true,
    languages: ['JP', 'EN'],
    location: 'Tokyo, Japan (Online Available)'
  },
  {
    id: '5',
    name: 'Ms. Amina Khalil',
    title: 'Crisis Counselor',
    specialty: ['Grief', 'Community Support'],
    image: 'https://picsum.photos/200/200?random=5',
    available: true,
    languages: ['AR', 'EN', 'FR'],
    location: 'Cairo, Egypt (Online Available)'
  }
];

const CounselorFinder: React.FC<CounselorFinderProps> = ({ language = 'EN' }) => {
  const [filter, setFilter] = useState('All');
  const t = translations[language].counselors;

  const filteredCounselors = filter === 'All' 
    ? MOCK_COUNSELORS 
    : MOCK_COUNSELORS.filter(c => c.specialty.includes(filter));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{t.title}</h2>
          <p className="text-slate-500">{t.subtitle}</p>
        </div>
        <select 
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-white border border-slate-300 text-slate-700 text-sm rounded-lg focus:ring-teal-500 focus:border-teal-500 block p-2.5"
        >
          <option value="All">{t.filter}</option>
          <option value="Trauma">Trauma</option>
          <option value="Child Psychology">Child Support</option>
          <option value="Grief">Grief Counseling</option>
          <option value="Disaster Relief">Disaster Relief</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCounselors.map((counselor) => (
          <div key={counselor.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-teal-50 shrink-0 bg-slate-100">
                   <img 
                     src={counselor.image} 
                     alt={counselor.name} 
                     className="w-full h-full object-cover" 
                     onError={(e) => {
                       e.currentTarget.style.display = 'none';
                       e.currentTarget.nextElementSibling?.classList.remove('hidden');
                     }}
                   />
                   <div className="hidden absolute inset-0 flex items-center justify-center text-slate-400 bg-slate-100">
                      <User size={32} />
                   </div>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{counselor.name}</h3>
                  <p className="text-sm text-teal-600 font-medium">{counselor.title}</p>
                  <div className="flex gap-1 mt-1 text-xs text-slate-500">
                    {counselor.languages.join(' • ')}
                  </div>
                </div>
              </div>
              
              <div className="mt-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {counselor.specialty.map(s => (
                    <span key={s} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                  <MapPin size={16} />
                  <span>{counselor.location}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm font-bold text-slate-700">4.9</span>
                </div>
                <div className="flex gap-2">
                   <button className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors">
                      <MessageCircle size={20} />
                   </button>
                   <button className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2">
                      <Video size={16} /> {t.connect}
                   </button>
                </div>
              </div>
            </div>
            {counselor.available ? (
               <div className="bg-green-50 px-4 py-1.5 text-center text-xs font-medium text-green-700">
                  {t.available}
               </div>
            ) : (
                <div className="bg-slate-50 px-4 py-1.5 text-center text-xs font-medium text-slate-500">
                  {t.offline}
               </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CounselorFinder;