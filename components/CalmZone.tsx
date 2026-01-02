import React, { useState, useEffect, useRef } from 'react';
import { Heart, Sun, Droplets, Sparkles, X, Brain, Wind, Zap, Gift, BookOpen, Music, PlayCircle, Leaf, ArrowRight, PenTool, Eye, Hand, Activity, Palette, Puzzle, Smile, Move, Anchor, Volume2, Mic, StopCircle, Headphones, Loader2, WifiOff } from 'lucide-react';
import BreathingExercise from './BreathingExercise';
import { generateSafePlaceContent, generateSpeech } from '../services/geminiService';
import { Language } from '../types';
import { translations } from '../translations';

// --- Types ---
type PetStage = 'seed' | 'sprout' | 'bud' | 'flower' | 'tree';
type ToolType = 'none' | 'grounding' | 'art' | 'tapping' | 'matching' | 'breathing' | 'emotions' | 'visualization';

interface CalmZoneProps {
  language?: Language;
}

// --- Assets / Constants ---
const PET_EMOJIS: Record<PetStage, string> = {
  seed: '🌱',
  sprout: '🌿',
  bud: '🌷',
  flower: '🌻',
  tree: '🌳'
};

const LEVELS = {
  seed: 0,
  sprout: 50,
  bud: 150,
  flower: 300,
  tree: 500
};

// --- Audio Helper Functions ---
function base64ToBytes(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodePCM(base64: string, ctx: AudioContext, sampleRate: number = 24000): Promise<AudioBuffer> {
  const bytes = base64ToBytes(base64);
  let finalBytes = bytes;
  if (bytes.length % 2 !== 0) {
    const aligned = new Uint8Array(bytes.length + 1);
    aligned.set(bytes);
    finalBytes = aligned;
  }
  const bufferCopy = finalBytes.buffer.slice(finalBytes.byteOffset, finalBytes.byteOffset + finalBytes.byteLength);
  const dataInt16 = new Int16Array(bufferCopy);
  const numChannels = 1;
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

// --- Sub-Component: 5-4-3-2-1 Grounding Tool ---
const GroundingTool: React.FC<{ onComplete: (score: number) => void, onClose: () => void, texts: any }> = ({ onComplete, onClose, texts }) => {
  const [step, setStep] = useState(5);
  const steps = [
    { count: 5, label: texts.see, icon: Eye, color: 'text-blue-500', bg: 'bg-blue-50' },
    { count: 4, label: texts.touch, icon: Hand, color: 'text-teal-500', bg: 'bg-teal-50' },
    { count: 3, label: texts.hear, icon: Music, color: 'text-purple-500', bg: 'bg-purple-50' },
    { count: 2, label: texts.smell, icon: Wind, color: 'text-orange-500', bg: 'bg-orange-50' },
    { count: 1, label: texts.taste, icon: Smile, color: 'text-pink-500', bg: 'bg-pink-50' },
  ];
  const current = steps.find(s => s.count === step) || steps[0];
  const nextStep = () => {
    if (step > 1) { setStep(s => s - 1); } else { onComplete(50); }
  };

  return (
    <div className="absolute inset-0 bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center animate-scale-in">
       <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full"><X size={24} /></button>
       <h3 className="text-2xl font-bold font-display text-slate-800 mb-2">{texts.title}</h3>
       <p className="text-slate-500 mb-8 max-w-xs mx-auto">{texts.instruction} {current.count} {current.label.toLowerCase()}.</p>
       <div className={`w-32 h-32 ${current.bg} rounded-full flex items-center justify-center mb-6 shadow-sm transition-all duration-500`}>
          <current.icon size={48} className={current.color} />
       </div>
       <h2 className="text-4xl font-bold text-slate-900 mb-2 font-display">{step}</h2>
       <h4 className={`text-xl font-bold ${current.color} mb-8 uppercase tracking-wide`}>{current.label}</h4>
       <button onClick={nextStep} className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-lg">{step === 1 ? texts.finish : texts.next}</button>
    </div>
  );
};

// --- Sub-Component: Art Therapy ---
const DoodleBoard: React.FC<{ onClose: () => void, texts: any }> = ({ onClose, texts }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#0d9488');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 5; }
    }
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => { setIsDrawing(true); draw(e); };
  const stopDrawing = () => { setIsDrawing(false); const ctx = canvasRef.current?.getContext('2d'); ctx?.beginPath(); };
  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ('clientX' in e ? e.clientX : e.touches[0].clientX) - rect.left;
    const y = ('clientY' in e ? e.clientY : e.touches[0].clientY) - rect.top;
    ctx.strokeStyle = color;
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  return (
    <div className="absolute inset-0 bg-white rounded-3xl overflow-hidden flex flex-col">
       <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h3 className="font-bold text-slate-700 flex items-center gap-2"><Palette size={18} /> {texts.title}</h3>
          <button onClick={onClose}><X size={24} className="text-slate-400" /></button>
       </div>
       <canvas ref={canvasRef} onMouseDown={startDrawing} onMouseUp={stopDrawing} onMouseMove={draw} onTouchStart={startDrawing} onTouchEnd={stopDrawing} onTouchMove={draw} className="flex-1 touch-none cursor-crosshair bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-10" />
       <div className="p-4 border-t border-slate-100 flex justify-center gap-4 bg-white">
          {['#0d9488', '#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#000000'].map(c => (
            <button key={c} onClick={() => setColor(c)} className={`w-8 h-8 rounded-full border-2 ${color === c ? 'border-slate-800 scale-110' : 'border-transparent'}`} style={{ backgroundColor: c }} />
          ))}
          <button onClick={() => { const canvas = canvasRef.current; const ctx = canvas?.getContext('2d'); ctx?.clearRect(0, 0, canvas!.width, canvas!.height); }} className="px-3 py-1 bg-slate-200 rounded-lg text-xs font-bold text-slate-600">{texts.clear}</button>
       </div>
    </div>
  );
};

// --- Sub-Component: Tapping Guide ---
const TappingGuide: React.FC<{ onClose: () => void, texts: any }> = ({ onClose, texts }) => {
  const [point, setPoint] = useState(0);
  const points = texts.points.map((name: string, i: number) => ({ name, text: texts.statements[i] }));

  return (
    <div className="absolute inset-0 bg-indigo-50 rounded-3xl p-8 flex flex-col items-center justify-center text-center">
       <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-indigo-100 rounded-full"><X size={24} className="text-indigo-900" /></button>
       <h3 className="text-xl font-bold text-indigo-900 mb-6 font-display">{texts.title}</h3>
       <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-8 relative shadow-md">
          <div className="absolute inset-0 border-4 border-indigo-100 rounded-full animate-ping opacity-20"></div>
          <Hand size={64} className="text-indigo-500" />
          <div className="absolute -bottom-4 bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-bold">{points[point].name}</div>
       </div>
       <p className="text-xl text-indigo-800 font-medium mb-8 max-w-xs h-16">{texts.instruction} <br/> <span className="font-bold italic">"{points[point].text}"</span></p>
       <button onClick={() => setPoint(p => (p + 1) % points.length)} className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg">{texts.next}</button>
    </div>
  );
};

// --- Sub-Component: Matching Game ---
const FocusFlip: React.FC<{ onComplete: (score: number) => void, onClose: () => void, texts: any }> = ({ onComplete, onClose, texts }) => {
  const EMOJIS = ['🦁', '🦊', '🐼', '🐨', '🦁', '🦊', '🐼', '🐨'];
  const [cards, setCards] = useState<{id: number, emoji: string, flipped: boolean, matched: boolean}[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);

  useEffect(() => {
    const shuffled = [...EMOJIS].sort(() => Math.random() - 0.5).map((emoji, id) => ({ id, emoji, flipped: false, matched: false }));
    setCards(shuffled);
  }, []);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].flipped || cards[index].matched) return;
    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);
    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);
    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          newCards[first].matched = true; newCards[second].matched = true; setCards([...newCards]); setFlippedIndices([]);
          setMatches(m => { const newM = m + 1; if (newM === 4) setTimeout(() => onComplete(100), 500); return newM; });
        }, 500);
      } else {
        setTimeout(() => { newCards[first].flipped = false; newCards[second].flipped = false; setCards([...newCards]); setFlippedIndices([]); }, 1000);
      }
    }
  };

  return (
    <div className="absolute inset-0 bg-orange-50 rounded-3xl p-6 flex flex-col items-center justify-center">
      <div className="flex justify-between w-full mb-6"><h3 className="font-bold text-orange-900 text-2xl font-display">{texts.title}</h3><button onClick={onClose}><X size={24} className="text-orange-400 hover:text-orange-600" /></button></div>
      <div className="grid grid-cols-4 gap-4 w-full max-w-sm aspect-square">
        {cards.map((card, i) => (
          <button key={i} onClick={() => handleCardClick(i)} className={`rounded-2xl text-4xl flex items-center justify-center transition-all duration-500 transform ${card.flipped || card.matched ? 'bg-white rotate-y-180 shadow-lg scale-105' : 'bg-orange-200 hover:bg-orange-300'}`} disabled={card.matched}>{(card.flipped || card.matched) ? card.emoji : ''}</button>
        ))}
      </div>
    </div>
  );
};

// --- Sub-Component: Emotion Cards ---
const EmotionCards: React.FC<{ onClose: () => void, texts: any }> = ({ onClose, texts }) => {
  const [current, setCurrent] = useState(0);
  const emotions = texts.cards;
  const playNarration = (text: string) => {
    if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text); utterance.rate = 0.9; window.speechSynthesis.speak(utterance); }
  };
  return (
    <div className="absolute inset-0 bg-pink-50 rounded-3xl p-8 flex flex-col items-center justify-center text-center">
       <button onClick={() => { window.speechSynthesis.cancel(); onClose(); }} className="absolute top-4 right-4 p-2 hover:bg-pink-100 rounded-full"><X size={24} className="text-pink-900" /></button>
       <h3 className="text-lg font-bold text-pink-900 mb-8 font-display">{texts.title}</h3>
       <div className="bg-white p-8 rounded-2xl shadow-xl border border-pink-100 w-full max-w-xs h-80 flex flex-col items-center justify-center transition-all">
          <h2 className="text-3xl font-bold text-pink-600 mb-4">{emotions[current].label}</h2>
          <p className="text-slate-600 font-medium mb-6">{emotions[current].text}</p>
          <button onClick={() => playNarration(emotions[current].text)} className="flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-full font-bold text-sm hover:bg-pink-200 transition-colors"><Volume2 size={16} /> {texts.listen}</button>
       </div>
       <div className="flex gap-4 mt-8"><button onClick={() => setCurrent(c => (c > 0 ? c - 1 : emotions.length - 1))} className="p-3 bg-white rounded-full shadow-sm hover:scale-110 transition-transform">←</button><button onClick={() => setCurrent(c => (c + 1) % emotions.length)} className="p-3 bg-white rounded-full shadow-sm hover:scale-110 transition-transform">→</button></div>
    </div>
  );
};

// --- Sub-Component: Safe Place ---
const SafePlace: React.FC<{ onClose: () => void, texts: any }> = ({ onClose, texts }) => {
  const [setting, setSetting] = useState<string | null>(null);
  const [script, setScript] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const audioBufferCache = useRef<AudioBuffer | null>(null);
  const activeRequestId = useRef(0);
  const isMounted = useRef(true);

  useEffect(() => { isMounted.current = true; return () => { isMounted.current = false; cleanupAudio(); window.speechSynthesis.cancel(); }; }, []);

  const cleanupAudio = () => {
    if (sourceNodeRef.current) { try { sourceNodeRef.current.stop(); sourceNodeRef.current.disconnect(); } catch (e) { } sourceNodeRef.current = null; }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') { try { audioContextRef.current.close(); } catch (e) { } audioContextRef.current = null; }
    setIsPlaying(false);
  };

  const startVisualization = async (selectedSetting: string) => {
    const requestId = ++activeRequestId.current;
    cleanupAudio();
    window.speechSynthesis.cancel(); // Stop any legacy speech
    setSetting(selectedSetting);
    setIsLoading(true);
    setScript('');
    audioBufferCache.current = null;

    try {
      // Step 1: Generate Text (Local fallback handled in service)
      const text = await generateSafePlaceContent(selectedSetting);
      if (!isMounted.current || requestId !== activeRequestId.current) return;
      setScript(text);

      // Step 2: Generate Audio
      // This will return undefined if offline
      const audioBase64 = await generateSpeech(text);
      
      if (!isMounted.current || requestId !== activeRequestId.current) return;

      if (audioBase64) {
        // Online: Use High Quality Audio
        await playAudio(audioBase64);
      } else {
        // Offline: Use Browser TTS
        speakNative(text);
      }
    } catch (error) { 
      console.error("Visualization error:", error); 
      // Last resort fallback
      speakNative("Take a deep breath. You are safe.");
    } finally { 
      if (isMounted.current && requestId === activeRequestId.current) { setIsLoading(false); } 
    }
  };

  const speakNative = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85; // Slower for calming effect
      utterance.pitch = 1;
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const playAudio = async (base64OrBuffer: string | AudioBuffer) => {
    if (!isMounted.current) return;
    try {
      if (!audioContextRef.current || audioContextRef.current.state === 'closed') { audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000}); }
      const audioCtx = audioContextRef.current;
      if (audioCtx.state === 'suspended') { await audioCtx.resume(); }
      let audioBuffer: AudioBuffer;
      if (typeof base64OrBuffer === 'string') { audioBuffer = await decodePCM(base64OrBuffer, audioCtx, 24000); audioBufferCache.current = audioBuffer; } else { audioBuffer = base64OrBuffer; }
      if (!isMounted.current || !audioCtx || audioCtx.state === 'closed') return;
      if (sourceNodeRef.current) { try { sourceNodeRef.current.stop(); } catch(e) {} }
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);
      source.onended = () => { if (isMounted.current) setIsPlaying(false); };
      sourceNodeRef.current = source;
      source.start();
      setIsPlaying(true);
    } catch (e) { 
      console.error("Audio Playback Failed", e); 
      if (isMounted.current) setIsPlaying(false); 
    }
  };

  const stopPlayback = () => {
    if(sourceNodeRef.current) try { sourceNodeRef.current.stop() } catch(e){}
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  const replay = () => {
    if (audioBufferCache.current) {
        playAudio(audioBufferCache.current);
    } else if (script) {
        // If we only have script but no audio buffer (offline mode), speak text again
        speakNative(script);
    }
  };

  return (
     <div className="absolute inset-0 bg-emerald-900 text-white rounded-3xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden transition-all">
        <div className={`absolute inset-0 bg-cover bg-center opacity-30 transition-all duration-1000 ${!setting ? "bg-[url('https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=600')]" : setting === 'Ocean' ? "bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600')]" : setting === 'Forest' ? "bg-[url('https://images.unsplash.com/photo-1448375240586-dfd8f3f72584?q=80&w=600')]" : setting === 'Rain' ? "bg-[url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=600')]" : "bg-[url('https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600')]"}`}></div>
        <div className="absolute inset-0 bg-emerald-900/60 backdrop-blur-sm"></div>
        <button onClick={() => { cleanupAudio(); onClose(); }} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full z-20"><X size={24} /></button>
        {!setting ? (
          <div className="relative z-10 w-full max-w-sm">
            <h3 className="text-2xl font-bold font-display mb-2">{texts.title}</h3>
            <p className="text-emerald-100 mb-8 text-sm">{texts.subtitle}</p>
            <div className="grid grid-cols-2 gap-3">{texts.vibes.map((s: string) => (<button key={s} onClick={() => startVisualization(s)} disabled={isLoading} className="p-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-bold transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">{s}</button>))}</div>
          </div>
        ) : (
          <div className="relative z-10 w-full max-w-md flex flex-col items-center">
             {isLoading ? (<div className="flex flex-col items-center gap-4"><Loader2 size={48} className="animate-spin text-emerald-300" /><p className="animate-pulse">{texts.generating}</p></div>) : (
               <>
                 <div className="mb-6 bg-black/20 p-6 rounded-2xl backdrop-blur-md border border-white/10 max-h-[300px] overflow-y-auto scrollbar-hide"><p className="text-lg leading-relaxed font-serif italic text-emerald-50">"{script}"</p></div>
                 <div className="flex items-center gap-6">{isPlaying ? (<button onClick={stopPlayback} className="flex items-center gap-2 bg-white text-emerald-900 px-6 py-2 rounded-full font-bold hover:bg-emerald-100"><StopCircle size={20} /> {texts.stop}</button>) : (<button onClick={replay} className="flex items-center gap-2 bg-emerald-500 text-white px-6 py-2 rounded-full font-bold hover:bg-emerald-400"><PlayCircle size={20} /> {texts.replay}</button>)}</div>
                 {!navigator.onLine && <div className="mt-4 flex items-center gap-2 text-xs text-emerald-300 opacity-80"><WifiOff size={12} /> Offline Mode: Using basic voice</div>}
               </>
             )}
          </div>
        )}
     </div>
  )
}

// --- Main CalmZone Component ---
const CalmZone: React.FC<CalmZoneProps> = ({ language = 'EN' }) => {
  const [xp, setXp] = useState(0);
  const [activeTool, setActiveTool] = useState<ToolType>('none');
  const [notification, setNotification] = useState<string | null>(null);
  
  const t = translations[language].calm;
  const tTools = translations[language].calmTools;

  const stage = (xp >= LEVELS.tree) ? 'tree' : (xp >= LEVELS.flower) ? 'flower' : (xp >= LEVELS.bud) ? 'bud' : (xp >= LEVELS.sprout) ? 'sprout' : 'seed';
  const nextLevelXp = LEVELS[stage === 'seed' ? 'sprout' : stage === 'sprout' ? 'bud' : stage === 'bud' ? 'flower' : 'tree'];
  
  const addXp = (amount: number, reason: string) => { setXp(p => p + amount); setNotification(`+${amount} ✨ ${reason}`); setTimeout(() => setNotification(null), 3000); };
  const handleToolComplete = (score: number) => { addXp(score, "Completed"); setActiveTool('none'); };

  const THERAPY_TOOLS = [
    { id: 'grounding', title: t.tools.grounding, desc: t.descriptions.grounding, icon: Anchor, color: 'bg-blue-50 text-blue-600', type: 'grounding' },
    { id: 'breathing', title: t.tools.breathing, desc: t.descriptions.breathing, icon: Wind, color: 'bg-teal-50 text-teal-600', type: 'breathing' },
    { id: 'matching', title: t.tools.matching, desc: t.descriptions.matching, icon: Puzzle, color: 'bg-orange-50 text-orange-600', type: 'matching' },
    { id: 'tapping', title: t.tools.tapping, desc: t.descriptions.tapping, icon: Hand, color: 'bg-indigo-50 text-indigo-600', type: 'tapping' },
    { id: 'art', title: t.tools.art, desc: t.descriptions.art, icon: Palette, color: 'bg-purple-50 text-purple-600', type: 'art' },
    { id: 'emotions', title: t.tools.emotions, desc: t.descriptions.emotions, icon: Smile, color: 'bg-pink-50 text-pink-600', type: 'emotions' },
    { id: 'safeplace', title: t.tools.safeplace, desc: t.descriptions.safeplace, icon: Headphones, color: 'bg-emerald-50 text-emerald-600', type: 'visualization' },
    { id: 'pmr', title: t.tools.bodyScan, desc: t.descriptions.bodyScan, icon: Activity, color: 'bg-rose-50 text-rose-600', type: 'none' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between glass-panel bg-white/80 p-5 rounded-2xl shadow-sm border border-white/50 gap-4">
        <div><h2 className="text-2xl font-bold font-display text-teal-900">{t.title}</h2><p className="text-slate-500 text-sm">{t.subtitle}</p></div>
        <div className="flex items-center gap-4"><div className="bg-gradient-to-r from-amber-100 to-yellow-100 text-yellow-800 px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 border border-yellow-200 shadow-sm"><Sparkles size={18} className="text-yellow-600" /><span>{xp} XP</span></div></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative animate-slide-up">
          {(activeTool !== 'none' && activeTool !== 'breathing') && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-scale-in">
               <div className="w-full max-w-md h-[600px] relative shadow-2xl rounded-3xl overflow-hidden">
                 {activeTool === 'grounding' && <GroundingTool onComplete={handleToolComplete} onClose={() => setActiveTool('none')} texts={tTools.grounding} />}
                 {activeTool === 'art' && <DoodleBoard onClose={() => setActiveTool('none')} texts={tTools.art} />}
                 {activeTool === 'tapping' && <TappingGuide onClose={() => setActiveTool('none')} texts={tTools.tapping} />}
                 {activeTool === 'matching' && <FocusFlip onComplete={handleToolComplete} onClose={() => setActiveTool('none')} texts={tTools.matching} />}
                 {activeTool === 'emotions' && <EmotionCards onClose={() => setActiveTool('none')} texts={tTools.emotions} />}
                 {activeTool === 'visualization' && <SafePlace onClose={() => setActiveTool('none')} texts={tTools.safeplace} />}
               </div>
            </div>
          )}
          <div className="relative overflow-hidden rounded-3xl min-h-[500px] shadow-lg group border border-white/40">
            <div className="absolute inset-0 bg-gradient-to-b from-sky-100 to-emerald-50 z-0"></div>
            <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
               {notification && (<div className="absolute top-6 bg-white/90 backdrop-blur px-5 py-2 rounded-full shadow-lg text-emerald-600 font-bold animate-slide-up z-20 flex items-center gap-2"><Sparkles size={16} /> {notification}</div>)}
              <div className="text-[140px] filter drop-shadow-2xl animate-float cursor-pointer transition-transform hover:scale-110 active:scale-95 duration-300" onClick={() => addXp(1, "Love")}>{PET_EMOJIS[stage]}</div>
              <div className="mt-8 text-center w-full max-w-xs glass-panel p-4 rounded-2xl bg-white/40">
                <h3 className="text-xl font-bold text-emerald-900 capitalize mb-2 font-display">{stage} Stage</h3>
                <div className="w-full bg-white/50 h-3 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-1000" style={{ width: `${Math.min(100, (xp / nextLevelXp) * 100)}%` }}></div></div>
                <p className="text-emerald-800/70 text-xs mt-2 font-medium">Your resilience grows as you practice.</p>
              </div>
              <div className="mt-6 flex flex-col items-center"><span className="text-emerald-800/60 text-xs font-bold uppercase tracking-widest mb-2">{t.recommended}</span><button onClick={() => setActiveTool('breathing')} className="bg-white/60 hover:bg-white text-emerald-800 px-6 py-3 rounded-full font-bold shadow-sm hover:shadow-md transition-all flex items-center gap-2"><Heart size={18} className="text-red-400 fill-current" /> {t.heartSync}</button></div>
            </div>
          </div>
          <div className="space-y-4">
             {activeTool === 'breathing' ? (
               <div className="glass-panel bg-white/80 rounded-3xl p-4 shadow-lg border border-white/50 h-full flex flex-col relative animate-scale-in">
                  <button onClick={() => setActiveTool('none')} className="absolute top-4 right-4 z-10 bg-slate-100 p-2 rounded-full hover:bg-slate-200"><X size={20} className="text-slate-500" /></button>
                  <BreathingExercise language={language} />
                  <div className="mt-4 text-center"><p className="text-xs text-slate-500 mb-2">Based on Heart Sync Therapy</p><button onClick={() => { addXp(30, "Heart Sync"); setActiveTool('none'); }} className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold shadow-lg shadow-teal-200 hover:bg-teal-700 transition-colors">I feel regulated (+30 XP)</button></div>
               </div>
             ) : (
               <div className="grid grid-cols-2 gap-4 h-full content-start">
                  {THERAPY_TOOLS.map((tool) => (
                    <div key={tool.id} onClick={() => tool.type !== 'none' && setActiveTool(tool.type as ToolType)} className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col items-center text-center gap-3 bg-white border-slate-100 hover:border-slate-300 hover:shadow-lg hover:-translate-y-1`}>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tool.color}`}><tool.icon size={24} /></div>
                      <div><h4 className="font-bold text-slate-800 text-sm">{tool.title}</h4><p className="text-[10px] text-slate-500 leading-tight mt-1">{tool.desc}</p></div>
                    </div>
                  ))}
               </div>
             )}
          </div>
      </div>
    </div>
  );
};

export default CalmZone;