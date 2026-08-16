import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Volume2, VolumeX, Send, Bot, Sparkles, User, RefreshCw } from 'lucide-react';
import { AvatarOrb } from './AvatarOrb';
import { queryRAGAvatar, suggestedQuestions } from './ragEngine';
import type { ChatMessage } from './ragEngine';

// SpeechRecognition type definitions for browser compatibility
interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: ((this: SpeechRecognitionInstance, ev: Event) => void) | null;
  onresult: ((this: SpeechRecognitionInstance, ev: SpeechRecognitionEvent) => void) | null;
  onerror: ((this: SpeechRecognitionInstance, ev: SpeechRecognitionErrorEvent) => void) | null;
  onend: ((this: SpeechRecognitionInstance, ev: Event) => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  }
}

export const AvatarSection: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: "Hello! I'm Aashrith's AI Avatar. Ask me anything about his experience, projects, LLM skills, or hackathon wins — via text or voice!",
      timestamp: new Date()
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [avatarState, setAvatarState] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [amplitude, setAmplitude] = useState(0);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, avatarState]);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognitionClass) {
      const recognition = new SpeechRecognitionClass();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      let latestVoiceTranscript = '';

      recognition.onstart = () => {
        setIsListening(true);
        setAvatarState('listening');
        latestVoiceTranscript = '';
      };

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        latestVoiceTranscript = transcript;
        setInputQuery(transcript);
      };

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        setAvatarState('idle');
      };

      recognition.onend = () => {
        setIsListening(false);
        if (latestVoiceTranscript.trim()) {
          handleSendMessage(latestVoiceTranscript);
        } else if (avatarState === 'listening') {
          setAvatarState('idle');
        }
      };

      recognitionRef.current = recognition;
    } else {
      setSpeechSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Pre-warm SpeechSynthesis Voices
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      const loadVoices = () => {
        window.speechSynthesis.getVoices();
      };
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // Voice Speech Synthesis & Amplitude Simulation
  const speakText = (text: string) => {
    if (!voiceOutputEnabled || !('speechSynthesis' in window)) return;

    // Clean text: strip markdown characters
    const cleanSpeechText = text.replace(/[*#_`~]/g, '').trim();
    if (!cleanSpeechText) return;

    window.speechSynthesis.cancel(); // Stop any previous speech

    const utterance = new SpeechSynthesisUtterance(cleanSpeechText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    // Pick best natural English voice available
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v =>
      v.lang.startsWith('en') && (
        v.name.includes('Natural') ||
        v.name.includes('Google') ||
        v.name.includes('Samantha') ||
        v.name.includes('Daniel') ||
        v.name.includes('Karen') ||
        v.name.includes('Alex')
      )
    ) || voices.find(v => v.lang.startsWith('en'));

    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onstart = () => {
      setAvatarState('speaking');
      simulateAmplitude();
    };

    utterance.onend = () => {
      setAvatarState('idle');
      setAmplitude(0);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis error:', e);
      setAvatarState('idle');
      setAmplitude(0);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };

    utteranceRef.current = utterance; // Prevent garbage collection in Chrome
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
  };

  // Simulate lip-sync amplitude fluctuation while talking
  const simulateAmplitude = () => {
    const animate = () => {
      if (window.speechSynthesis.speaking) {
        // Pseudo-random amplitude pulse simulating speech cadences
        const val = 0.3 + Math.random() * 0.7;
        setAmplitude(val);
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        setAmplitude(0);
      }
    };
    animFrameRef.current = requestAnimationFrame(animate);
  };

  // Handle Voice Input Toggle
  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setAvatarState('idle');
    } else {
      try {
        window.speechSynthesis?.cancel();
        setInputQuery('');
        recognitionRef.current.start();
      } catch (err) {
        console.warn('Speech recognition start error:', err);
      }
    }
  };

  // Submit User Query to RAG Engine
  const handleSendMessage = async (queryToSubmit?: string) => {
    const text = (queryToSubmit || inputQuery).trim();
    if (!text || avatarState === 'thinking') return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputQuery('');
    setAvatarState('thinking');

    try {
      const responseText = await queryRAGAvatar(text, messages);

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      setAvatarState('speaking');
      speakText(responseText);
    } catch (error) {
      console.error('Avatar response error:', error);
      const fallbackMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm having trouble connecting to my Gemini brain right now, but feel free to email Aashrith at aashrithkarri77@gmail.com!",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, fallbackMessage]);
      setAvatarState('idle');
    }
  };

  return (
    <section id="ai-avatar" className="py-20 relative bg-[#07090e] bg-mesh-radial">
      {/* Glow orb background */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel-glow border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Bot className="w-3.5 h-3.5" />
            <span>Interactive RAG Agent</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Talk to <span className="text-cyan-400">Aashrith's AI Avatar</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Ask questions via text or voice. Grounded in resume data using Google Gemini RAG.
          </p>
        </div>

        {/* Avatar & Chat Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: 3D Holographic Talking Orb */}
          <div className="lg:col-span-5 glass-panel-glow rounded-3xl p-6 border border-cyan-500/30 flex flex-col items-center justify-between min-h-[420px] relative overflow-hidden bg-gradient-to-b from-cyan-950/20 via-transparent to-indigo-950/20">
            
            {/* Status pill header */}
            <div className="w-full flex items-center justify-between z-10">
              <span className="text-xs font-mono font-semibold text-cyan-300 flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${
                  avatarState === 'speaking' ? 'bg-cyan-400 animate-ping' :
                  avatarState === 'listening' ? 'bg-emerald-400 animate-pulse' :
                  avatarState === 'thinking' ? 'bg-amber-400 animate-bounce' : 'bg-indigo-400'
                }`} />
                {avatarState === 'speaking' ? 'Avatar Speaking...' :
                 avatarState === 'listening' ? 'Listening to Voice...' :
                 avatarState === 'thinking' ? 'RAG Searching Gemini...' : 'Idle & Ready'}
              </span>

              {/* Mute/Unmute Audio Button */}
              <button
                onClick={() => {
                  setVoiceOutputEnabled(!voiceOutputEnabled);
                  if (voiceOutputEnabled) window.speechSynthesis?.cancel();
                }}
                className="p-2 rounded-xl text-gray-300 hover:text-white glass-panel border border-white/10 hover:border-cyan-400 transition-all text-xs flex items-center gap-1.5"
                title={voiceOutputEnabled ? "Mute Speech Output" : "Enable Speech Output"}
              >
                {voiceOutputEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-gray-500" />}
                <span className="font-mono text-[11px] hidden sm:inline">{voiceOutputEnabled ? 'Voice On' : 'Voice Off'}</span>
              </button>
            </div>

            {/* 3D Orb Canvas */}
            <div className="w-full h-64 sm:h-72 my-2 relative">
              <AvatarOrb state={avatarState} amplitude={amplitude} />
            </div>

            {/* Avatar Badge Footer */}
            <div className="w-full text-center z-10 pt-2 border-t border-cyan-500/20">
              <h3 className="text-lg font-bold text-white tracking-tight flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Aashrith's Neural Twin
              </h3>
              <p className="text-xs font-mono text-cyan-300/80 mt-0.5">
                Powered by Gemini RAG & Web Speech Synthesis
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Chat Interface */}
          <div className="lg:col-span-7 glass-panel rounded-3xl border border-cyan-500/20 p-6 flex flex-col justify-between h-[520px] bg-[#0d111e]/90">
            
            {/* Chat Messages History */}
            <div ref={chatContainerRef} className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-cyan-500/30">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-md'
                        : 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400'
                    }`}>
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>

                    <div className={`max-w-[82%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-tr-none shadow-md'
                        : 'glass-panel border border-cyan-500/20 text-gray-200 rounded-tl-none'
                    }`}>
                      <p>{msg.content}</p>
                      <span className="block text-[10px] text-gray-400 font-mono mt-1.5 text-right opacity-75">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Thinking / Searching Indicator */}
              {avatarState === 'thinking' && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="glass-panel p-3 rounded-2xl rounded-tl-none border border-cyan-500/20 text-xs font-mono text-cyan-300 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    Searching resume knowledge base & calling Gemini...
                  </div>
                </div>
              )}
            </div>

            {/* Suggested Question Quick Chips */}
            <div className="py-3 border-t border-white/5 my-2">
              <p className="text-[11px] font-mono text-gray-400 mb-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                Try asking:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSendMessage(q)}
                    disabled={avatarState === 'thinking'}
                    className="px-3 py-1 text-xs font-mono rounded-lg glass-panel hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 transition-all hover:scale-105 disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar with Voice Mic Button */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              {/* Microphone Voice Button */}
              {speechSupported && (
                <button
                  type="button"
                  onClick={toggleListening}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-center ${
                    isListening
                      ? 'bg-emerald-500 text-white border-emerald-400 animate-pulse shadow-lg shadow-emerald-500/50'
                      : 'glass-panel text-cyan-400 border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10'
                  }`}
                  title={isListening ? "Stop Listening" : "Speak your question"}
                >
                  {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </button>
              )}

              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder={isListening ? "Listening... Speak now..." : "Ask Aashrith's AI avatar a question..."}
                disabled={avatarState === 'thinking'}
                className="flex-1 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 text-xs sm:text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
              />

              <button
                type="submit"
                disabled={!inputQuery.trim() || avatarState === 'thinking'}
                className="px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white hover:from-cyan-400 hover:to-indigo-500 disabled:opacity-40 transition-all shadow-md flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
