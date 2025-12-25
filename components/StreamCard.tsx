
import React from 'react';
import { LiveStream } from '../types';
import FavoriteToggle from './FavoriteToggle';

interface StreamCardProps {
  stream: LiveStream;
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
}

const StreamCard: React.FC<StreamCardProps> = ({ stream, favorites, onToggleFavorite }) => {
  const handleClick = () => {
    window.location.hash = `#match/${stream.id}`;
  };

  return (
    <div 
      onClick={handleClick}
      className="group relative bg-white dark:bg-[#1e293b] rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-slate-100 dark:border-transparent"
    >
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={stream.thumbnail} 
          alt={stream.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-40 group-hover:opacity-60"></div>
        
        {stream.isLive ? (
          <div className="absolute top-3 left-3 flex items-center space-x-2">
            <span className="bg-red-600 text-[10px] font-black uppercase px-2 py-0.5 rounded-sm flex items-center text-white shadow-lg">
              <span className="w-1.5 h-1.5 bg-white rounded-full mr-1.5 animate-pulse"></span>
              LIVE
            </span>
          </div>
        ) : (
          <div className="absolute top-3 left-3">
             <span className="bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase px-2 py-0.5 rounded-sm border border-white/20 text-white">
               {stream.startTime}
             </span>
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
           <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/30 transform scale-50 group-hover:scale-100 transition-transform shadow-lg shadow-black/20">
             <i className="fa-solid fa-circle-info text-white"></i>
           </div>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <p className="text-[10px] font-black uppercase tracking-widest text-red-600">{stream.league}</p>
          <FavoriteToggle 
            id={stream.league} 
            isFavorite={favorites.has(stream.league)} 
            onToggle={onToggleFavorite}
            size="sm"
          />
        </div>
        
        <h3 className="text-sm font-bold text-slate-800 dark:text-white line-clamp-1 group-hover:text-red-600 transition-colors">
          {stream.title}
        </h3>

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 dark:text-gray-400 font-medium border-t border-slate-50 dark:border-white/5 pt-3">
          <span className="flex items-center uppercase tracking-widest font-bold text-[9px]">
            <i className="fa-solid fa-trophy mr-1.5 text-xs text-yellow-500/50"></i>
            {stream.category}
          </span>
          <span className="text-[9px] font-black text-gray-400">DETAILS <i className="fa-solid fa-chevron-right ml-1"></i></span>
        </div>
      </div>
    </div>
  );
};

export default StreamCard;
