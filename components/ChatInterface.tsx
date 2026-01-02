import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Mic, MicOff, Siren, User, Sparkles, Phone } from 'lucide-react';
import { createChatSession, sendMessageToGemini } from '../services/geminiService';
import { Message, Language } from '../types';
import { translations } from '../translations';

interface ChatInterfaceProps {
  isElderMode: boolean;
  language: Language;
}

const CRISIS_KEYWORDS = ['suicide', 'kill myself', 'die', 'end it all', 'hurt myself', 'hopeless', 'no way out', 'panic', 'cant breathe', 'fear', 'afraid'];

const ChatInterface: React.FC<ChatInterfaceProps> = ({ isElderMode, language }) => {
  const t = translations[language].chat;
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showCrisisOverlay, setShowCrisisOverlay] = useState(false);
  const [isPriority, setIsPriority] = useState(false);
  
  const chatSessionRef = useRef(createChatSession());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with translated message when language changes
  useEffect(() => {
    setMessages([
        {
          id: '1',
          role: 'model',
          text: t.initial,
          timestamp: new Date(),
        }
    ]);
  }, [language, t.initial]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  // Speech Recognition Setup
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    if (isRecording) {
      setIsRecording(false);
      return;
    }

    setIsRecording(true);
    // @ts-ignore
    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    // Set language for speech recognition
    if(language === 'ES') recognition.lang = 'es-ES';
    else if(language === 'FR') recognition.lang = 'fr-FR';
    else if(language === 'HI') recognition.lang = 'hi-IN';
    else if(language === 'JP') recognition.lang = 'ja-JP';
    else recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      setIsRecording(false);
    };

    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);
    recognition.start();
  };

  const checkForCrisis = (text: string) => {
    return CRISIS_KEYWORDS.some(keyword => text.toLowerCase().includes(keyword));
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userText = inputText;
    setInputText('');

    if (checkForCrisis(userText)) {
      setIsPriority(true);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'user',
        text: userText,
        timestamp: new Date(),
        sentiment: 'crisis'
      }]);
      setShowCrisisOverlay(true);
      return;
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: userText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(chatSessionRef.current, userMsg.text);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={`flex flex-col h-[calc(100vh-140px)] md:h-[600px] glass-panel bg-white/80 rounded-3xl shadow-xl border border-white/40 overflow-hidden relative ${isElderMode ? 'text-lg' : ''}`}>
      
      {/* Crisis Overlay */}
      {showCrisisOverlay && (
        <div className="absolute inset-0 z-50 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center animate-scale-in">
          <div className="bg-red-50 p-6 rounded-full mb-6 animate-pulse-slow">
            <Siren size={64} className="text-red-600" />
          </div>
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Priority Assistance Needed</h2>
          <p className="text-slate-600 mb-8 max-w-md text-lg">We detected high distress. Connecting you to emergency protocols.</p>
          <div className="space-y-4 w-full max-w-sm">
            <a href="tel:1990" className="flex items-center justify-center gap-3 w-full py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all shadow-lg hover:shadow-red-200 hover:scale-105">
              <Phone size={20} /> Call Safe Me Hotline
            </a>
            <button 
              onClick={() => setShowCrisisOverlay(false)}
              className="block w-full py-4 text-slate-500 font-medium hover:text-slate-800 hover:underline"
            >
              I am currently safe
            </button>
          </div>
        </div>
      )}

      {/* Chat Header */}
      <div className={`bg-gradient-to-r from-teal-600 to-teal-700 text-white flex justify-between items-center shadow-md ${isElderMode ? 'p-6' : 'p-5'}`}>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-sm border border-white/10">
              <Bot size={isElderMode ? 32 : 24} />
            </div>
            {!isPriority && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-teal-700 rounded-full"></div>}
          </div>
          <div>
            <h3 className={`font-display font-bold leading-tight ${isElderMode ? 'text-xl' : 'text-lg'}`}>Nova</h3>
            <p className="text-teal-100/80 text-xs font-medium flex items-center gap-1.5">
              <Sparkles size={10} /> AI Crisis Assistant
            </p>
          </div>
        </div>
        {isPriority && (
           <div className="bg-red-500/20 border border-red-400/30 px-3 py-1 rounded-full text-xs font-bold animate-pulse flex items-center gap-1">
             <Siren size={12} /> Priority
           </div>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50/50 scroll-smooth">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                <Bot size={16} />
              </div>
            )}
            
            <div
              className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 shadow-sm transition-all hover:shadow-md ${
                msg.role === 'user'
                  ? 'bg-teal-600 text-white rounded-br-none bg-gradient-to-br from-teal-500 to-teal-600'
                  : 'bg-white text-slate-800 rounded-bl-none border border-slate-100'
              }`}
            >
              <p className={`leading-relaxed whitespace-pre-wrap ${isElderMode ? 'text-lg' : 'text-sm md:text-base'}`}>{msg.text}</p>
              <span className={`text-[10px] block mt-1.5 font-medium opacity-70 ${msg.role === 'user' ? 'text-teal-100' : 'text-slate-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                <User size={16} />
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex items-end gap-3">
             <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 shrink-0">
                <Bot size={16} />
              </div>
            <div className="bg-white rounded-2xl rounded-bl-none p-4 shadow-sm border border-slate-100 flex items-center gap-2 w-fit">
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-teal-100 focus-within:border-teal-400 transition-all">
          <button
            onClick={handleVoiceInput}
            className={`p-3 rounded-xl transition-all duration-300 ${
              isRecording 
                ? 'bg-red-100 text-red-600 animate-pulse scale-110' 
                : 'bg-white text-slate-500 hover:bg-slate-100 shadow-sm'
            }`}
          >
            {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
          
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={isRecording ? "Listening..." : t.placeholder}
            className={`flex-1 bg-transparent border-none focus:outline-none text-slate-800 placeholder:text-slate-400 font-medium ${isElderMode ? 'text-lg h-12' : 'h-10'}`}
          />
          
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !inputText.trim()}
            className="p-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 disabled:opacity-50 disabled:scale-95 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 hover:shadow-lg"
          >
            <Send size={20} className={inputText.trim() ? "ml-1" : ""} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;