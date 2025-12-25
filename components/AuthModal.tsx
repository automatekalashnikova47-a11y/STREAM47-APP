
import React, { useState } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: { email: string; name: string; isAdmin: boolean }) => void;
  adminAccessAttempt?: boolean;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin, adminAccessAttempt }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    setIsAuthenticating(true);
    setError('');

    // Simulated Auth Logic - Same for everyone
    setTimeout(() => {
      const isAdminEmail = email.toLowerCase() === 'admin@stream47.com';
      
      // If they are trying to access admin area but the email isn't the admin one
      if (adminAccessAttempt && !isAdminEmail) {
        setError('Unauthorized account. This section is restricted to the site administrator.');
        setIsAuthenticating(false);
      } else {
        onLogin({
          email: email.toLowerCase(),
          name: isAdminEmail ? 'Site Administrator' : (name || email.split('@')[0]),
          isAdmin: isAdminEmail
        });
        setIsAuthenticating(false);
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-white dark:bg-[#0f172a] rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200 dark:border-white/5 relative z-10">
        <div className="p-8 md:p-10">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-slate-400 hover:text-red-500 transition-colors"
          >
            <i className="fa-solid fa-circle-xmark text-2xl"></i>
          </button>

          <div className="flex justify-center mb-8">
             <div className="inline-flex items-center border-[3px] border-slate-900 dark:border-white p-1">
                <div className="bg-slate-900 dark:bg-white px-3 py-1 mr-2">
                  <span className="text-white dark:text-slate-900 font-oswald font-black text-xl italic uppercase tracking-tighter">STREAM</span>
                </div>
                <span className="text-slate-900 dark:text-white font-oswald font-black text-xl italic uppercase tracking-tighter pr-2">47</span>
              </div>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-2">
              Sign In to Stream 47
            </h2>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
              Access your personalized sports dashboard
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            <div>
              <label className="block text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2 ml-1">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your Google email"
                className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all"
                required
              />
            </div>

            {error && (
              <div className="p-4 bg-red-600/10 border border-red-600/20 rounded-2xl flex items-start space-x-3 animate-fadeIn">
                <i className="fa-solid fa-circle-exclamation text-red-500 mt-0.5"></i>
                <p className="text-[10px] font-bold text-red-500 leading-relaxed uppercase">{error}</p>
              </div>
            )}

            <button 
              type="submit"
              disabled={isAuthenticating}
              className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4.5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center space-x-3 hover:bg-red-600 dark:hover:bg-red-600 dark:hover:text-white transition-all shadow-xl shadow-black/10 disabled:opacity-70 group mt-4 h-[60px]"
            >
              {isAuthenticating ? (
                <>
                  <i className="fa-solid fa-circle-notch animate-spin text-lg"></i>
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <i className="fa-brands fa-google text-lg"></i>
                  <span>Continue with Google</span>
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-[9px] text-center text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
            By continuing, you agree to our <br/>
            <span className="text-slate-600 dark:text-slate-300 hover:text-red-500 cursor-pointer">Terms of Service</span> and <span className="text-slate-600 dark:text-slate-300 hover:text-red-500 cursor-pointer">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
