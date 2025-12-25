
import React, { useState } from 'react';
import { LiveStream, StreamLink } from '../types';
import LinkManagerModal from './LinkManagerModal';

interface AdminPanelProps {
  onClose: () => void;
  onLogout: () => void;
  user: { email: string; name: string; isAdmin: boolean };
  streams: LiveStream[];
  onUpdateStatus: (id: string, status: 'live' | 'highlights' | 'off') => void;
  onUpdateLinks: (id: string, links: StreamLink[]) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onClose, onLogout, user, streams, onUpdateStatus, onUpdateLinks }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'streams' | 'scores'>('dashboard');
  const [selectedStreamForLinks, setSelectedStreamForLinks] = useState<LiveStream | null>(null);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 flex font-inter">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0f172a] border-r border-white/5 flex flex-col fixed h-full">
        <div className="p-6 border-b border-white/5">
          <div className="inline-flex items-center border-[2px] border-white p-1">
            <div className="bg-white px-2 py-0.5 mr-1">
              <span className="text-[#020617] font-oswald font-black text-sm italic uppercase tracking-tighter">STREAM</span>
            </div>
            <span className="text-white font-oswald font-black text-sm italic uppercase tracking-tighter">ADMIN</span>
          </div>
        </div>

        <nav className="flex-grow p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'dashboard' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'hover:bg-white/5 text-slate-500'}`}
          >
            <i className="fa-solid fa-chart-line w-5"></i>
            <span>Overview</span>
          </button>
          <button 
            onClick={() => setActiveTab('streams')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'streams' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'hover:bg-white/5 text-slate-500'}`}
          >
            <i className="fa-solid fa-video w-5"></i>
            <span>Streams</span>
          </button>
          <button 
            onClick={() => setActiveTab('scores')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-widest transition-all ${activeTab === 'scores' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'hover:bg-white/5 text-slate-500'}`}
          >
            <i className="fa-solid fa-list-check w-5"></i>
            <span>Scores</span>
          </button>
          <div className="pt-4 mt-4 border-t border-white/5">
             <button 
              onClick={onClose}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-all"
            >
              <i className="fa-solid fa-arrow-left-long w-5"></i>
              <span>Back to Portal</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-grow p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-oswald font-black uppercase italic tracking-tight text-white">
              {activeTab === 'dashboard' ? 'System Overview' : activeTab === 'streams' ? 'Match Management' : 'Live Scoring'}
            </h1>
          </div>
          <div className="flex items-center space-x-3 bg-white/5 pl-4 pr-2 py-2 rounded-full border border-white/5">
            <span className="text-[10px] font-black uppercase text-white">{user.name}</span>
            <button onClick={onLogout} className="ml-2 w-8 h-8 rounded-full bg-white/5 hover:bg-red-600 transition-all flex items-center justify-center text-slate-400 hover:text-white">
              <i className="fa-solid fa-right-from-bracket text-xs"></i>
            </button>
          </div>
        </header>

        {activeTab === 'streams' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#0f172a] border border-white/5 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500">Match Details</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500">Watch CTA Action</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500">Watch Links</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500">Status</th>
                    <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-500 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {streams.map((stream) => (
                    <tr key={stream.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-4">
                          <img src={stream.thumbnail} className="w-12 h-8 rounded object-cover" alt="" />
                          <div className="text-sm font-bold text-white">{stream.title}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-1">
                          {[
                            { id: 'live', label: 'LIVE', color: 'text-red-500' },
                            { id: 'highlights', label: 'HIGHLIGHTS', color: 'text-blue-500' },
                            { id: 'off', label: 'OFF', color: 'text-gray-500' }
                          ].map(opt => (
                            <button
                              key={opt.id}
                              onClick={() => onUpdateStatus(stream.id, opt.id as any)}
                              className={`px-3 py-1 text-[9px] font-black uppercase rounded-lg border transition-all ${
                                stream.actionStatus === opt.id 
                                ? `bg-white/10 ${opt.color} border-white/20` 
                                : 'bg-transparent text-slate-600 border-white/5 hover:border-white/10'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => setSelectedStreamForLinks(stream)}
                          className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-300 transition-all flex items-center"
                        >
                          <i className="fa-solid fa-link mr-2 text-red-500"></i>
                          Manage ({stream.links?.length || 0})
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-black uppercase ${stream.isLive ? 'text-red-600' : 'text-slate-600'}`}>
                          {stream.isLive ? 'LIVE' : 'UPCOMING'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                         <button className="text-slate-500 hover:text-white"><i className="fa-solid fa-gear"></i></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#0f172a] p-6 rounded-2xl border border-white/5">
              <div className="text-xs font-black uppercase text-slate-500 mb-2">Total Streams</div>
              <div className="text-3xl font-oswald font-black text-white">{streams.length}</div>
            </div>
            <div className="bg-[#0f172a] p-6 rounded-2xl border border-white/5">
              <div className="text-xs font-black uppercase text-slate-500 mb-2">Live Now</div>
              <div className="text-3xl font-oswald font-black text-red-600">{streams.filter(s => s.actionStatus === 'live').length}</div>
            </div>
          </div>
        )}
      </main>

      {selectedStreamForLinks && (
        <LinkManagerModal 
          stream={selectedStreamForLinks} 
          onClose={() => setSelectedStreamForLinks(null)}
          onUpdate={(links) => {
            onUpdateLinks(selectedStreamForLinks.id, links);
            setSelectedStreamForLinks(null);
          }}
        />
      )}
    </div>
  );
};

export default AdminPanel;
