
import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Search, 
  PenSquare, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Fingerprint,
  LogOut,
  AlertCircle,
  Copy,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Constants ---
const GOOGLE_CLIENT_ID = "529402913462-c2hjrm34qeffn7ok4ifougpnqtrelloc.apps.googleusercontent.com";

// --- Types ---
interface GoogleUser {
  name: string;
  email: string;
  picture?: string;
}

// --- Utils ---
function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

// --- Shared Components ---

const Navbar = ({ onSignIn, user, onSignOut }: { onSignIn: () => void; user: GoogleUser | null; onSignOut: () => void }) => {
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0a0a0c]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-600/20">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">Inbox Guardian</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {user ? (
              <div className="flex items-center gap-4 pl-4 border-l border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-white/10 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-xs font-black">
                      {user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-white">{user.name.split(' ')[0]}</span>
                </div>
                <button 
                  onClick={() => setShowLogoutPopup(true)}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button 
                onClick={onSignIn}
                className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-extrabold hover:bg-slate-200 transition-all active:scale-95 shadow-xl shadow-white/5"
              >
                Connect Gmail
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Logout Confirmation Popup */}
      <AnimatePresence>
        {showLogoutPopup && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setShowLogoutPopup(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="max-w-sm w-full glass-card rounded-[40px] p-8 border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-6">
                <LogOut className="w-8 h-8 text-red-400" />
              </div>
              
              <h3 className="text-2xl font-black text-white text-center mb-3">
                Sign Out?
              </h3>
              <p className="text-slate-400 text-center mb-8">
                Are you sure you want to sign out of Inbox Guardian?
              </p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowLogoutPopup(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-medium transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setShowLogoutPopup(false);
                    onSignOut();
                  }}
                  className="flex-1 py-3 bg-red-500 hover:bg-red-600 rounded-2xl text-white font-medium transition-all"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const OriginHelpModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [copied, setCopied] = useState(false);
  const origin = window.location.origin;

  const copyOrigin = () => {
    navigator.clipboard.writeText(origin);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="max-w-xl w-full bg-[#111114] border border-white/10 rounded-[40px] p-10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-amber-500 to-red-500" />
            
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white tracking-tight">Fix Origin Error</h3>
                <p className="text-slate-400 text-sm">You must whitelist this preview URL in Google Cloud Console.</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-black/40 border border-white/5">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-4">Copy this Origin URL</label>
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                  <code className="text-amber-400 text-sm font-mono truncate flex-1">{origin}</code>
                  <button 
                    onClick={copyOrigin} 
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${copied ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white hover:bg-white/20'}`}
                  >
                    {copied ? <><CheckCircle2 className="w-4 h-4" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy URL</>}
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-slate-400 text-sm leading-relaxed">1. Open <strong>Google Cloud Console</strong> → Credentials.</p>
                <p className="text-slate-400 text-sm leading-relaxed">2. Edit your <strong>OAuth 2.0 Client ID</strong>.</p>
                <p className="text-slate-400 text-sm leading-relaxed">3. Add the copied URL to <strong>Authorized JavaScript origins</strong>.</p>
              </div>
            </div>

            <button 
              onClick={onClose} 
              className="mt-10 w-full py-5 bg-white text-black font-black rounded-3xl hover:bg-slate-200 transition-all text-lg shadow-xl"
            >
              I've updated the console
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Landing Page ---

const LandingPage = ({ onSignIn }: { onSignIn: () => void }) => {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="pt-20">
      <OriginHelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />
      
      <section className="relative px-6 pt-24 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[15%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[128px] animate-blob" />
          <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[128px] animate-blob animation-delay-2000" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-xs font-bold uppercase tracking-[0.2em] mb-10 backdrop-blur-sm">
              <Zap className="w-3 h-3 fill-current" /> Security For The Modern Inbox
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[1.05]">
              Verify your Gmail <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-white to-purple-400">with zero doubt.</span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-14 leading-relaxed font-medium">
              Detect phishing signals, expose tracking pixels, and draft secure replies using explainable AI—without ever losing control.
            </p>

            <div className="flex flex-col items-center gap-6 mb-20">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full">
                <button 
                  onClick={onSignIn}
                  className="group w-full sm:w-auto px-12 py-5 bg-white text-black rounded-[24px] font-black text-xl hover:bg-indigo-50 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-white/5 active:scale-95"
                >
                  <img src="https://www.google.com/favicon.ico" className="w-6 h-6" alt="" />
                  Continue with Google
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              
              <button 
                onClick={() => setShowHelp(true)}
                className="group flex items-center gap-2 px-6 py-3 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-black uppercase tracking-widest hover:bg-red-500/20 transition-all"
              >
                <AlertCircle className="w-4 h-4" />
                Seeing an "Origin Error"? Click here
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// --- Dashboard ---

const Dashboard = ({ user }: { user: GoogleUser }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState<any>(null);
  const [showResults, setShowResults] = useState(false);

  const handleScanInbox = async () => {
    setIsScanning(true);
    setShowResults(false);
    
    try {
      // Simulate email scanning (in real app, this would call your backend)
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock scan results
      const mockResults = {
        totalEmails: 1247,
        suspiciousEmails: 3,
        phishingAttempts: 1,
        spamFiltered: 45,
        scanTime: '2.3 seconds',
        threats: [
          {
            type: 'Phishing',
            sender: 'security@paypal-notice.com',
            subject: 'Urgent: Account Security Alert',
            severity: 'High',
            time: '2 hours ago'
          },
          {
            type: 'Suspicious Link',
            sender: 'newsletter@unknown-source.net',
            subject: 'You\'ve Won $1,000,000!',
            severity: 'Medium',
            time: '5 hours ago'
          },
          {
            type: 'Spam',
            sender: 'promo@suspicious-store.com',
            subject: 'Limited Time Offer - 90% OFF',
            severity: 'Low',
            time: '1 day ago'
          }
        ]
      };
      
      setScanResults(mockResults);
      setShowResults(true);
    } catch (error) {
      console.error('Scan failed:', error);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="pt-32 pb-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-10 rounded-[48px] glass-card border border-white/10 relative overflow-hidden bg-white/[0.01]">
          <div className="flex flex-col md:flex-row items-center gap-10 mb-16 text-center md:text-left relative z-10">
            <div className="w-32 h-32 rounded-[32px] border-4 border-indigo-500/30 shadow-2xl shadow-indigo-500/20 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-white text-3xl font-black">
                {user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
              </span>
            </div>
            <div>
              <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Workspace Active.</h1>
              <p className="text-slate-400 font-medium mb-5">{user.email}</p>
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-black uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4" /> Security Environment Verified
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 relative z-10">
            <div className="p-10 rounded-[40px] bg-white/5 border border-white/5 hover:border-indigo-500/30 hover:bg-white/[0.08] transition-all flex flex-col items-center text-center group">
              <Mail className="w-12 h-12 text-indigo-400 mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-black text-white mb-2">Scan Inbox</h3>
              <button 
                onClick={handleScanInbox}
                disabled={isScanning}
                className={`w-full py-4 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  isScanning 
                    ? 'bg-indigo-600/20 text-indigo-300 cursor-not-allowed' 
                    : 'bg-white/5 hover:bg-indigo-600 hover:border-indigo-500 text-white'
                }`}
              >
                {isScanning ? 'Scanning...' : 'Start Scan'}
              </button>
            </div>
            <div className="p-10 rounded-[40px] bg-white/5 border border-white/5 hover:border-purple-500/30 hover:bg-white/[0.08] transition-all flex flex-col items-center text-center group">
              <Fingerprint className="w-12 h-12 text-purple-400 mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-black text-white mb-2">Identities</h3>
              <button className="w-full py-4 bg-white/5 hover:bg-purple-600 border border-white/10 hover:border-purple-500 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white transition-all">Open Matrix</button>
            </div>
            <div className="p-10 rounded-[40px] bg-white/5 border border-white/5 hover:border-emerald-500/30 hover:bg-white/[0.08] transition-all flex flex-col items-center text-center group">
              <Lock className="w-12 h-12 text-emerald-400 mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-black text-white mb-2">Vault</h3>
              <button className="w-full py-4 bg-white/5 hover:bg-emerald-600 border border-white/10 hover:border-emerald-500 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white transition-all">Enter Vault</button>
            </div>
          </div>
        </motion.div>

        {/* Scan Results */}
        <AnimatePresence>
          {showResults && scanResults && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: 20 }}
              className="mt-8 p-10 rounded-[48px] glass-card border border-white/10"
            >
              <h2 className="text-2xl font-black text-white mb-6">Scan Results</h2>
              
              <div className="grid md:grid-cols-4 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-3xl font-black text-white mb-1">{scanResults.totalEmails}</div>
                  <div className="text-sm text-slate-400">Total Emails</div>
                </div>
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20">
                  <div className="text-3xl font-black text-red-400 mb-1">{scanResults.suspiciousEmails}</div>
                  <div className="text-sm text-slate-400">Suspicious</div>
                </div>
                <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20">
                  <div className="text-3xl font-black text-orange-400 mb-1">{scanResults.phishingAttempts}</div>
                  <div className="text-sm text-slate-400">Phishing</div>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-3xl font-black text-emerald-400 mb-1">{scanResults.spamFiltered}</div>
                  <div className="text-sm text-slate-400">Spam Filtered</div>
                </div>
              </div>

              <h3 className="text-lg font-black text-white mb-4">Threats Detected</h3>
              <div className="space-y-3">
                {scanResults.threats.map((threat: any, index: number) => (
                  <div key={index} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition-all">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase ${
                            threat.severity === 'High' ? 'bg-red-500/20 text-red-400' :
                            threat.severity === 'Medium' ? 'bg-orange-500/20 text-orange-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {threat.type}
                          </span>
                          <span className="text-xs text-slate-500">{threat.time}</span>
                        </div>
                        <div className="text-sm font-medium text-white mb-1">{threat.subject}</div>
                        <div className="text-xs text-slate-400">From: {threat.sender}</div>
                      </div>
                      <AlertCircle className={`w-5 h-5 ${
                        threat.severity === 'High' ? 'text-red-400' :
                        threat.severity === 'Medium' ? 'text-orange-400' :
                        'text-yellow-400'
                      }`} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- App Root ---

export default function App() {
  const [user, setUser] = useState<GoogleUser | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    // Log the current origin for debugging
    console.log('Current origin:', window.location.origin);
    console.log('Current hostname:', window.location.hostname);
    console.log('Current port:', window.location.port);
    
    const saved = localStorage.getItem('guardian_user');
    if (saved) {
      const parsedUser = JSON.parse(saved);
      console.log('Loaded user from localStorage:', parsedUser);
      setUser(parsedUser);
    }

    const initGSI = () => {
      if (initializedRef.current) return;
      const google = (window as any).google;
      if (google?.accounts?.id) {
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response: any) => {
            const decoded = parseJwt(response.credential);
            if (decoded) {
              const u = { 
                name: decoded.name, 
                email: decoded.email, 
                picture: decoded.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(decoded.name)}&background=6366f1&color=fff&size=128`
              };
              console.log('User data being set:', u);
              setUser(u);
              localStorage.setItem('guardian_user', JSON.stringify(u));
              // Close the modal after successful sign-in
              setShowSignInModal(false);
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
          use_fedcm_for_prompt: false,
        });
        initializedRef.current = true;
      }
    };

    const checker = setInterval(() => {
      if ((window as any).google?.accounts?.id) {
        initGSI();
        clearInterval(checker);
      }
    }, 500);
    return () => clearInterval(checker);
  }, []);

  const [showSignInModal, setShowSignInModal] = useState(false);

  const handleSignIn = () => {
    const google = (window as any).google;
    if (!google?.accounts?.id) {
      console.error('Google accounts not available');
      return;
    }
    
    // Try prompt first, but also show modal as fallback
    try {
      google.accounts.id.prompt((notification: any) => {
        console.log('Prompt notification:', notification);
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          console.log("Prompt not shown, showing modal instead");
          openSignInModal();
        }
      });
    } catch (error) {
      console.error('Error during prompt:', error);
      openSignInModal();
    }
  };

  const openSignInModal = () => {
    setShowSignInModal(true);
    
    // Update the Google callback to handle modal closing
    setTimeout(() => {
      const google = (window as any).google;
      if (google?.accounts?.id) {
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response: any) => {
            const decoded = parseJwt(response.credential);
            if (decoded) {
              const u = { 
                name: decoded.name, 
                email: decoded.email, 
                picture: decoded.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(decoded.name)}&background=6366f1&color=fff&size=128`
              };
              console.log('User data being set:', u);
              setUser(u);
              localStorage.setItem('guardian_user', JSON.stringify(u));
              // Close the modal after successful sign-in
              setShowSignInModal(false);
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
          use_fedcm_for_prompt: false,
        });
      }
    }, 100);
  };

  const handleSignOut = () => {
    setUser(null);
    localStorage.removeItem('guardian_user');
    (window as any).google?.accounts?.id?.disableAutoSelect();
  };

  return (
    <div className="min-h-screen">
      <Navbar user={user} onSignIn={handleSignIn} onSignOut={handleSignOut} />
      <main>
        {user ? <Dashboard user={user} /> : <LandingPage onSignIn={handleSignIn} />}
      </main>

      {/* Beautiful Sign-In Modal */}
      <AnimatePresence>
        {showSignInModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setShowSignInModal(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="max-w-md w-full glass-card rounded-[40px] p-10 border border-white/10 relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Gradient top border */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500" />
              
              {/* Icon */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-indigo-500/20">
                <ShieldCheck className="w-10 h-10 text-white" />
              </div>
              
              {/* Title */}
              <h2 className="text-3xl font-black text-white text-center mb-3 tracking-tight">
                Welcome Back
              </h2>
              <p className="text-slate-400 text-center mb-8 font-medium">
                Sign in to access your Inbox Guardian dashboard
              </p>
              
              {/* Google Sign-In Button Container */}
              <div className="flex justify-center mb-6">
                <div 
                  ref={(el) => {
                    if (el && !el.hasChildNodes()) {
                      const google = (window as any).google;
                      if (google?.accounts?.id) {
                        google.accounts.id.renderButton(el, {
                          theme: 'filled_blue',
                          size: 'large',
                          text: 'signin_with',
                          width: 280,
                          shape: 'rectangular'
                        });
                      }
                    }
                  }}
                  className="google-signin-container"
                />
              </div>
              
              {/* Cancel Button */}
              <button 
                onClick={() => setShowSignInModal(false)}
                className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white font-medium transition-all hover:border-white/20"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
