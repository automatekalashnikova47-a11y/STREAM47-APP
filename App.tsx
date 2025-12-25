
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import VideoPlayer from './components/VideoPlayer';
import StreamCard from './components/StreamCard';
import ChannelStrip from './components/ChannelStrip';
import AISidebar from './components/AISidebar';
import DiscoveryModal from './components/DiscoveryModal';
import SportsFilter from './components/SportsFilter';
import AdminPanel from './components/AdminPanel';
import AuthModal from './components/AuthModal';
import MatchDetails from './components/MatchDetails';
import LinksPage from './components/LinksPage';
import WatchPage from './components/WatchPage';
import ArticleCard from './components/ArticleCard';
import { MOCK_STREAMS, MOCK_ARTICLES } from './constants';
import { LiveStream, StreamLink, Article } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'portal' | 'admin' | 'match' | 'links' | 'watch'>('portal');
  const [activeCategory, setActiveCategory] = useState('All');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [isDiscoveryOpen, setIsDiscoveryOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Dynamic Content State
  const [allStreams, setAllStreams] = useState<LiveStream[]>(MOCK_STREAMS);
  const [allArticles, setAllArticles] = useState<Article[]>(MOCK_ARTICLES);
  const [selectedStream, setSelectedStream] = useState<LiveStream | null>(null);
  const [selectedLink, setSelectedLink] = useState<StreamLink | null>(null);
  
  // Auth state
  const [currentUser, setCurrentUser] = useState<{ email: string; name: string; isAdmin: boolean } | null>(null);

  // Simple Hash Routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#admin') {
        setView('admin');
      } else if (hash.startsWith('#match/')) {
        const id = hash.split('/')[1];
        const stream = allStreams.find(s => s.id === id);
        if (stream) {
          setSelectedStream(stream);
          setView('match');
        } else {
          window.location.hash = '';
        }
      } else if (hash.startsWith('#links/')) {
        const id = hash.split('/')[1];
        const stream = allStreams.find(s => s.id === id);
        if (stream) {
          setSelectedStream(stream);
          setView('links');
        } else {
          window.location.hash = '';
        }
      } else if (hash.startsWith('#watch/')) {
        const [_, streamId, linkId] = hash.split('/');
        const stream = allStreams.find(s => s.id === streamId);
        if (stream) {
          setSelectedStream(stream);
          const link = stream.links?.find(l => l.id === linkId);
          if (link) {
            setSelectedLink(link);
            setView('watch');
          } else if (stream.actionStatus === 'highlights') {
             const hLink = stream.links?.find(l => l.id === linkId);
             if (hLink) {
               setSelectedLink(hLink);
               setView('watch');
             }
          }
        }
      } else {
        setView('portal');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [allStreams]);

  // Sync admin updates locally for the session
  const updateStreamStatus = (id: string, status: 'live' | 'highlights' | 'off') => {
    setAllStreams(prev => prev.map(s => s.id === id ? { ...s, actionStatus: status, isLive: status === 'live' } : s));
  };

  const updateStreamLinks = (id: string, links: StreamLink[]) => {
    setAllStreams(prev => prev.map(s => s.id === id ? { ...s, links } : s));
  };

  // Initialize from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('athletica_theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    } else {
      setIsDarkMode(true);
    }

    const savedUser = localStorage.getItem('stream47_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      
      const savedFavs = localStorage.getItem(`athletica_favorites_${user.email}`);
      if (savedFavs) {
        try {
          setFavorites(new Set(JSON.parse(savedFavs)));
        } catch (e) { console.error(e); }
      }
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('athletica_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('athletica_theme', 'light');
    }
  }, [isDarkMode]);

  const handleLogin = (user: { email: string; name: string; isAdmin: boolean }) => {
    setCurrentUser(user);
    localStorage.setItem('stream47_user', JSON.stringify(user));
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('stream47_user');
    setFavorites(new Set());
    window.location.hash = '';
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const liveStreams = allStreams.filter(s => s.isLive && (activeCategory === 'All' || s.category === activeCategory));
  const upcomingStreams = allStreams.filter(s => !s.isLive && (activeCategory === 'All' || s.category === activeCategory));
  const filteredArticles = allArticles.filter(a => activeCategory === 'All' || a.category === activeCategory || activeCategory === 'News' || activeCategory === 'Analysis');

  if (view === 'admin') {
    if (!currentUser || !currentUser.isAdmin) {
      return <AuthModal isOpen={true} onLogin={handleLogin} onClose={() => window.location.hash = ''} adminAccessAttempt={true} />;
    }
    return (
      <AdminPanel 
        onClose={() => window.location.hash = ''} 
        onLogout={handleLogout} 
        user={currentUser} 
        streams={allStreams} 
        onUpdateStatus={updateStreamStatus}
        onUpdateLinks={updateStreamLinks}
      />
    );
  }

  const renderContent = () => {
    switch(view) {
      case 'match':
        return <MatchDetails stream={selectedStream!} />;
      case 'links':
        return <LinksPage stream={selectedStream!} />;
      case 'watch':
        return <WatchPage stream={selectedStream!} link={selectedLink!} />;
      default:
        return (
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8 xl:col-span-9 space-y-16">
                {/* Hero Featured Video */}
                {(activeCategory === 'All' || activeCategory === 'Football') && (
                  <section className="animate-fadeIn">
                    <VideoPlayer stream={allStreams[0]} favorites={favorites} onToggleFavorite={handleToggleFavorite} />
                  </section>
                )}
                
                <ChannelStrip />
                
                <section>
                   <div className="flex items-center justify-between mb-8 border-b border-slate-200 dark:border-white/5 pb-4">
                     <h3 className="text-xs font-black uppercase tracking-[0.2em] text-red-600">Premium Arena Selection</h3>
                   </div>
                   <SportsFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
                </section>

                {/* Live Now Section */}
                <section className="animate-fadeIn">
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="w-1.5 h-8 bg-red-600 rounded-full"></div>
                    <h2 className="text-3xl font-oswald font-black italic tracking-tight uppercase text-slate-900 dark:text-white leading-none">
                      Live <span className="text-red-600">Broadcasts</span>
                    </h2>
                    <span className="flex-grow border-b border-slate-200 dark:border-white/5 h-px ml-4"></span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {liveStreams.length > 0 ? (
                      liveStreams.map(s => <StreamCard key={s.id} stream={s} favorites={favorites} onToggleFavorite={handleToggleFavorite} />)
                    ) : (
                      <div className="col-span-full py-12 text-center text-gray-400 bg-slate-50 dark:bg-white/5 rounded-2xl border border-dashed border-slate-200 dark:border-white/10 uppercase font-black text-[10px] tracking-widest">
                        No live matches in this category
                      </div>
                    )}
                  </div>
                </section>

                {/* Upcoming Matches Section */}
                <section className="animate-fadeIn">
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="w-1.5 h-8 bg-slate-400 rounded-full"></div>
                    <h2 className="text-3xl font-oswald font-black italic tracking-tight uppercase text-slate-900 dark:text-white leading-none">
                      Upcoming <span className="text-slate-400">Stadiums</span>
                    </h2>
                    <span className="flex-grow border-b border-slate-200 dark:border-white/5 h-px ml-4"></span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {upcomingStreams.length > 0 ? (
                      upcomingStreams.map(s => <StreamCard key={s.id} stream={s} favorites={favorites} onToggleFavorite={handleToggleFavorite} />)
                    ) : (
                      <div className="col-span-full py-12 text-center text-gray-400 bg-slate-50 dark:bg-white/5 rounded-2xl border border-dashed border-slate-200 dark:border-white/10 uppercase font-black text-[10px] tracking-widest">
                        No scheduled matches found
                      </div>
                    )}
                  </div>
                </section>

                {/* Sports News Section */}
                <section className="animate-fadeIn pb-12">
                  <div className="flex items-center justify-between mb-8 border-b border-slate-200 dark:border-white/5 pb-4">
                    <h2 className="text-3xl font-oswald font-black italic tracking-tight uppercase text-slate-900 dark:text-white leading-none">
                      Headline <span className="text-red-600">News</span>
                    </h2>
                    <button className="text-[10px] font-black uppercase text-gray-500 hover:text-red-600 tracking-widest transition-colors">
                      View All Reports <i className="fa-solid fa-chevron-right ml-1"></i>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredArticles.map(article => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                  </div>
                </section>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-4 xl:col-span-3 space-y-10">
                <AISidebar />
                
                {/* Popular Posts Widget */}
                <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-white/5 p-6 shadow-xl shadow-slate-200/50 dark:shadow-none">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600 mb-6 flex items-center">
                    <i className="fa-solid fa-fire mr-2"></i> Trending Analysis
                  </h3>
                  <div className="space-y-6">
                    {allArticles.slice(0, 2).map((a, i) => (
                      <div key={a.id} className="group cursor-pointer">
                        <div className="flex items-center space-x-3 text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">
                          <span className="text-red-600">#0{i+1}</span>
                          <span>•</span>
                          <span>{a.category}</span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-800 dark:text-white line-clamp-2 leading-snug group-hover:text-red-600 transition-colors">
                          {a.title}
                        </h4>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Newsletter Widget */}
                <div className="bg-slate-900 rounded-3xl p-8 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 text-white/5 group-hover:text-red-600/10 transition-colors">
                    <i className="fa-solid fa-paper-plane text-6xl transform -rotate-12"></i>
                  </div>
                  <h4 className="text-white font-oswald font-black italic uppercase tracking-tight text-xl mb-2 relative z-10">Arena Pass</h4>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-6 relative z-10">Get live alerts & exclusive reports</p>
                  <div className="space-y-3 relative z-10">
                    <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:border-red-600 outline-none transition-all" />
                    <button className="w-full bg-red-600 hover:bg-white hover:text-red-600 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all">Join The Tribe</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <Layout 
      activeCategory={activeCategory} 
      onCategoryChange={setActiveCategory} 
      isDarkMode={isDarkMode} 
      onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
      user={currentUser} 
      onLoginClick={() => setIsAuthOpen(true)} 
      onLogout={handleLogout}
    >
      {renderContent()}
      <DiscoveryModal isOpen={isDiscoveryOpen} onClose={() => setIsDiscoveryOpen(false)} onFavorite={handleToggleFavorite} favorites={favorites} />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onLogin={handleLogin} />
    </Layout>
  );
};

export default App;
