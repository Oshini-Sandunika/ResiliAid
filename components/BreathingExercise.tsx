import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface BreathingExerciseProps {
  language?: Language;
}

const BreathingExercise: React.FC<BreathingExerciseProps> = ({ language = 'EN' }) => {
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [seconds, setSeconds] = useState(4);
  const [isActive, setIsActive] = useState(false);
  const t = translations[language].breathing;

  useEffect(() => {
    if (!isActive) return;

    let timer: ReturnType<typeof setTimeout>;
    
    // 4-7-8 Breathing Technique
    if (phase === 'Inhale' && seconds > 0) {
      timer = setTimeout(() => setSeconds(s => s - 1), 1000);
    } else if (phase === 'Inhale' && seconds === 0) {
      setPhase('Hold');
      setSeconds(7);
    } else if (phase === 'Hold' && seconds > 0) {
      timer = setTimeout(() => setSeconds(s => s - 1), 1000);
    } else if (phase === 'Hold' && seconds === 0) {
      setPhase('Exhale');
      setSeconds(8);
    } else if (phase === 'Exhale' && seconds > 0) {
      timer = setTimeout(() => setSeconds(s => s - 1), 1000);
    } else if (phase === 'Exhale' && seconds === 0) {
      setPhase('Inhale');
      setSeconds(4);
    }

    return () => clearTimeout(timer);
  }, [seconds, phase, isActive]);

  const toggleExercise = () => {
    setIsActive(!isActive);
    if (!isActive) {
      setPhase('Inhale');
      setSeconds(4);
    }
  };

  const getPhaseText = () => {
    if (phase === 'Inhale') return t.inhale;
    if (phase === 'Hold') return t.hold;
    if (phase === 'Exhale') return t.exhale;
    return '';
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
      <h3 className="text-xl font-semibold text-slate-800 mb-2">{t.title}</h3>
      <p className="text-slate-500 mb-6 text-sm">{t.subtitle}</p>
      
      <div className="relative w-48 h-48 flex items-center justify-center mb-6">
        {/* Animated Circle */}
        <div 
          className={`absolute rounded-full bg-teal-100 mix-blend-multiply filter blur-xl transition-all duration-1000 ease-in-out
          ${isActive && phase === 'Inhale' ? 'w-48 h-48 opacity-100' : ''} 
          ${isActive && phase === 'Hold' ? 'w-48 h-48 opacity-80' : ''} 
          ${isActive && phase === 'Exhale' ? 'w-16 h-16 opacity-40' : ''}
          ${!isActive ? 'w-32 h-32 opacity-20' : ''}
          `} 
        />
        <div 
          className={`absolute rounded-full bg-teal-500 transition-all duration-[4000ms] ease-linear
           ${isActive && phase === 'Inhale' ? 'w-40 h-40' : ''}
           ${isActive && phase === 'Hold' ? 'w-40 h-40 duration-0' : ''}
           ${isActive && phase === 'Exhale' ? 'w-12 h-12 duration-[8000ms]' : ''}
           ${!isActive ? 'w-24 h-24' : ''}
          `}
        />
        
        <div className="relative z-10 text-white font-bold text-2xl">
          {isActive ? seconds : t.start.split(' ')[0]}
        </div>
      </div>

      <div className="text-lg font-medium text-teal-800 mb-4 h-8">
        {isActive ? getPhaseText() : t.ready}
      </div>

      <button
        onClick={toggleExercise}
        className={`px-6 py-2 rounded-full font-medium transition-colors ${
          isActive 
            ? 'bg-slate-200 text-slate-700 hover:bg-slate-300' 
            : 'bg-teal-600 text-white hover:bg-teal-700'
        }`}
      >
        {isActive ? t.stop : t.start}
      </button>
    </div>
  );
};

export default BreathingExercise;