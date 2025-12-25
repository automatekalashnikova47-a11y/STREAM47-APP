
import React from 'react';
import { LiveStream } from '../types';

interface LinksPageProps {
  stream: LiveStream;
}

const LinksPage: React.FC<LinksPageProps> = ({ stream }) => {
  const handleBack = () => {
    // Explicitly navigate back to the match details page for this stream
    window.location.hash = `#match/${stream.id}`;
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 animate-fadeIn">
      <div className="mb-12">
        <button 
          onClick={handleBack}
          className="text-[10px] font-black text-gray-400 hover:text-red-500 uppercase tracking-widest mb-6 block"
        >
          <i className="fa-solid fa-arrow-left mr-2"></i> Back to Match
        </button>
        <h2 className="text-3xl font-oswald font-black italic uppercase text-slate-900 dark:text-white tracking-tight">
          Select Streaming <span className="text-red-600">Server</span>
        </h2>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-2">Best quality servers selected for your region</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stream.links?.map((link, idx) => (
          <button
            key={link.id}
            onClick={() => window.location.hash = `#watch/${stream.id}/${link.id}`}
            className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/5 rounded-3xl p-6 flex items-center justify-between group hover:border-red-600/50 hover:shadow-2xl transition-all text-left"
          >
            <div className="flex items-center space-x-5">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-red-600 font-oswald font-black text-xl italic group-hover:bg-red-600 group-hover:text-white transition-all shadow-sm">
                0{idx + 1}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider">{link.name}</h4>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-[10px] font-black bg-red-600/10 text-red-500 px-2 py-0.5 rounded uppercase">{link.quality}</span>
                  <span className="text-[10px] font-bold text-green-500 flex items-center">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5 animate-pulse"></span>
                    Fast Response
                  </span>
                </div>
              </div>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-red-600 transform translate-x-0 group-hover:translate-x-2 transition-all"></i>
          </button>
        ))}
      </div>

      <div className="mt-12 p-8 bg-blue-600/5 border border-blue-600/10 rounded-[2.5rem] flex items-start space-x-6">
        <i className="fa-solid fa-circle-info text-blue-500 text-xl mt-1"></i>
        <div>
          <h4 className="text-sm font-black uppercase tracking-widest text-blue-500 mb-2">Streaming Help</h4>
          <p className="text-xs text-gray-500 leading-relaxed font-medium">
            If you encounter buffering, please try switching to an alternative server. Our 4K servers require at least 25Mbps connection for a stable experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LinksPage;
