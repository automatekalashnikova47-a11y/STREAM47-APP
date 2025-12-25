
import React from 'react';
import { LiveStream } from '../types';
import FavoriteToggle from './FavoriteToggle';

interface VideoPlayerProps {
  stream: LiveStream;
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ stream, favorites, onToggleFavorite }) => {
  return (
    <div className="relative aspect-video w-full bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/5">
      <img 
        src={stream.thumbnail} 
        alt="Player background" 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      
      {/* Simulation of Player Overlay */}
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10">
        <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <span className="bg-red-600 text-xs font-black px-3 py-1 rounded-sm animate-pulse">LIVE</span>
            <div className="bg-black/40 backdrop-blur-xl px-4 py-1.5 rounded-full border border-white/10 text-sm font-bold">
              <span className="text-gray-400">4K Ultra HD</span> • <span className="text-white">English</span>
            </div>
          </div>
          <div className="flex space-x-3">
             <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                <i className="fa-solid fa-gear"></i>
             </button>
             <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                <i className="fa-solid fa-expand"></i>
             </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 mb-2">
              <p className="text-red-500 font-black text-sm uppercase tracking-[0.2em]">{stream.league}</p>
              <FavoriteToggle 
                id={stream.league} 
                isFavorite={favorites.has(stream.league)} 
                onToggle={onToggleFavorite}
                size="sm"
              />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-oswald font-black text-white leading-tight mb-4 tracking-tight uppercase italic flex flex-wrap items-center">
              <span>{stream.homeTeam}</span>
              <FavoriteToggle 
                id={stream.homeTeam || ''} 
                isFavorite={favorites.has(stream.homeTeam || '')} 
                onToggle={onToggleFavorite}
                className="ml-3 mr-4"
              />
              <span className="text-red-600 mr-4">vs</span>
              <span>{stream.awayTeam}</span>
              <FavoriteToggle 
                id={stream.awayTeam || ''} 
                isFavorite={favorites.has(stream.awayTeam || '')} 
                onToggle={onToggleFavorite}
                className="ml-3"
              />
            </h1>
            
            <div className="flex items-center space-x-6 text-sm font-bold text-gray-300">
               <span className="flex items-center"><i className="fa-solid fa-eye mr-2"></i> {stream.viewerCount} watching</span>
               <span className="flex items-center"><i className="fa-solid fa-comment mr-2"></i> Live Chat Active</span>
            </div>
          </div>
          <div className="flex space-x-4">
             <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold flex items-center transition-all transform hover:scale-105">
                <i className="fa-solid fa-play mr-2"></i> WATCH LIVE
             </button>
             <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-lg font-bold border border-white/20 transition-all">
                STATS
             </button>
          </div>
        </div>
      </div>

      {/* Progress Bar Simulation */}
      <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/10">
        <div className="h-full bg-red-600 w-3/4 relative">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-red-600 border-2 border-white rounded-full shadow-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
