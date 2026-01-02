import React, { useState, useEffect } from 'react';
import { 
  Home, 
  MessageSquare, 
  Heart, 
  Users, 
  BarChart2, 
  Phone, 
  Menu, 
  X, 
  MapPin,
  Zap,
  Smile,
  CloudOff,
  Accessibility,
  Map as MapIcon,
  ShieldCheck,
  Loader2,
  Sun,
  Moon,
  Cloud,
  Navigation,
  ChevronDown
} from 'lucide-react';
import ChatInterface from './components/ChatInterface';
import BreathingExercise from './components/BreathingExercise';
import CounselorFinder from './components/CounselorFinder';
import ImpactDashboard from './components/ImpactDashboard';
import KidsZone from './components/KidsZone';
import CommunityHub from './components/CommunityHub';
import CalmZone from './components/CalmZone';
import SafeMap from './components/SafeMap';
import { Language } from './types';
import { translations } from './translations';

type View = 'home' | 'chat' | 'calm' | 'connect' | 'data' | 'kids' | 'community' | 'map';

// Mock database for emergency numbers based on detection
const REGIONAL_CONFIG: Record<string, { police: string, alert: string, alertColor: string }> = {
  'United States': { police: '911', alert: 'Hurricane Warning: Florida Coast', alertColor: 'orange' },
  'United Kingdom': { police: '999', alert: 'Flood Warning: Northern England', alertColor: 'blue' },
  'India': { police: '112', alert: 'Monsoon Alert: Kerala Region', alertColor: 'teal' },
  'Japan': { police: '110', alert: 'Seismic Activity: Tōhoku Region', alertColor: 'red' },
  'Australia': { police: '000', alert: 'Bushfire Warning: NSW', alertColor: 'orange' },
  'Global': { police: '112', alert: 'Global Climate Watch: Severe Heatwave', alertColor: 'orange' }
};

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [safeMeActive, setSafeMeActive] = useState(false);
  const [isElderMode, setIsElderMode] = useState(false);
  const [showDailyCheckin, setShowDailyCheckin] = useState(true);
  const [greetingKey, setGreetingKey] = useState<'morning' | 'afternoon' | 'evening'>('morning');
  const [language, setLanguage] = useState<Language>('EN');

  // Location State
  const [locationStatus, setLocationStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [detectedCountry, setDetectedCountry] = useState('Global');
  
  // Safe Me Simulation States
  const [locationSending, setLocationSending] = useState(false);
  const [counselorConnected, setCounselorConnected] = useState(false);

  const t = translations[language];

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Set Greeting
    const hour = new Date().getHours();
    if (hour < 12) setGreetingKey('morning');
    else if (hour < 18) setGreetingKey('afternoon');
    else setGreetingKey('evening');

    // Auto-detect location on mount
    detectLocation();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const detectLocation = () => {
    setLocationStatus('loading');

    // For this specific demo environment, we strictly simulate to avoid 
    // getting stuck on the browser permission prompt which might be hidden.
    setTimeout(() => {
        const countries = ['United States', 'United Kingdom', 'India', 'Japan', 'Australia'];
        // Pick random for demo variety
        const randomCountry = countries[Math.floor(Math.random() * countries.length)];
        setDetectedCountry(randomCountry);
        setLocationStatus('success');
    }, 1500); 
  };

  const currentConfig = REGIONAL_CONFIG[detectedCountry] || REGIONAL_CONFIG['Global'];

  const handleSafeMe = () => {
    setSafeMeActive(true);
    setLocationSending(true);
    setTimeout(() => {
      setLocationSending(false);
      setCounselorConnected(true);
    }, 3000);
  };

  const navItems = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'chat', label: t.nav.chat, icon: MessageSquare },
    { id: 'calm', label: t.nav.calm, icon: Heart },
    { id: 'map', label: t.nav.map, icon: MapIcon },
    { id: 'connect', label: t.nav.connect, icon: Users },
    { id: 'community', label: t.nav.community, icon: Users },
    { id: 'kids', label: t.nav.kids, icon: Smile },
    { id: 'data', label: t.nav.data, icon: BarChart2 },
  ];

  const renderContent = () => {
    if (currentView === 'kids') return <KidsZone language={language} />;
    if (currentView === 'calm') return <CalmZone language={language} />;
    if (currentView === 'map') return <SafeMap language={language} />;
    if (currentView === 'community') return <CommunityHub userCountry={detectedCountry} language={language} />;

    switch (currentView) {
      case 'home':
        return (
          <div className="space-y-8 animate-slide-up">
            {/* Location & Alert Section */}
            <div className="flex flex-col md:flex-row gap-4">
               {/* Location Indicator */}
               <div className="glass-panel bg-white/50 px-4 py-3 rounded-xl flex items-center justify-between md:justify-start gap-4 border border-white/60 shadow-sm md:w-auto w-full min-w-[200px]">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${locationStatus === 'success' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'}`}>
                       {locationStatus === 'loading' ? <Loader2 size={18} className="animate-spin"/> : <MapPin size={18} />}
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{t.location}</p>
                      <div className="relative group">
                        <select 
                          value={detectedCountry}
                          onChange={(e) => {
                            setDetectedCountry(e.target.value);
                            setLocationStatus('success');
                          }}
                          className="font-bold text-slate-800 bg-transparent border-none p-0 pr-4 focus:ring-0 cursor-pointer appearance-none z-10 relative"
                        >
                          <option value="Global">Global</option>
                          <option value="United States">United States</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="India">India</option>
                          <option value="Japan">Japan</option>
                          <option value="Australia">Australia</option>
                        </select>
                        <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
               </div>

               {/* Dynamic Alert based on Country */}
               <div className={`flex-1 bg-${currentConfig.alertColor}-50/80 backdrop-blur-sm border-l-4 border-${currentConfig.alertColor}-400 p-4 rounded-r-xl flex items-start gap-3 shadow-sm transition-all duration-500`}>
                 <div className={`bg-${currentConfig.alertColor}-100 p-2 rounded-full text-${currentConfig.alertColor}-600`}>
                   <Zap size={20} />
                 </div>
                 <div>
                   <h4 className={`font-bold text-${currentConfig.alertColor}-900 font-display`}>{t.alert}</h4>
                   <p className={`text-sm text-${currentConfig.alertColor}-800/80`}>{currentConfig.alert} - Check local news.</p>
                 </div>
               </div>
            </div>

            {/* Modern Hero Section */}
            <div className={`relative overflow-hidden rounded-3xl shadow-2xl transition-all duration-500 ${isElderMode ? 'p-12' : 'p-8 md:p-12'}`}>
              <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-700 to-indigo-900"></div>
              {/* Animated Circles BG */}
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-teal-50 text-xs font-bold mb-6 border border-white/10 backdrop-blur-md">
                    <Sun size={12} /> {t.greeting[greetingKey]}, stay safe.
                  </div>
                  <h1 className={`font-display font-bold text-white mb-6 leading-tight drop-shadow-sm ${isElderMode ? 'text-5xl' : 'text-4xl md:text-5xl'}`}>
                    {t.hero.title}
                  </h1>
                  <p className={`text-teal-50/90 mb-8 leading-relaxed font-light ${isElderMode ? 'text-xl' : 'text-lg'}`}>
                    {t.hero.subtitle} <strong>{detectedCountry}</strong>.
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setCurrentView('chat')}
                      className={`bg-white text-teal-800 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 active:scale-95 ${isElderMode ? 'px-10 py-5 text-xl' : 'px-8 py-4'}`}
                    >
                      <MessageSquare size={isElderMode ? 24 : 20} />
                      {t.actions.chat}
                    </button>
                    <button 
                      onClick={() => setCurrentView('calm')}
                      className={`bg-teal-800/40 text-white border border-white/20 rounded-xl font-semibold hover:bg-teal-800/60 transition-all backdrop-blur-md flex items-center justify-center gap-2 ${isElderMode ? 'px-10 py-5 text-xl' : 'px-8 py-4'}`}
                    >
                      <Heart size={isElderMode ? 24 : 20} />
                      {t.actions.calm}
                    </button>
                  </div>
                </div>

                {/* Hero Illustration */}
                <div className="hidden md:block relative animate-float">
                  <div className="w-64 h-64 bg-gradient-to-tr from-teal-400/30 to-indigo-400/30 rounded-full backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-2xl">
                     <ShieldCheck size={100} className="text-white drop-shadow-lg" />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl animate-scale-in" style={{animationDelay: '0.5s'}}>
                    <div className="flex items-center gap-2 text-teal-800 font-bold">
                       <Users size={20} />
                       <span>Global Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="glass-card p-6 rounded-2xl hover:border-teal-200 transition-all duration-300 group">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <h3 className={`font-bold text-slate-800 mb-3 font-display ${isElderMode ? 'text-2xl' : 'text-xl'}`}>{t.cards.emergency}</h3>
                <ul className={`space-y-3 font-medium text-slate-600 ${isElderMode ? 'text-lg' : 'text-sm'}`}>
                  <li className="flex justify-between items-center bg-slate-50 p-2 rounded-lg">
                    <span>{detectedCountry} Police</span>
                    <a href={`tel:${currentConfig.police}`} className="bg-orange-100 text-orange-700 px-3 py-1 rounded-md font-bold hover:bg-orange-200">{currentConfig.police}</a>
                  </li>
                  <li className="flex justify-between items-center bg-slate-50 p-2 rounded-lg">
                    <span>Intl. Red Cross</span>
                    <button 
                      onClick={handleSafeMe} 
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-md font-bold hover:bg-blue-200 transition-colors"
                    >
                      {t.actions.sos}
                    </button>
                  </li>
                </ul>
              </div>

              <div 
                className="glass-card p-6 rounded-2xl hover:border-indigo-200 transition-all duration-300 cursor-pointer group relative overflow-hidden" 
                onClick={() => setCurrentView('community')}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150"></div>
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-4 relative z-10 group-hover:rotate-12 transition-transform">
                  <Users size={24} />
                </div>
                <h3 className={`font-bold text-slate-800 mb-2 font-display relative z-10 ${isElderMode ? 'text-2xl' : 'text-xl'}`}>{t.cards.community}</h3>
                <p className="text-slate-500 mb-4 text-sm relative z-10">
                   {t.cards.communityDesc} <strong>{detectedCountry}</strong>.
                </p>
                <span className="text-indigo-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all relative z-10">
                  {t.cards.findGroup} <Users size={14} />
                </span>
              </div>

               <div className="col-span-1 md:col-span-2 lg:col-span-1">
                 <BreathingExercise language={language} />
               </div>
            </div>
          </div>
        );
      case 'chat':
        return <ChatInterface isElderMode={isElderMode} language={language} />;
      case 'connect':
        return <CounselorFinder language={language} />;
      case 'data':
        return <ImpactDashboard language={language} />;
      default:
        return <div>Section not found</div>;
    }
  };

  return (
    <div className={`min-h-screen font-sans ${isElderMode ? 'text-lg' : 'text-base'}`}>
      
      {/* Safe Me Overlay */}
      {safeMeActive && (
        <div className="fixed inset-0 z-[100] bg-red-600 flex flex-col items-center justify-center text-white p-6 animate-in fade-in duration-300">
           <button onClick={() => setSafeMeActive(false)} className="absolute top-6 right-6 text-white/80 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors">
              <X size={32} />
           </button>
           
           <div className="relative mb-8">
             <div className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-75"></div>
             <ShieldCheck size={80} className="relative z-10 animate-bounce" />
           </div>
           
           <h2 className="text-4xl font-display font-bold mb-4 text-center">Safe Me Emergency</h2>
           <p className="text-red-200 mb-8 font-medium">Location detected: {detectedCountry}</p>
           
           {locationSending ? (
             <div className="text-center space-y-6">
               <div className="flex items-center justify-center gap-3 text-2xl font-semibold bg-red-700/50 px-6 py-3 rounded-full border border-red-400/30">
                 <Loader2 className="animate-spin" size={28} />
                 Triangulating Position...
               </div>
               <p className="opacity-90 text-lg font-medium">Transmitting coordinates to Global Disaster Response...</p>
             </div>
           ) : counselorConnected ? (
             <div className="text-center space-y-6 max-w-md animate-scale-in">
               <div className="glass-panel bg-white/10 p-8 rounded-3xl border-white/20 shadow-2xl">
                 <h3 className="text-3xl font-bold mb-3">Help is en route.</h3>
                 <p className="mb-6 text-lg">Nearest volunteer unit in {detectedCountry} has been alerted.</p>
                 <div className="flex flex-col gap-3">
                    <button className="bg-white text-red-600 px-6 py-4 rounded-xl font-bold shadow-lg hover:bg-red-50 transition-colors w-full text-lg">
                      Call Crisis Counselor
                    </button>
                    <button className="bg-red-800 text-white px-6 py-4 rounded-xl font-bold shadow-lg border border-red-400 hover:bg-red-900 transition-colors w-full">
                       Message Response Team
                    </button>
                 </div>
               </div>
             </div>
           ) : null}
        </div>
      )}

      {/* Daily Check-in Modal */}
      {showDailyCheckin && currentView === 'home' && !safeMeActive && (
         <div className="fixed bottom-6 right-6 z-50 glass-card bg-white/90 p-6 rounded-2xl shadow-2xl border-t-4 border-teal-500 max-w-xs animate-slide-up">
            <div className="flex justify-between items-start mb-4">
               <h3 className="font-bold text-slate-800 font-display text-lg">Daily Check-in</h3>
               <button onClick={() => setShowDailyCheckin(false)} className="text-slate-400 hover:text-slate-600 transition-colors"><X size={18} /></button>
            </div>
            <p className="text-sm text-slate-500 mb-6 font-medium">How are you feeling right now?</p>
            <div className="flex justify-between gap-1">
               {['😊', '😐', '😔', '😫'].map(emoji => (
                 <button 
                   key={emoji} 
                   onClick={() => setShowDailyCheckin(false)} 
                   className="text-3xl hover:scale-125 transition-transform p-2 hover:bg-slate-100 rounded-xl"
                 >
                   {emoji}
                 </button>
               ))}
            </div>
         </div>
      )}

      {/* Mobile Header */}
      <div className="md:hidden glass-panel sticky top-0 z-40 px-4 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center text-white font-bold shadow-md">R</div>
          <span className="font-display font-bold text-slate-800 text-lg">ResiliAid</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleSafeMe}
            className="bg-red-500 text-white p-2.5 rounded-xl font-bold shadow-lg shadow-red-200 animate-pulse-slow active:scale-95 transition-transform"
          >
            <ShieldCheck size={20} />
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600 p-1 hover:bg-slate-100 rounded-lg">
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className={`
          fixed md:sticky top-0 h-screen w-72 glass-panel border-r border-slate-200/50 p-6 z-40 transition-transform duration-300 ease-in-out flex flex-col
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} md:bg-white/80
        `}>
          <div className="hidden md:flex items-center gap-3 mb-12 px-2">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">R</div>
            <span className="font-display font-bold text-2xl text-slate-800 tracking-tight">ResiliAid</span>
          </div>

          <nav className="space-y-2 flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id as View);
                    setMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 font-medium group
                    ${isActive 
                      ? 'bg-teal-50 text-teal-700 shadow-sm border border-teal-100' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 hover:pl-5'
                    }
                  `}
                >
                  <Icon size={20} className={`transition-colors ${isActive ? 'text-teal-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="mt-auto space-y-4 pt-6 border-t border-slate-200/50">
             <button 
               onClick={() => setIsElderMode(!isElderMode)}
               className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${isElderMode ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
             >
               <span className="flex items-center gap-2 font-medium"><Accessibility size={16} /> {t.elderMode}</span>
               <div className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-300 ${isElderMode ? 'bg-indigo-500' : 'bg-slate-300'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${isElderMode ? 'translate-x-4' : ''}`}></div>
               </div>
             </button>

             <div className="bg-slate-100/50 p-1 rounded-xl grid grid-cols-4 gap-1">
              {['EN', 'ES', 'FR', 'HI', 'AR', 'IT', 'JP'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang as Language)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-bold transition-all ${language === lang ? 'bg-teal-500 text-white shadow-sm' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8 lg:p-10 max-w-7xl mx-auto w-full relative min-h-screen">
          
          {/* Offline Banner */}
          {isOffline && (
            <div className="bg-slate-800/90 backdrop-blur text-white px-4 py-3 rounded-xl mb-6 flex items-center justify-center gap-2 text-sm font-medium animate-pulse shadow-lg">
              <CloudOff size={18} /> You are offline. Accessing cached Safe Mode.
            </div>
          )}

          {/* Desktop Top Bar */}
          <div className="hidden md:flex justify-between items-center mb-8">
             <div>
               <h2 className="text-2xl font-display font-bold text-slate-800 animate-slide-up">
                 {navItems.find(n => n.id === currentView)?.label}
               </h2>
             </div>
             <div className="flex items-center gap-4">
               <button 
                 onClick={handleSafeMe}
                 className="group bg-red-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-200 hover:shadow-red-300 active:scale-95"
               >
                  <ShieldCheck size={18} className="group-hover:animate-bounce" />
                  {t.actions.safeMe}
               </button>
               <div className="glass-panel bg-white px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 flex items-center gap-2 shadow-sm border border-slate-100">
                  <Phone size={16} className="text-teal-600" />
                  {t.actions.sos}
               </div>
             </div>
          </div>

          <div className="animate-slide-up" style={{animationDelay: '0.1s'}}>
            {renderContent()}
          </div>
        </main>
      </div>

    </div>
  );
}

export default App;