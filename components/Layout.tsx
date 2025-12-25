
import React, { useState } from 'react';
import { CATEGORIES } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  user?: { email: string; name: string; isAdmin: boolean } | null;
  onLoginClick: () => void;
  onLogout: () => void;
}

const Stream47Logo: React.FC<{ onClick?: () => void; className?: string }> = ({ onClick, className = '' }) => (
  <div 
    className={`inline-flex items-center border-[3px] border-slate-900 dark:border-white p-1 cursor-pointer select-none transition-colors ${className}`}
    onClick={onClick}
  >
    <div className="bg-slate-900 dark:bg-white px-2 py-0.5 md:px-3 md:py-1 mr-2">
      <span className="text-white dark:text-slate-900 font-oswald font-black text-lg md:text-2xl leading-none italic uppercase">STREAM</span>
    </div>
    <span className="text-slate-900 dark:text-white font-oswald font-black text-lg md:text-2xl leading-none pr-1 md:pr-2 uppercase italic">47</span>
  </div>
);

const Layout: React.FC<LayoutProps> = ({ children, activeCategory, onCategoryChange, isDarkMode, onToggleDarkMode, user, onLoginClick, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems = [...CATEGORIES.slice(0, 6), 'Favorites'];

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <header className="bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-200 dark:border-white/10 sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-24">
            {/* Logo */}
            <div className="flex items-center space-x-8">
              <Stream47Logo onClick={() => onCategoryChange('All')} />
              
              {/* Desktop Navigation */}
              <nav className="hidden xl:flex space-x-8">
                {navItems.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => onCategoryChange(cat)}
                    className={`text-sm font-bold uppercase tracking-widest transition-all duration-200 flex items-center ${
                      activeCategory === cat 
                        ? 'text-red-500 border-b-2 border-red-500 pb-1' 
                        : 'text-slate-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white'
                    }`}
                  >
                    {cat === 'Favorites' && <i className="fa-solid fa-heart mr-2 text-[10px]"></i>}
                    {cat}
                  </button>
                ))}
              </nav>
            </div>

            {/* Icons & Search */}
            <div className="flex items-center space-x-4 md:space-x-6">
              <div className="hidden lg:flex items-center bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full px-4 py-1.5 transition-all">
                <i className="fa-solid fa-magnifying-glass text-gray-400 text-sm mr-2"></i>
                <input 
                  type="text" 
                  placeholder="Search sports..." 
                  className="bg-transparent border-none outline-none text-sm w-40 text-slate-900 dark:text-white placeholder-gray-400 focus:w-64 transition-all"
                />
              </div>

              {/* Theme Toggle */}
              <button 
                onClick={onToggleDarkMode}
                className="w-12 h-6 rounded-full bg-slate-200 dark:bg-white/10 relative p-1 transition-all group flex items-center"
                title={isDarkMode ? "Switch to Day Mode" : "Switch to Night Mode"}
              >
                <div className={`w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm transform ${isDarkMode ? 'translate-x-6 bg-red-600' : 'translate-x-0 bg-white'}`}>
                  <i className={`fa-solid ${isDarkMode ? 'fa-moon text-[10px] text-white' : 'fa-sun text-[10px] text-yellow-500'} transition-all`}></i>
                </div>
              </button>

              <button 
                className={`relative transition-colors ${activeCategory === 'Favorites' ? 'text-red-500' : 'text-slate-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-white'}`}
                onClick={() => onCategoryChange('Favorites')}
              >
                <i className="fa-regular fa-heart text-xl"></i>
              </button>
              
              <div className="relative group">
                {user ? (
                  <>
                    <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-red-600 to-orange-500 border-2 border-slate-100 dark:border-white/10 cursor-pointer shadow-lg shadow-red-600/10 flex items-center justify-center font-bold text-white text-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div className="absolute right-0 top-full mt-3 w-56 bg-white dark:bg-[#1e293b] rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all p-5 translate-y-2 group-hover:translate-y-0">
                      <p className="text-[10px] font-black uppercase text-slate-400 mb-1 tracking-widest">Signed in as</p>
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate mb-1">{user.name}</p>
                      <p className="text-[9px] text-slate-500 truncate mb-4">{user.email}</p>
                      
                      <div className="space-y-1 border-t border-slate-100 dark:border-white/5 pt-4">
                         {user.isAdmin && (
                           <button 
                             onClick={() => window.location.hash = '#admin'} 
                             className="w-full text-left px-3 py-2 rounded-lg text-[10px] font-black uppercase text-red-600 hover:bg-red-50 transition-colors"
                           >
                             <i className="fa-solid fa-gauge-high mr-2"></i> Admin Panel
                           </button>
                         )}
                         <button className="w-full text-left px-3 py-2 rounded-lg text-[10px] font-black uppercase text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                           <i className="fa-solid fa-user-gear mr-2"></i> Settings
                         </button>
                         <button 
                           onClick={onLogout}
                           className="w-full text-left px-3 py-2 rounded-lg text-[10px] font-black uppercase text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                         >
                           <i className="fa-solid fa-right-from-bracket mr-2"></i> Sign Out
                         </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <button 
                    onClick={onLoginClick}
                    className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 dark:hover:bg-red-600 dark:hover:text-white transition-all shadow-lg shadow-black/5"
                  >
                    Sign In
                  </button>
                )}
              </div>

              <button 
                className="xl:hidden text-slate-500 dark:text-gray-400"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="xl:hidden bg-white dark:bg-[#1e293b] border-t border-slate-100 dark:border-white/10 px-4 py-4 space-y-2 animate-fadeIn shadow-xl">
            {navItems.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onCategoryChange(cat);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left py-3 text-sm font-bold uppercase rounded px-4 flex items-center ${
                  activeCategory === cat ? 'bg-red-600/10 text-red-500' : 'text-slate-600 dark:text-gray-300 hover:text-red-500 hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                {cat === 'Favorites' && <i className="fa-solid fa-heart mr-2"></i>}
                {cat}
              </button>
            ))}
            {!user ? (
              <button
                 onClick={() => {
                   onLoginClick();
                   setIsMenuOpen(false);
                 }}
                 className="block w-full text-left py-3 text-sm font-black uppercase rounded px-4 bg-slate-900 text-white dark:bg-white dark:text-slate-900 mt-4"
              >
                Sign In / Join
              </button>
            ) : user.isAdmin ? (
               <button
                 onClick={() => {
                   window.location.hash = '#admin';
                   setIsMenuOpen(false);
                 }}
                 className="block w-full text-left py-3 text-sm font-black uppercase rounded px-4 bg-red-600 text-white mt-4"
              >
                Admin Dashboard
              </button>
            ) : (
              <button
                 onClick={onLogout}
                 className="block w-full text-left py-3 text-sm font-black uppercase rounded px-4 bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white mt-4"
              >
                Sign Out
              </button>
            )}
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 dark:bg-[#020617] text-white py-12 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="col-span-2 md:col-span-1">
              <Stream47Logo className="border-white" />
              <p className="mt-4 text-gray-500 text-sm leading-relaxed uppercase tracking-widest font-bold text-[10px]">
                Stream every game, every goal. Stunning 4K experience.
              </p>
            </div>
            <div>
              <h4 className="font-oswald text-lg mb-6 tracking-wide text-white">Quick Links</h4>
              <ul className="space-y-3 text-[11px] font-bold uppercase tracking-widest text-gray-500">
                <li className="hover:text-red-500 cursor-pointer" onClick={() => onCategoryChange('All')}>Live Events</li>
                <li className="hover:text-red-500 cursor-pointer" onClick={() => onCategoryChange('Favorites')}>Watchlist</li>
                <li className="hover:text-red-500 cursor-pointer">Channels</li>
              </ul>
            </div>
            <div className="col-span-2">
              <h4 className="font-oswald text-lg mb-6 tracking-wide text-white">Social Connect</h4>
              <div className="flex space-x-4">
                {['x-twitter', 'instagram', 'youtube', 'twitch'].map(icon => (
                  <button key={icon} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 transition-all border border-white/5 text-white">
                    <i className={`fa-brands fa-${icon}`}></i>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
