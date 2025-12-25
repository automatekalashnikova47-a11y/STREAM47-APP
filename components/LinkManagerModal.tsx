
import React, { useState } from 'react';
import { LiveStream, StreamLink } from '../types';

interface LinkManagerModalProps {
  stream: LiveStream;
  onClose: () => void;
  onUpdate: (links: StreamLink[]) => void;
}

const LinkManagerModal: React.FC<LinkManagerModalProps> = ({ stream, onClose, onUpdate }) => {
  const [links, setLinks] = useState<StreamLink[]>(stream.links || []);
  const [newLink, setNewLink] = useState<Partial<StreamLink>>({
    name: '',
    url: '',
    type: 'iframe',
    quality: '1080p'
  });

  const handleAddLink = () => {
    if (!newLink.name || !newLink.url) return;
    
    const linkToAdd: StreamLink = {
      id: `l-${Date.now()}`,
      name: newLink.name,
      url: newLink.url,
      type: newLink.type as any,
      quality: newLink.quality as any
    };

    setLinks([...links, linkToAdd]);
    setNewLink({ name: '', url: '', type: 'iframe', quality: '1080p' });
  };

  const handleRemoveLink = (id: string) => {
    setLinks(links.filter(l => l.id !== id));
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-2xl bg-[#0f172a] rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/5 relative flex flex-col max-h-[90vh]">
        <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
          <div>
            <h2 className="text-2xl font-oswald font-black italic uppercase text-white tracking-tight">
              Manage Watch <span className="text-red-600">Links</span>
            </h2>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
              For: {stream.title}
            </p>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-red-500 transition-colors">
            <i className="fa-solid fa-circle-xmark text-2xl"></i>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8 space-y-8 scrollbar-thin">
          {/* Add New Link Section */}
          <section>
            <h3 className="text-[10px] font-black uppercase text-red-500 tracking-[0.2em] mb-4">Add New Source</h3>
            <div className="grid grid-cols-2 gap-4 bg-white/5 p-6 rounded-3xl border border-white/5">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-[9px] font-black uppercase text-slate-500 tracking-widest mb-2 ml-1">Server Name</label>
                <input 
                  type="text" 
                  value={newLink.name}
                  onChange={(e) => setNewLink({...newLink, name: e.target.value})}
                  placeholder="e.g. Server 1 (Primary)"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none focus:ring-1 focus:ring-red-600 transition-all"
                />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-[9px] font-black uppercase text-slate-500 tracking-widest mb-2 ml-1">Stream URL</label>
                <input 
                  type="text" 
                  value={newLink.url}
                  onChange={(e) => setNewLink({...newLink, url: e.target.value})}
                  placeholder="https://..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none focus:ring-1 focus:ring-red-600 transition-all"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-[9px] font-black uppercase text-slate-500 tracking-widest mb-2 ml-1">Type</label>
                <select 
                  value={newLink.type}
                  onChange={(e) => setNewLink({...newLink, type: e.target.value as any})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none focus:ring-1 focus:ring-red-600 transition-all"
                >
                  <option value="iframe">iFrame Embed</option>
                  <option value="hls">HLS (m3u8)</option>
                  <option value="youtube">YouTube</option>
                  <option value="mp4">MP4 Video</option>
                </select>
              </div>
              <div className="col-span-1">
                <label className="block text-[9px] font-black uppercase text-slate-500 tracking-widest mb-2 ml-1">Quality</label>
                <select 
                  value={newLink.quality}
                  onChange={(e) => setNewLink({...newLink, quality: e.target.value as any})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none focus:ring-1 focus:ring-red-600 transition-all"
                >
                  <option value="4K">4K Ultra HD</option>
                  <option value="1080p">1080p Full HD</option>
                  <option value="720p">720p HD</option>
                </select>
              </div>
              <div className="col-span-2 pt-2">
                <button 
                  onClick={handleAddLink}
                  className="w-full bg-white text-slate-900 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-xl"
                >
                  <i className="fa-solid fa-plus mr-2"></i> Add Stream Source
                </button>
              </div>
            </div>
          </section>

          {/* List Existing Links */}
          <section>
            <h3 className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] mb-4">Current Active Links ({links.length})</h3>
            <div className="space-y-3">
              {links.length === 0 ? (
                <div className="py-12 text-center border-2 border-dashed border-white/5 rounded-3xl">
                   <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest italic">No links added to this match yet</p>
                </div>
              ) : (
                links.map((link) => (
                  <div key={link.id} className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center justify-between group hover:border-white/10 transition-all">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-red-600/10 flex items-center justify-center text-red-500 text-sm">
                        <i className={`fa-solid ${link.type === 'youtube' ? 'fa-brands fa-youtube' : 'fa-play'}`}></i>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider">{link.name}</h4>
                        <p className="text-[9px] text-slate-500 truncate max-w-xs">{link.url}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-[8px] font-black bg-white/10 text-white px-2 py-1 rounded uppercase">{link.quality}</span>
                      <button 
                        onClick={() => handleRemoveLink(link.id)}
                        className="text-slate-600 hover:text-red-500 transition-colors p-2"
                      >
                        <i className="fa-solid fa-trash-can text-sm"></i>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <div className="p-8 border-t border-white/5 bg-black/40 flex justify-end space-x-4">
          <button 
            onClick={onClose}
            className="px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-all"
          >
            Cancel
          </button>
          <button 
            onClick={() => onUpdate(links)}
            className="px-10 py-3 rounded-xl bg-red-600 text-white font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-all shadow-xl shadow-red-600/10"
          >
            Save All Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default LinkManagerModal;
