import React, { useState, useRef, useEffect } from 'react';
import { Sun, CloudRain, Star, Heart, Smile, Music, BookOpen, PlayCircle, X, Volume2, Pause, Play, Maximize2, SkipForward, Loader2, WifiOff } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

type ActivityType = 'none' | 'story' | 'music' | 'balloon' | 'video';

interface KidsZoneProps {
  language: Language;
}

const KidsZone: React.FC<KidsZoneProps> = ({ language }) => {
  const [selectedFeeling, setSelectedFeeling] = useState<string | null>(null);
  const [activeActivity, setActiveActivity] = useState<ActivityType>('none');
  const t = translations[language].kids;

  const feelings = [
    { icon: '😨', label: 'Scared', color: 'bg-blue-100 border-blue-300' },
    { icon: '😢', label: 'Sad', color: 'bg-indigo-100 border-indigo-300' },
    { icon: '😠', label: 'Angry', color: 'bg-red-100 border-red-300' },
    { icon: '🙂', label: 'Okay', color: 'bg-green-100 border-green-300' },
  ];

  // --- Activity Components ---

  const StoryModal = ({ onClose }: { onClose: () => void }) => {
    const [page, setPage] = useState(0);
    const pages = [
      "Once upon a time, in a big green forest, lived a little elephant named Barnaby. Barnaby had big ears and a long trunk. He loved to splash in the river.",
      "One day, a big storm came. The sky turned grey and the thunder went BOOM! Barnaby was scared. He wanted to hide.",
      "Barnaby found a big leaf to hide under. But then he saw a tiny frog who was shivering. The frog was scared too.",
      "Barnaby remembered he was big and strong. He held the leaf over the frog to keep him dry. 'Don't worry,' Barnaby said. 'I will keep you safe.'",
      "Soon, the storm passed. The sun came out! The frog hopped happily. Barnaby realized that being brave doesn't mean you aren't scared. It means helping others even when you are."
    ];

    const speak = (text: string) => {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      // Basic language setting for TTS
      if (language === 'ES') utterance.lang = 'es-ES';
      else if (language === 'FR') utterance.lang = 'fr-FR';
      else if (language === 'HI') utterance.lang = 'hi-IN';
      else if (language === 'JP') utterance.lang = 'ja-JP';
      else utterance.lang = 'en-US';
      
      window.speechSynthesis.speak(utterance);
    };

    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-scale-in">
        <div className="bg-orange-50 w-full max-w-2xl rounded-3xl p-8 shadow-2xl relative border-4 border-orange-200">
          <button onClick={() => { window.speechSynthesis.cancel(); onClose(); }} className="absolute top-4 right-4 bg-white/50 p-2 rounded-full hover:bg-white"><X size={24} className="text-orange-800" /></button>
          
          <div className="text-center mb-6">
            <h2 className="text-3xl font-black text-orange-800 font-display">Brave Little Elephant</h2>
            <div className="text-6xl mt-4 animate-bounce">🐘</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm min-h-[150px] flex items-center justify-center text-center">
            <p className="text-xl font-medium text-slate-700 leading-relaxed">{pages[page]}</p>
          </div>

          <div className="flex justify-between items-center mt-6">
            <button 
              onClick={() => speak(pages[page])}
              className="flex items-center gap-2 text-orange-600 font-bold bg-orange-100 px-4 py-2 rounded-full hover:bg-orange-200"
            >
              <Volume2 size={20} /> Read to Me
            </button>

            <div className="flex gap-3">
              <button 
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
                className="px-6 py-3 bg-orange-200 text-orange-800 rounded-xl font-bold disabled:opacity-50"
              >
                Back
              </button>
              <button 
                onClick={() => {
                  if (page < pages.length - 1) setPage(p => p + 1);
                  else onClose();
                }}
                className="px-6 py-3 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600"
              >
                {page === pages.length - 1 ? 'Finish' : 'Next Page'}
              </button>
            </div>
          </div>
          <div className="text-center mt-4 text-orange-400 text-sm font-bold">Page {page + 1} of {pages.length}</div>
        </div>
      </div>
    );
  };

  const MusicModal = ({ onClose }: { onClose: () => void }) => {
    const isOffline = !navigator.onLine;
    const [playing, setPlaying] = useState(false);
    const [loading, setLoading] = useState(false);
    const [trackIndex, setTrackIndex] = useState(0);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Reliable MP3 sources
    const tracks = [
      { name: "Gentle Rain", url: "https://assets.mixkit.co/active_storage/sfx/2513/2513-preview.mp3" },
      { name: "Ocean Waves", url: "https://assets.mixkit.co/active_storage/sfx/1192/1192-preview.mp3" },
      { name: "Forest Birds", url: "https://assets.mixkit.co/active_storage/sfx/2434/2434-preview.mp3" },
      { name: "Soft Piano", url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=relaxing-music-vol1-124477.mp3" }
    ];

    const currentTrack = tracks[trackIndex];

    const togglePlay = async () => {
      if (!audioRef.current) return;
      
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        setLoading(true);
        try {
          await audioRef.current.play();
          setPlaying(true);
        } catch (error) {
          console.error("Playback failed", error);
        } finally {
          setLoading(false);
        }
      }
    };

    const nextTrack = () => {
      setPlaying(false);
      setTrackIndex((prev) => (prev + 1) % tracks.length);
    };

    // Auto-play when track changes if it was already playing or just resetting
    useEffect(() => {
        if(audioRef.current && !isOffline) {
            audioRef.current.load();
            if(playing) {
                setLoading(true);
                audioRef.current.play()
                  .then(() => setLoading(false))
                  .catch(() => {
                      setPlaying(false);
                      setLoading(false);
                  });
            }
        }
    }, [trackIndex]);

    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-scale-in">
        <div className="bg-purple-900 w-full max-w-md rounded-3xl p-8 shadow-2xl relative border-4 border-purple-700 text-white text-center overflow-hidden">
          <button onClick={() => { if(audioRef.current) audioRef.current.pause(); onClose(); }} className="absolute top-4 right-4 bg-white/20 p-2 rounded-full hover:bg-white/40 z-10"><X size={24} /></button>
          
          <h2 className="text-2xl font-bold mb-2">{t.music}</h2>
          
          {isOffline ? (
             <div className="py-12 flex flex-col items-center">
                <WifiOff size={48} className="text-purple-300 mb-4" />
                <p className="text-purple-200">Music needs internet connection.</p>
                <p className="text-sm text-purple-400 mt-2">Try the Balloon Game or Story Reader instead!</p>
             </div>
          ) : (
            <>
              <p className="text-purple-300 text-sm mb-6">{currentTrack.name}</p>
              <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
                 {/* Visualizer Rings */}
                 <div className={`absolute inset-0 border-4 border-purple-500 rounded-full ${playing ? 'animate-ping' : ''}`}></div>
                 <div className={`absolute inset-4 border-4 border-purple-400 rounded-full ${playing ? 'animate-pulse' : ''}`}></div>
                 <div className="relative z-10 w-32 h-32 bg-purple-600 rounded-full flex items-center justify-center shadow-lg transition-transform duration-500" style={{ transform: playing ? 'scale(1.1)' : 'scale(1)' }}>
                   {loading ? <Loader2 size={48} className="text-purple-200 animate-spin" /> : <Music size={48} className="text-purple-200" />}
                 </div>
              </div>

              <audio 
                ref={audioRef} 
                src={currentTrack.url}
                loop 
                onEnded={() => setPlaying(false)}
                onPause={() => setPlaying(false)}
                onPlay={() => setPlaying(true)}
                onWaiting={() => setLoading(true)}
                onCanPlay={() => setLoading(false)}
              />

              <div className="flex items-center justify-center gap-4">
                 <button 
                    onClick={togglePlay}
                    disabled={loading}
                    className="w-full py-4 bg-purple-500 hover:bg-purple-400 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? 'Loading...' : playing ? <><Pause size={24} /> Pause</> : <><Play size={24} /> Play</>}
                </button>
                <button 
                    onClick={nextTrack}
                    className="p-4 bg-purple-800 hover:bg-purple-700 rounded-2xl text-purple-200 transition-colors"
                    title="Next Sound"
                >
                    <SkipForward size={24} />
                </button>
              </div>
              <p className="mt-4 text-purple-300 text-sm">Close your eyes and listen...</p>
            </>
          )}
        </div>
      </div>
    );
  };

  const BalloonModal = ({ onClose }: { onClose: () => void }) => {
    const [size, setSize] = useState('md'); // sm, md, lg
    const [instruction, setInstruction] = useState('Get Ready...');

    useEffect(() => {
      const cycle = () => {
        setInstruction('Breathe In... 🌬️');
        setSize('lg');
        setTimeout(() => {
          setInstruction('Hold... ✋');
          setTimeout(() => {
             setInstruction('Breathe Out... 💨');
             setSize('sm');
          }, 2000);
        }, 4000);
      };

      cycle();
      const interval = setInterval(cycle, 10000); // 10s cycle
      return () => clearInterval(interval);
    }, []);

    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-scale-in">
        <div className="bg-sky-100 w-full max-w-md rounded-3xl p-8 shadow-2xl relative border-4 border-sky-200 text-center">
          <button onClick={onClose} className="absolute top-4 right-4 bg-white/50 p-2 rounded-full hover:bg-white"><X size={24} className="text-sky-800" /></button>
          
          <h2 className="text-3xl font-black text-sky-800 mb-2 font-display">{t.balloon}</h2>
          <p className="text-sky-600 mb-8">Make your belly big like a balloon!</p>

          <div className="h-64 flex items-center justify-center mb-8">
            <div 
              className={`bg-red-500 rounded-full shadow-xl transition-all duration-[4000ms] ease-in-out flex items-center justify-center relative
                ${size === 'sm' ? 'w-24 h-24' : 'w-64 h-64'}
              `}
            >
              <div className="absolute w-2 h-8 bg-red-400 -bottom-6 left-1/2 -translate-x-1/2 rounded-full"></div>
              <div className="absolute w-4 h-2 bg-white/30 top-1/4 left-1/4 rounded-full -rotate-45"></div>
              <span className="text-white font-bold text-2xl drop-shadow-md">
                 {size === 'lg' ? 'Big!' : 'Small'}
              </span>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-sky-700 animate-pulse">{instruction}</h3>
        </div>
      </div>
    );
  };

  const VideoModal = ({ onClose }: { onClose: () => void }) => {
    const isOffline = !navigator.onLine;
    return (
      <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-scale-in">
        <div className="bg-black w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl relative border-4 border-slate-800">
           <button onClick={onClose} className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-white/20 z-10"><X size={24} /></button>
           <div className="aspect-video w-full bg-slate-900 flex items-center justify-center">
             {isOffline ? (
                <div className="text-center p-8">
                   <WifiOff size={64} className="mx-auto text-slate-600 mb-4" />
                   <h3 className="text-white font-bold text-xl mb-2">Video Unavailable Offline</h3>
                   <p className="text-slate-400">Let's read a story or play the Balloon Game instead!</p>
                </div>
             ) : (
                <iframe 
                  width="100%" 
                  height="100%" 
                  src="https://www.youtube.com/embed/dJpIU1rSOFY?autoplay=1" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
             )}
           </div>
           <div className="p-4 bg-slate-900 text-white">
             <h3 className="font-bold text-lg">What Causes Earthquakes? | Dr. Binocs Show</h3>
             <p className="text-slate-400 text-sm">Learn how the earth moves and why it shakes sometimes.</p>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Modals */}
      {activeActivity === 'story' && <StoryModal onClose={() => setActiveActivity('none')} />}
      {activeActivity === 'music' && <MusicModal onClose={() => setActiveActivity('none')} />}
      {activeActivity === 'balloon' && <BalloonModal onClose={() => setActiveActivity('none')} />}
      {activeActivity === 'video' && <VideoModal onClose={() => setActiveActivity('none')} />}

      {/* Header */}
      <div className="bg-yellow-400 rounded-3xl p-8 text-center relative overflow-hidden shadow-lg border-4 border-yellow-200">
        <div className="relative z-10">
          <h1 className="text-4xl font-black text-yellow-900 mb-2 tracking-tight">{t.title}</h1>
          <p className="text-yellow-800 font-medium text-lg">{t.subtitle}</p>
        </div>
        <Sun className="absolute top-4 right-4 text-yellow-200 w-24 h-24 animate-spin-slow" />
        <CloudRain className="absolute bottom-4 left-4 text-yellow-500/30 w-16 h-16" />
      </div>

      {/* Emotion Check-in */}
      <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-slate-100 text-center">
        <h2 className="text-2xl font-bold text-slate-700 mb-6">{t.feeling}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {feelings.map((f) => (
            <button
              key={f.label}
              onClick={() => setSelectedFeeling(f.label)}
              className={`p-6 rounded-2xl border-2 transition-all transform hover:scale-105 ${
                selectedFeeling === f.label 
                  ? `${f.color} ring-4 ring-yellow-300 shadow-lg scale-105` 
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="text-5xl mb-2">{f.icon}</div>
              <span className="font-bold text-slate-700">{f.label}</span>
            </button>
          ))}
        </div>
        {selectedFeeling && (
          <div className="mt-6 p-4 bg-green-50 text-green-700 rounded-xl font-medium animate-in fade-in slide-in-from-bottom-2">
             It's okay to feel {selectedFeeling.toLowerCase()}. You are safe here. 🛡️
          </div>
        )}
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Story Time */}
        <div 
          onClick={() => setActiveActivity('story')}
          className="bg-orange-50 rounded-3xl p-6 border-2 border-orange-100 hover:border-orange-300 transition-colors cursor-pointer group hover:shadow-lg"
        >
          <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform">
            <BookOpen size={24} />
          </div>
          <h3 className="text-xl font-bold text-orange-900 mb-2">Brave Little Elephant</h3>
          <p className="text-orange-700/80 mb-4">A story about finding your herd after a storm.</p>
          <button className="px-4 py-2 bg-orange-400 text-white rounded-full font-bold text-sm hover:bg-orange-500 w-full shadow-sm">
            {t.story}
          </button>
        </div>

        {/* Calm Music */}
        <div 
          onClick={() => setActiveActivity('music')}
          className="bg-purple-50 rounded-3xl p-6 border-2 border-purple-100 hover:border-purple-300 transition-colors cursor-pointer group hover:shadow-lg"
        >
          <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
            <Music size={24} />
          </div>
          <h3 className="text-xl font-bold text-purple-900 mb-2">{t.music}</h3>
          <p className="text-purple-700/80 mb-4">Listen to rain (the friendly kind) and ocean waves.</p>
          <button className="px-4 py-2 bg-purple-400 text-white rounded-full font-bold text-sm hover:bg-purple-500 w-full shadow-sm">
            Play Music
          </button>
        </div>

        {/* Breathing Game */}
        <div 
          onClick={() => setActiveActivity('balloon')}
          className="bg-blue-50 rounded-3xl p-6 border-2 border-blue-100 hover:border-blue-300 transition-colors cursor-pointer group hover:shadow-lg"
        >
          <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
            <Smile size={24} />
          </div>
          <h3 className="text-xl font-bold text-blue-900 mb-2">{t.balloon}</h3>
          <p className="text-blue-700/80 mb-4">Pretend to blow up a giant balloon!</p>
          <button className="px-4 py-2 bg-blue-400 text-white rounded-full font-bold text-sm hover:bg-blue-500 w-full shadow-sm">
            Start Game
          </button>
        </div>

        {/* Videos */}
        <div 
          onClick={() => setActiveActivity('video')}
          className="bg-pink-50 rounded-3xl p-6 border-2 border-pink-100 hover:border-pink-300 transition-colors cursor-pointer group hover:shadow-lg"
        >
          <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center text-pink-600 mb-4 group-hover:scale-110 transition-transform">
            <PlayCircle size={24} />
          </div>
          <h3 className="text-xl font-bold text-pink-900 mb-2">Why did the ground shake?</h3>
          <p className="text-pink-700/80 mb-4">Professor Owl explains nature.</p>
          <button className="px-4 py-2 bg-pink-400 text-white rounded-full font-bold text-sm hover:bg-pink-500 w-full shadow-sm">
            {t.video}
          </button>
        </div>
      </div>
    </div>
  );
};

export default KidsZone;