import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Users, AlertCircle, Heart, Map as MapIcon, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface ImpactDashboardProps {
  language?: Language;
}

const MOOD_DATA = [
  { name: 'Day 1', Fear: 80, Anxiety: 65, Hope: 20 },
  { name: 'Day 2', Fear: 70, Anxiety: 75, Hope: 25 },
  { name: 'Day 3', Fear: 60, Anxiety: 70, Hope: 35 },
  { name: 'Day 4', Fear: 45, Anxiety: 60, Hope: 50 },
  { name: 'Day 5', Fear: 30, Anxiety: 45, Hope: 65 },
];

const REGIONAL_ISSUES = [
  { region: 'Southeast Asia', Requests: 420 },
  { region: 'North America', Requests: 380 },
  { region: 'Europe', Requests: 210 },
  { region: 'South America', Requests: 300 },
];

const REGION_RISK = [
  { id: 'sea', name: 'SE Asia', risk: 'high', color: 'bg-red-500' },
  { id: 'na', name: 'N. America', risk: 'high', color: 'bg-red-400' },
  { id: 'eu', name: 'Europe', risk: 'medium', color: 'bg-orange-400' },
  { id: 'sa', name: 'S. America', risk: 'medium', color: 'bg-orange-300' },
  { id: 'af', name: 'Africa', risk: 'low', color: 'bg-yellow-300' },
  { id: 'aus', name: 'Oceania', risk: 'low', color: 'bg-green-300' },
  { id: 'me', name: 'Middle East', risk: 'low', color: 'bg-green-200' },
  { id: 'ea', name: 'East Asia', risk: 'high', color: 'bg-red-500' },
];

const StatCard: React.FC<{ title: string; value: string; trend: string; icon: React.ReactNode; color: string }> = ({ title, value, trend, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-2">{value}</h3>
      </div>
      <div className={`p-3 rounded-lg ${color} bg-opacity-10 text-opacity-100`}>
        {icon}
      </div>
    </div>
    <span className="text-xs font-medium text-green-600 mt-4 block">{trend}</span>
  </div>
);

const ImpactDashboard: React.FC<ImpactDashboardProps> = ({ language = 'EN' }) => {
  const t = translations[language].impact;

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-white p-8 rounded-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">{t.title}</h2>
          <p className="text-slate-300 max-w-2xl">
            {t.subtitle}
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-teal-900 to-transparent opacity-50"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title={t.stats.sessions} value="12,480" trend="+12%" icon={<Users size={20} className="text-blue-600" />} color="bg-blue-600" />
        <StatCard title={t.stats.interventions} value="142" trend="-5%" icon={<AlertCircle size={20} className="text-red-600" />} color="bg-red-600" />
        <StatCard title={t.stats.stress} value="6.4/10" trend="▼" icon={<Activity size={20} className="text-orange-600" />} color="bg-orange-600" />
        <StatCard title={t.stats.resources} value="35k+" trend="+24%" icon={<Heart size={20} className="text-teal-600" />} color="bg-teal-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Heatmap Visualization */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">{t.heatmap.title}</h3>
            <div className="flex gap-2 text-xs">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> {t.heatmap.high}</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-400"></span> {t.heatmap.medium}</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-300"></span> {t.heatmap.low}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-3">
             {REGION_RISK.map((d) => (
               <div key={d.id} className={`${d.color} p-4 rounded-lg text-white/90 relative overflow-hidden group hover:scale-105 transition-transform cursor-pointer`}>
                 <h4 className="font-bold relative z-10">{d.name}</h4>
                 <span className="text-xs font-medium uppercase opacity-80 relative z-10">{t.heatmap[d.risk as keyof typeof t.heatmap]}</span>
                 <ArrowUpRight className="absolute top-2 right-2 opacity-0 group-hover:opacity-50 transition-opacity" size={16} />
               </div>
             ))}
          </div>
          <p className="text-xs text-slate-400 mt-4">{t.heatmap.desc}</p>
        </div>

        {/* Regional Stats */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">{t.requests}</h3>
          <div className="h-[250px]">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REGIONAL_ISSUES} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="region" type="category" stroke="#475569" fontSize={13} tickLine={false} axisLine={false} width={80} />
                <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px' }} />
                <Bar dataKey="Requests" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sentiment Trend */}
        <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">{t.sentiment}</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOOD_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFear" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHope" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="Fear" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorFear)" />
                <Area type="monotone" dataKey="Hope" stroke="#14b8a6" strokeWidth={2} fillOpacity={1} fill="url(#colorHope)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImpactDashboard;