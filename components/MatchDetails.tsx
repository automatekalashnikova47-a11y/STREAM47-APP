
import React from 'react';
import { LiveStream } from '../types';

interface MatchDetailsProps {
  stream: LiveStream;
}

const MatchDetails: React.FC<MatchDetailsProps> = ({ stream }) => {
  const getButtonState = () => {
    switch(stream.actionStatus) {
      case 'live':
        return { label: 'Watch Now', action: () => window.location.hash = `#links/${stream.id}`, color: 'bg-red-600 hover:bg-red-700', icon: 'fa-play', disabled: false };
      case 'highlights':
        return { label: 'Watch Highlights', action: () => window.location.hash = `#watch/${stream.id}/${stream.links?.[0]?.id || 'h1'}`, color: 'bg-blue-600 hover:bg-blue-700', icon: 'fa-film', disabled: false };
      default:
        return { label: 'Coming Soon', action: () => {}, color: 'bg-slate-700 cursor-not-allowed', icon: 'fa-clock', disabled: true };
    }
  };

  const btn = getButtonState();

  const handleBackToPortal = () => {
    // Navigate back to the main portal view by clearing the hash
    window.location.hash = '';
  };

  return (
    <div className="min-h-[80vh] bg-[#0f172a] relative overflow-hidden flex flex-col items-center justify-center p-6">
      {/* Background Decorative */}
      <div className="absolute inset-0 opacity-20">
         <img src={stream.thumbnail} className="w-full h-full object-cover blur-3xl scale-150" alt="" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/80 to-transparent"></div>

      <div className="relative z-10 w-full max-w-5xl animate-fadeIn">
        <div className="text-center mb-12">
          <p className="text-red-600 font-black uppercase tracking-[0.4em] text-xs mb-4">{stream.league}</p>
          <h1 className="text-4xl md:text-7xl font-oswald font-black italic uppercase text-white tracking-tighter leading-none">
            {stream.homeTeam ? `${stream.homeTeam} vs ${stream.awayTeam}` : stream.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center mb-16">
          <div className="text-center group">
             <div className="w-40 h-40 md:w-56 md:h-56 mx-auto bg-white/5 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-xl group-hover:scale-105 transition-transform">
                <span className="text-5xl font-oswald font-black text-white">{stream.homeTeam?.charAt(0)}</span>
             </div>
             <h3 className="text-2xl font-oswald font-bold text-white mt-6 uppercase">{stream.homeTeam}</h3>
          </div>

          <div className="flex flex-col items-center justify-center">
             <div className="text-red-600 font-oswald font-black text-6xl italic mb-4">VS</div>
             <div className="bg-white/5 border border-white/10 px-6 py-2 rounded-full backdrop-blur-md">
                <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{stream.isLive ? 'Live Stream Active' : stream.startTime}</span>
             </div>
          </div>

          <div className="text-center group">
             <div className="w-40 h-40 md:w-56 md:h-56 mx-auto bg-white/5 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-xl group-hover:scale-105 transition-transform">
                <span className="text-5xl font-oswald font-black text-white">{stream.awayTeam?.charAt(0)}</span>
             </div>
             <h3 className="text-2xl font-oswald font-bold text-white mt-6 uppercase">{stream.awayTeam}</h3>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-6">
          <button 
            onClick={btn.action}
            disabled={btn.disabled}
            className={`w-full max-w-md ${btn.color} text-white py-5 rounded-2xl font-black text-lg uppercase tracking-[0.2em] flex items-center justify-center shadow-2xl transition-all transform hover:scale-105 active:scale-95`}
          >
            <i className={`fa-solid ${btn.icon} mr-4`}></i>
            {btn.label}
          </button>
          
          <button 
            onClick={handleBackToPortal}
            className="text-[10px] font-black uppercase text-gray-500 hover:text-white tracking-widest flex items-center transition-colors"
          >
            <i className="fa-solid fa-chevron-left mr-2"></i> Back to Portal
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchDetails;
