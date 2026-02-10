
import React, { useState } from 'react';
import { Wine, Sparkles, Send, GlassWater } from 'lucide-react';
import { getBistroRecommendation } from '../geminiService';

const AIPairing: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    const result = await getBistroRecommendation(input);
    setResponse(result || null);
    setLoading(false);
  };

  return (
    <section className="py-40 px-6 bg-[#121212] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full"></div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="mb-16">
          <div className="inline-block p-4 border border-gold/20 rounded-full mb-8">
            <Wine className="gold-text" size={40} strokeWidth={1} />
          </div>
          <h2 className="text-5xl md:text-7xl font-serif italic text-white mb-6">The <span className="gold-text">Sommelier's</span> Advice</h2>
          <p className="text-white/50 font-light tracking-[0.2em] text-[10px] uppercase">Harnessing Gemini Intelligence for the Perfect Pairing</p>
        </div>

        <div className="bg-white/[0.02] border border-white/5 p-8 md:p-16 rounded-sm shadow-inner">
          <form onSubmit={handleAsk} className="relative mb-12">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell us what flavors you are craving..."
              className="w-full bg-transparent border-b border-white/20 px-4 py-6 text-2xl text-white focus:outline-none focus:border-gold transition-all italic font-serif"
            />
            <button 
              type="submit" 
              disabled={loading}
              className="absolute right-0 bottom-6 gold-text hover:text-white transition-colors disabled:opacity-30"
            >
              <Send size={24} />
            </button>
          </form>

          {loading ? (
            <div className="flex flex-col items-center gap-6 py-12">
              <div className="w-12 h-12 border border-gold/30 border-t-gold rounded-full animate-spin"></div>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold animate-pulse">Consulting the Cellar</p>
            </div>
          ) : response ? (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
               <div className="relative p-10 border border-gold/10 bg-white/[0.01]">
                  <Sparkles className="absolute -top-3 -left-3 gold-text opacity-50" size={24} />
                  <p className="text-2xl md:text-3xl text-white/90 leading-relaxed font-serif italic mb-8">
                    "{response}"
                  </p>
                  <div className="flex items-center justify-center gap-4 text-gold/60">
                    <div className="h-[1px] w-12 bg-gold/20"></div>
                    <GlassWater size={20} />
                    <div className="h-[1px] w-12 bg-gold/20"></div>
                  </div>
               </div>
               <button 
                onClick={() => {setResponse(null); setInput('');}} 
                className="mt-12 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 hover:text-gold transition-colors"
               >
                 Consult Again
               </button>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-4 opacity-40">
              {['Classic Seafood', 'Rich Pasta', 'Light Mediterranean', 'Something Bold'].map(hint => (
                <button 
                  key={hint}
                  onClick={() => setInput(hint)}
                  className="px-6 py-2 border border-white/10 rounded-full text-[9px] font-bold uppercase tracking-widest text-white hover:border-gold hover:text-gold transition-all"
                >
                  {hint}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIPairing;
