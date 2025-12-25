
import React, { useState, useEffect } from 'react';
import { getDiscoveryList } from '../services/geminiService';
import { DiscoveryItem } from '../types';
import { CATEGORIES } from '../constants';

interface DiscoveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFavorite: (id: string) => void;
  favorites: Set<string>;
}

const DiscoveryModal: React.FC<DiscoveryModalProps> = ({ isOpen, onClose, onFavorite, favorites }) => {
  const [step, setStep] = useState<'sport' | 'league' | 'team'>('sport');
  const [selectedSport, setSelectedSport] = useState('');
  const [selectedLeague, setSelectedLeague] = useState('');
  const [items, setItems] = useState<DiscoveryItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (step === 'league' && selectedSport) {
      fetchItems('leagues', selectedSport);
    } else if (step === 'team' && selectedLeague) {
      fetchItems('teams', selectedLeague);
    }
  }, [step, selectedSport, selectedLeague]);

  const fetchItems = async (type: 'leagues' | 'teams', context: string) => {
    setLoading(true);
    const results = await getDiscoveryList(type, context);
    setItems(results);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#1e293b] w-full max-w-2xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-red-600/10 to-transparent">
          <div>
            <h2 className="text-xl font-oswald font-black uppercase italic tracking-tight text-white">
              Discovery <span className="text-red-600">Hub</span>
            </h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
              {step === 'sport' ? 'Select a Sport' : step === 'league' ? `Top Leagues in ${selectedSport}` : `Top Teams in ${selectedLeague}`}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-6">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="h-16 bg-white/5 rounded-xl animate-pulse flex items-center px-4">
                  <div className="w-8 h-8 rounded-lg bg-white/10 mr-4"></div>
                  <div className="flex-grow">
                    <div className="h-3 bg-white/10 w-1/3 rounded mb-2"></div>
                    <div className="h-2 bg-white/10 w-1/2 rounded"></div>
                  </div>
                </div>
              ))}
              <p className="text-center text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-8">AI is fetching current rankings...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {step === 'sport' && CATEGORIES.filter(c => c !== 'All' && c !== 'Favorites').map(sport => (
                <button
                  key={sport}
                  onClick={() => {
                    setSelectedSport(sport);
                    setStep('league');
                  }}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-red-500/50 transition-all text-left group"
                >
                  <span className="font-bold text-sm text-gray-300 group-hover:text-white uppercase tracking-wider">{sport}</span>
                  <i className="fa-solid fa-chevron-right text-gray-600 group-hover:text-red-500 transition-colors"></i>
                </button>
              ))}

              {(step === 'league' || step === 'team') && items.map(item => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all"
                >
                  <div 
                    className="flex-grow cursor-pointer" 
                    onClick={() => {
                      if (step === 'league') {
                        setSelectedLeague(item.name);
                        setStep('team');
                      }
                    }}
                  >
                    <h4 className="font-bold text-sm text-white uppercase tracking-wider">{item.name}</h4>
                    {item.description && <p className="text-[10px] text-gray-500 line-clamp-1 mt-1">{item.description}</p>}
                  </div>
                  <button
                    onClick={() => onFavorite(item.name)}
                    className={`ml-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      favorites.has(item.name) ? 'bg-red-600 text-white' : 'bg-white/5 text-gray-500 hover:bg-white/10'
                    }`}
                  >
                    <i className={`fa-heart ${favorites.has(item.name) ? 'fa-solid' : 'fa-regular'}`}></i>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/5 flex justify-between bg-black/20">
          {step !== 'sport' ? (
            <button
              onClick={() => setStep(step === 'team' ? 'league' : 'sport')}
              className="text-xs font-bold text-gray-500 hover:text-white uppercase tracking-widest flex items-center"
            >
              <i className="fa-solid fa-arrow-left mr-2"></i> Back
            </button>
          ) : (
            <div></div>
          )}
          <button
            onClick={onClose}
            className="bg-red-600 text-white px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryModal;
