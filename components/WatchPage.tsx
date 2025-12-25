
import React, { useEffect, useRef, useState } from 'react';
import { LiveStream, StreamLink } from '../types';

interface WatchPageProps {
  stream: LiveStream;
  link: StreamLink;
}

const WatchPage: React.FC<WatchPageProps> = ({ stream, link }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPipSupported, setIsPipSupported] = useState(false);

  useEffect(() => {
    // Check if Picture-in-Picture is supported by the browser
    if (typeof document !== 'undefined' && 'pictureInPictureEnabled' in document) {
      setIsPipSupported(true);
    }
  }, []);

  useEffect(() => {
    if (link.type === 'hls' && videoRef.current) {
      // In a real app, you'd use hls.js here. 
      // For this prototype, we're assuming the browser supports native HLS (Safari/Mobile) or placeholder logic.
      console.log('Loading HLS stream:', link.url);
    }
  }, [link]);

  const togglePip = async () => {
    try {
      if (videoRef.current) {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await videoRef.current.requestPictureInPicture();
        }
      } else if (link.type === 'youtube' || link.type === 'iframe') {
        // Fallback for iframes: show a premium toast or alert
        alert("Picture-in-Picture for external embeds is managed by your browser's global media controls (usually in the toolbar).");
      }
    } catch (error) {
      console.error('PiP failed', error);
    }
  };

  const handleBack = () => {
    // Navigate specifically back to the links selection page for this stream
    window.location.hash = `#links/${stream.id}`;
  };

  const renderPlayer = () => {
    switch(link.type) {
      case 'youtube':
        return (
          <iframe 
            src={`${link.url}?autoplay=1&rel=0`}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        );
      case 'iframe':
        return (
          <iframe src={link.url} className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
        );
      case 'hls':
      case 'mp4':
        return (
          <video 
            ref={videoRef}
            src={link.type === 'mp4' ? link.url : undefined}
            className="w-full h-full bg-black"
            controls
            autoPlay
            poster={stream.thumbnail}
            playsInline
          ></video>
        );
      default:
        return <div className="flex items-center justify-center h-full text-white">Source Error</div>;
    }
  };

  const isNativeVideo = link.type === 'hls' || link.type === 'mp4';

  return (
    <div className="bg-[#020617] min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-[#0f172a] border-b border-white/5 p-4 flex items-center justify-between">
         <div className="flex items-center space-x-4">
            <button 
              onClick={handleBack}
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-red-600 transition-all"
              title="Back to Servers"
            >
              <i className="fa-solid fa-arrow-left text-xs"></i>
            </button>
            <div>
              <h2 className="text-white font-oswald font-black uppercase italic tracking-tight text-sm">
                {stream.homeTeam ? `${stream.homeTeam} vs ${stream.awayTeam}` : stream.title}
              </h2>
              <p className="text-[10px] font-black text-red-600 uppercase tracking-widest leading-none mt-1">
                {link.name} • {link.quality} Live
              </p>
            </div>
         </div>
         <div className="flex items-center space-x-4 md:space-x-6">
            <div className="hidden sm:flex items-center text-white text-xs font-bold uppercase tracking-widest mr-4">
               <span className="flex items-center"><i className="fa-solid fa-eye text-red-600 mr-2"></i> {stream.viewerCount}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              {isPipSupported && (
                <button 
                  onClick={togglePip}
                  title="Picture-in-Picture"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all border ${
                    isNativeVideo 
                      ? 'bg-red-600/10 border-red-500/30 text-red-500 hover:bg-red-600 hover:text-white' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <i className="fa-solid fa-window-restore text-sm"></i>
                </button>
              )}
              <button className="hidden md:flex bg-white/5 px-4 py-2.5 rounded-xl hover:bg-white/10 transition-all border border-white/10 text-xs font-black uppercase tracking-widest text-white">
                Report Bug
              </button>
            </div>
         </div>
      </div>

      {/* Main Video Section */}
      <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
        <div className="flex-grow bg-black relative flex flex-col">
          <div className="flex-grow aspect-video bg-black flex items-center justify-center relative group">
            {renderPlayer()}
            
            {/* Overlay for native video PiP indicator */}
            {isNativeVideo && (
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={togglePip}
                  className="bg-black/40 backdrop-blur-md border border-white/20 text-white p-3 rounded-full hover:bg-red-600 transition-all shadow-xl"
                >
                  <i className="fa-solid fa-up-right-from-square"></i>
                </button>
              </div>
            )}
          </div>
          
          {/* Stream Switching Buttons */}
          <div className="p-4 bg-[#0f172a] border-t border-white/5 flex flex-wrap gap-2">
            <span className="w-full text-[9px] font-black uppercase text-gray-500 mb-2 tracking-widest">Available Servers</span>
            {stream.links?.map(l => (
              <button
                key={l.id}
                onClick={() => window.location.hash = `#watch/${stream.id}/${l.id}`}
                className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  link.id === l.id ? 'bg-red-600 text-white shadow-lg' : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>

        {/* Side Chat - Cinematic Sidebar */}
        <div className="w-full lg:w-96 bg-[#0f172a] border-l border-white/5 flex flex-col shrink-0">
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-white font-black uppercase text-[10px] tracking-widest flex items-center">
              <i className="fa-solid fa-comments text-red-600 mr-2 text-sm"></i>
              Arena Chat
            </h3>
            <span className="text-[8px] font-bold text-green-500 uppercase tracking-[0.2em] flex items-center">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              Connected
            </span>
          </div>
          <div className="flex-grow p-4 overflow-y-auto space-y-4 max-h-[40vh] lg:max-h-none scrollbar-thin">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="flex items-start space-x-3 group animate-fadeIn" style={{ animationDelay: `${i * 100}ms` }}>
                <div className={`w-8 h-8 rounded-xl border border-white/10 flex items-center justify-center font-bold text-[10px] text-white bg-slate-800 shrink-0`}>
                  {String.fromCharCode(65 + i)}
                </div>
                <div className="flex-grow bg-white/5 p-3 rounded-2xl rounded-tl-none border border-white/5">
                  <span className="text-red-500 font-black text-[9px] uppercase block mb-1">Fan_{i}82</span>
                  <p className="text-gray-400 text-xs leading-relaxed font-medium">Server quality is insane! Loving the 4K feed. ⚽️🔥</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-white/5 bg-black/20">
             <div className="relative">
               <input 
                type="text" 
                placeholder="Join the conversation..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-gray-500 focus:ring-1 focus:ring-red-600 outline-none transition-all" 
               />
               <button className="absolute right-3 top-1/2 -translate-y-1/2 text-red-600 hover:text-white transition-colors">
                 <i className="fa-solid fa-paper-plane"></i>
               </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchPage;
