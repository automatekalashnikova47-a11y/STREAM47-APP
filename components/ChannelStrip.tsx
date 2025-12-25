
import React from 'react';
import { MOCK_CHANNELS } from '../constants';

const ChannelStrip: React.FC = () => {
  return (
    <div className="py-8">
      <h3 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6">Popular Channels</h3>
      <div className="flex space-x-6 overflow-x-auto pb-4 scrollbar-hide">
        {MOCK_CHANNELS.map((channel) => (
          <div 
            key={channel.id} 
            className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-[#1e293b] to-[#0f172a] border border-white/5 flex flex-col items-center justify-center group cursor-pointer hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.1)] transition-all"
          >
            <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-white/5 flex items-center justify-center mb-3 group-hover:bg-red-600 transition-colors">
              <span className="font-oswald font-black text-lg md:text-xl italic">{channel.logo}</span>
            </div>
            <span className="text-[10px] md:text-xs font-bold text-gray-400 group-hover:text-white uppercase tracking-wider">{channel.name}</span>
          </div>
        ))}
        {/* Placeholder for more */}
        <div className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white/5 border border-dashed border-white/10 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
          <i className="fa-solid fa-plus text-gray-500"></i>
        </div>
      </div>
    </div>
  );
};

export default ChannelStrip;
