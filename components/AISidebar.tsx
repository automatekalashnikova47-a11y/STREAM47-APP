
import React, { useState } from 'react';
import { getSportsInsight } from '../services/geminiService';
import { AIResponse } from '../types';

const AISidebar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<AIResponse | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    setResponse(null);
    const result = await getSportsInsight(query);
    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/5 p-6 rounded-2xl h-fit shadow-xl shadow-slate-200/50 dark:shadow-none">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-tr from-red-600 to-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-red-600/20">
          <i className="fa-solid fa-microchip text-sm"></i>
        </div>
        <div>
          <h3 className="font-oswald text-lg font-black tracking-tight text-slate-900 dark:text-white uppercase italic">Live Analyzer</h3>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Powered by Gemini AI</p>
        </div>
      </div>
      
      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative group">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about live stats..." 
            className="w-full bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-4 text-xs text-slate-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all"
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 disabled:opacity-50 transition-colors"
          >
            {loading ? (
              <i className="fa-solid fa-circle-notch animate-spin"></i>
            ) : (
              <i className="fa-solid fa-bolt"></i>
            )}
          </button>
        </div>
      </form>

      {response && (
        <div className="animate-fadeIn space-y-4">
          <div className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed bg-slate-50 dark:bg-white/5 p-4 rounded-xl border border-slate-100 dark:border-white/5 italic">
            {response.text}
          </div>
          
          {response.sources.length > 0 && (
            <div className="pt-2">
              <h4 className="text-[9px] font-black uppercase text-gray-400 mb-3 tracking-[0.2em]">Verified Sources</h4>
              <div className="flex flex-col space-y-2">
                {response.sources.map((source, i) => (
                  <a 
                    key={i} 
                    href={source.web.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-[10px] text-red-600 hover:text-red-400 transition-colors truncate"
                  >
                    <i className="fa-solid fa-earth-americas mr-2 opacity-50"></i>
                    {source.web.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!response && !loading && (
        <div className="text-gray-400 text-[10px] text-center font-bold uppercase tracking-widest py-2">
          "What is the current NBA score?"
        </div>
      )}
    </div>
  );
};

export default AISidebar;
