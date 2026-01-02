import React, { useState, useEffect, useRef } from 'react';
import { Heart, Sun, Droplets, Sparkles, X, Trophy, Brain, Wind, Zap, Gift } from 'lucide-react';
import BreathingExercise from './BreathingExercise';

// --- Types ---
type PetStage = 'seed' | 'sprout' | 'bud' | 'flower' | 'tree';
type GameType = 'none' | 'bubbles' | 'memory' | 'breathing' | 'quiz' | 'spin';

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

// --- Sub-Component: Zen Bubbles Game ---
const ZenBubbles: React.FC<{ onComplete: (score: number) => void, onClose: () => void }> = ({ onComplete, onClose }) => {
  const [bubbles, setBubbles] = useState<{id: number, x: number, y: number, color: string}[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);

  useEffect(() => {
    const spawnInterval = setInterval(() => {
      const id = Date.now();
      const x = Math.random() * 80 + 10; // 10% to 90%
      const color = ['bg-red-400', 'bg-blue-400', 'bg-yellow-400', 'bg-purple-400'][Math.floor(Math.random() * 4)];
      setBubbles(prev => [...prev, { id, x, y: 100, color }]);
    }, 600);

    const moveInterval = setInterval(() => {
      setBubbles(prev => prev.map(b => ({ ...b, y: b.y - 2 })).filter(b => b.y > -10));
    }, 50);

    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(spawnInterval);
          clearInterval(moveInterval);
          clearInterval(timer);
          onComplete(score);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => {
      clearInterval(spawnInterval);
      clearInterval(moveInterval);
      clearInterval(timer);
    };
  }, [score, onComplete]);

  const popBubble = (id: number) => {
    setBubbles(prev => prev.filter(b => b.id !== id));
    setScore(s => s + 10);
  };

  return (
    <div className="absolute inset-0 bg-sky-100 rounded-3xl overflow-hidden relative flex flex-col items-center">
      <div className="absolute top-4 left-4 font-bold text-sky-700 text-xl">Score: {score}</div>
      <div className="absolute top-4 right-4 font-bold text-red-500 text-xl">00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</div>
      <button onClick={onClose} className="absolute top-4 right-1/2 translate-x-1/2 p-2 bg-white/50 rounded-full"><X size={20} /></button>
      
      <div className="mt-20 text-sky-800/50 font-bold text-2xl animate-pulse pointer-events-none">Pop the stress bubbles!</div>

      {bubbles.map(b => (
        <button
          key={b.id}
          onClick={() => popBubble(b.id)}
          className={`absolute w-16 h-16 rounded-full ${b.color} shadow-lg active:scale-90 transition-transform opacity-80 backdrop-blur-sm border-2 border-white/30`}
          style={{ left: `${b.x}%`, top: `${b.y}%` }}
        />
      ))}
    </div>
  );
};

// --- Sub-Component: Focus Flip (Memory) ---
const FocusFlip: React.FC<{ onComplete: (score: number) => void, onClose: () => void }> = ({ onComplete, onClose }) => {
  const EMOJIS = ['🦁', '🦊', '🐼', '🐨', '🦁', '🦊', '🐼', '🐨'];
  const [cards, setCards] = useState<{id: number, emoji: string, flipped: boolean, matched: boolean}[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);

  useEffect(() => {
    const shuffled = [...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, id) => ({ id, emoji, flipped: false, matched: false }));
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
        // Match
        setTimeout(() => {
          newCards[first].matched = true;
          newCards[second].matched = true;
          setCards([...newCards]);
          setFlippedIndices([]);
          setMatches(m => {
            const newM = m + 1;
            if (newM === 4) setTimeout(() => onComplete(100), 500);
            return newM;
          });
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          newCards[first].flipped = false;
          newCards[second].flipped = false;
          setCards([...newCards]);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="absolute inset-0 bg-indigo-50 rounded-3xl p-6 flex flex-col items-center justify-center">
      <div className="flex justify-between w-full mb-4">
        <h3 className="font-bold text-indigo-800 text-xl">Find Pairs</h3>
        <button onClick={onClose}><X size={24} className="text-indigo-400" /></button>
      </div>
      <div className="grid grid-cols-4 gap-3 w-full max-w-sm aspect-square">
        {cards.map((card, i) => (
          <button
            key={i}
            onClick={() => handleCardClick(i)}
            className={`rounded-xl text-3xl flex items-center justify-center transition-all duration-300 transform ${
              card.flipped || card.matched ? 'bg-white rotate-y-180 shadow-md' : 'bg-indigo-300'
            }`}
            disabled={card.matched}
          >
            {(card.flipped || card.matched) ? card.emoji : ''}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- Sub-Component: Spin Wheel ---
const DailySpin: React.FC<{ onComplete: (reward: string, xp: number) => void, onClose: () => void }> = ({ onComplete, onClose }) => {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  
  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    const spins = 5 + Math.random() * 5;
    const deg = spins * 360;
    setRotation(deg);

    setTimeout(() => {
      const rewards = [
        { label: '50 Water Drops', xp: 50 },
        { label: 'Golden Sun', xp: 100 },
        { label: 'Quote: You are loved', xp: 20 },
        { label: 'Pet Treat', xp: 40 },
        { label: 'Extra Love', xp: 60 },
        { label: 'Calm Mind', xp: 30 }
      ];
      const result = rewards[Math.floor(Math.random() * rewards.length)];
      onComplete(result.label, result.xp);
    }, 3000);
  };

  return (
    <div className="absolute inset-0 bg-amber-50 rounded-3xl flex flex-col items-center justify-center p-6 text-center z-20">
      <button onClick={onClose} className="absolute top-4 right-4"><X size={24} className="text-amber-800" /></button>
      <h3 className="text-2xl font-bold text-amber-800 mb-8">Daily Luck Spin</h3>
      
      <div className="relative mb-8">
        <div 
          className="w-64 h-64 rounded-full border-8 border-amber-300 bg-white relative overflow-hidden transition-transform duration-[3000ms] cubic-bezier(0.25, 0.1, 0.25, 1)"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {[0, 60, 120, 180, 240, 300].map((deg, i) => (
            <div key={i} className="absolute w-full h-full left-0 top-0 flex justify-center pt-4" style={{ transform: `rotate(${deg}deg)` }}>
              <div className="w-1 h-8 bg-amber-100/50"></div>
            </div>
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
             <Gift size={48} className="text-amber-500" />
          </div>
        </div>
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-red-500 text-4xl">▼</div>
      </div>

      <button 
        onClick={spin}
        disabled={spinning}
        className="px-8 py-3 bg-amber-500 text-white rounded-full font-bold text-xl shadow-lg active:scale-95 transition-transform disabled:opacity-50"
      >
        {spinning ? 'Good Luck...' : 'SPIN!'}
      </button>
    </div>
  );
};

// --- Main MoodGarden Component ---
const MoodGarden: React.FC = () => {
  const [xp, setXp] = useState(0);
  const [activeGame, setActiveGame] = useState<GameType>('none');
  const [notification, setNotification] = useState<string | null>(null);

  // Determine Pet Stage
  const getStage = (xp: number): PetStage => {
    if (xp >= LEVELS.tree) return 'tree';
    if (xp >= LEVELS.flower) return 'flower';
    if (xp >= LEVELS.bud) return 'bud';
    if (xp >= LEVELS.sprout) return 'sprout';
    return 'seed';
  };

  const stage = getStage(xp);
  const nextLevelXp = LEVELS[stage === 'seed' ? 'sprout' : stage === 'sprout' ? 'bud' : stage === 'bud' ? 'flower' : 'tree'];
  
  const addXp = (amount: number, reason: string) => {
    setXp(p => p + amount);
    setNotification(`+${amount} ✨ ${reason}`);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleGameComplete = (score: number) => {
    const xpGain = Math.floor(score / 2);
    addXp(xpGain > 0 ? xpGain : 10, "Great playing!");
    setActiveGame('none');
  };

  const handleSpinComplete = (reward: string, amount: number) => {
    addXp(amount, reward);
    setActiveGame('none');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header & Stats */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-bold text-teal-800">My Mood Garden</h2>
          <p className="text-slate-500 text-sm">Grow your resilience tree by taking care of yourself.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-xl font-bold flex items-center gap-2">
            <Sparkles size={18} />
            <span>{xp} XP</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        {/* Game Overlay Container */}
        {(activeGame !== 'none' && activeGame !== 'breathing') && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
             <div className="w-full max-w-md h-[500px] relative">
               {activeGame === 'bubbles' && <ZenBubbles onComplete={handleGameComplete} onClose={() => setActiveGame('none')} />}
               {activeGame === 'memory' && <FocusFlip onComplete={handleGameComplete} onClose={() => setActiveGame('none')} />}
               {activeGame === 'spin' && <DailySpin onComplete={handleSpinComplete} onClose={() => setActiveGame('none')} />}
             </div>
          </div>
        )}

        {/* Pet Display Card */}
        <div className="bg-gradient-to-b from-sky-100 to-emerald-50 rounded-3xl p-8 flex flex-col items-center justify-center min-h-[400px] shadow-sm border border-emerald-100 relative overflow-hidden">
          {notification && (
            <div className="absolute top-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg text-emerald-600 font-bold animate-bounce z-10">
              {notification}
            </div>
          )}
          
          <div className="text-[120px] filter drop-shadow-xl animate-breathe transform transition-all duration-500 ease-in-out hover:scale-110 cursor-pointer" onClick={() => addXp(1, "Love")}>
            {PET_EMOJIS[stage]}
          </div>
          
          <div className="mt-8 text-center w-full max-w-xs">
            <h3 className="text-xl font-bold text-emerald-800 capitalize mb-2">{stage} Stage</h3>
            <div className="w-full bg-white/50 h-4 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-1000"
                style={{ width: `${Math.min(100, (xp / nextLevelXp) * 100)}%` }}
              ></div>
            </div>
            <p className="text-emerald-600/70 text-xs mt-2">Next level at {nextLevelXp} XP</p>
          </div>

          <div className="flex gap-4 mt-8">
            <button 
               onClick={() => setActiveGame('breathing')}
               className="flex flex-col items-center gap-2 p-3 bg-white/60 rounded-xl hover:bg-white transition-colors"
            >
               <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"><Wind size={20} /></div>
               <span className="text-xs font-bold text-slate-600">Breathe</span>
            </button>
            <button 
               onClick={() => addXp(5, "Self Check")} 
               className="flex flex-col items-center gap-2 p-3 bg-white/60 rounded-xl hover:bg-white transition-colors"
            >
               <div className="w-10 h-10 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center"><Heart size={20} /></div>
               <span className="text-xs font-bold text-slate-600">Check In</span>
            </button>
            <button 
               onClick={() => addXp(5, "Hydrate")}
               className="flex flex-col items-center gap-2 p-3 bg-white/60 rounded-xl hover:bg-white transition-colors"
            >
               <div className="w-10 h-10 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center"><Droplets size={20} /></div>
               <span className="text-xs font-bold text-slate-600">Water</span>
            </button>
          </div>
        </div>

        {/* Activities Grid */}
        <div className="space-y-4">
          
          {activeGame === 'breathing' ? (
             <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 h-full flex flex-col relative">
                <button onClick={() => setActiveGame('none')} className="absolute top-4 right-4 z-10"><X size={20} className="text-slate-400" /></button>
                <BreathingExercise />
                <button onClick={() => { addXp(30, "Mindful Breath"); setActiveGame('none'); }} className="mt-4 w-full py-3 bg-teal-600 text-white rounded-xl font-bold">I feel calmer (+30 XP)</button>
             </div>
          ) : (
             <>
                {/* Daily Reward */}
                <div 
                  onClick={() => setActiveGame('spin')}
                  className="bg-gradient-to-r from-amber-100 to-orange-50 p-6 rounded-2xl border border-amber-200 cursor-pointer hover:shadow-md transition-shadow flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-bold text-amber-900 text-lg">Daily Lucky Spin</h3>
                    <p className="text-amber-700/80 text-sm">Win food & treats for your pet!</p>
                  </div>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-amber-500 text-2xl animate-spin-slow">
                    🎡
                  </div>
                </div>

                {/* Mini Games */}
                <div className="grid grid-cols-2 gap-4">
                  <div 
                    onClick={() => setActiveGame('bubbles')}
                    className="bg-sky-50 p-5 rounded-2xl border border-sky-100 hover:border-sky-300 transition-colors cursor-pointer text-center"
                  >
                    <div className="w-12 h-12 mx-auto bg-sky-200 text-sky-600 rounded-full flex items-center justify-center mb-3">
                       <Zap size={24} />
                    </div>
                    <h4 className="font-bold text-sky-800">Zen Bubbles</h4>
                    <p className="text-xs text-sky-600 mt-1">Pop away stress</p>
                  </div>

                  <div 
                    onClick={() => setActiveGame('memory')}
                    className="bg-indigo-50 p-5 rounded-2xl border border-indigo-100 hover:border-indigo-300 transition-colors cursor-pointer text-center"
                  >
                    <div className="w-12 h-12 mx-auto bg-indigo-200 text-indigo-600 rounded-full flex items-center justify-center mb-3">
                       <Brain size={24} />
                    </div>
                    <h4 className="font-bold text-indigo-800">Focus Flip</h4>
                    <p className="text-xs text-indigo-600 mt-1">Boost memory</p>
                  </div>
                </div>

                {/* Daily Quiz */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <Trophy size={18} className="text-yellow-500" />
                    Daily Challenge
                  </h3>
                  <p className="text-sm text-slate-500 mb-4">What is one small thing you are grateful for today?</p>
                  <div className="flex gap-2">
                     <button onClick={() => addXp(15, "Grateful")} className="flex-1 py-2 bg-slate-100 rounded-lg text-sm font-medium hover:bg-green-100 hover:text-green-700 transition-colors">Safety</button>
                     <button onClick={() => addXp(15, "Grateful")} className="flex-1 py-2 bg-slate-100 rounded-lg text-sm font-medium hover:bg-green-100 hover:text-green-700 transition-colors">Family</button>
                     <button onClick={() => addXp(15, "Grateful")} className="flex-1 py-2 bg-slate-100 rounded-lg text-sm font-medium hover:bg-green-100 hover:text-green-700 transition-colors">Hope</button>
                  </div>
                </div>
             </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoodGarden;