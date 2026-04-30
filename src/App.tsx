import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, loginWithGoogle, logout, testConnection } from './lib/firebase';
import { 
  LayoutDashboard, 
  Calendar, 
  PlusCircle, 
  BarChart2, 
  Layers, 
  Settings, 
  LogOut, 
  Chrome,
  Zap,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Views
import HomeView from './components/views/HomeView';
import PlannerView from './components/views/PlannerView';
import ComposerView from './components/views/ComposerView';
import AnalyticsView from './components/views/AnalyticsView';
import ChannelsView from './components/views/ChannelsView';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    testConnection();
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-4">
          <Zap className="w-12 h-12 text-blue-500 animate-pulse" />
          <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Initializing SocialNexus...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen w-full flex flex-col lg:flex-row bg-zinc-950">
        {/* Left Aspect: Hero */}
        <div className="flex-1 relative overflow-hidden bg-blue-600 flex flex-col justify-end p-12 lg:p-24">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full blur-[120px] -mr-48 -mt-48 opacity-50" />
          <div className="relative z-10">
            <h1 className="text-6xl lg:text-9xl font-bold text-white tracking-tighter leading-none mb-8">
              ORCHESTRATE<br />YOUR<br />REACH.
            </h1>
            <p className="max-w-md text-blue-100 text-lg">
              SocialNexus: The AI-powered command center for digital storytellers. 
              Schedule, analyze, and optimize across all platforms in one fluid motion.
            </p>
          </div>
        </div>
        
        {/* Right Aspect: Auth */}
        <div className="w-full lg:w-[480px] bg-zinc-950 flex flex-col justify-center p-12 border-l border-zinc-900">
          <div className="max-w-sm mx-auto w-full">
            <div className="flex items-center gap-2 mb-12">
              <Zap className="w-6 h-6 text-blue-500" />
              <span className="font-bold text-white text-xl tracking-tight">SocialNexus</span>
            </div>
            
            <h2 className="text-3xl font-medium text-white mb-2">Welcome back</h2>
            <p className="text-zinc-500 mb-8">Access your command center to start orchestrating your content.</p>
            
            <button 
              onClick={async () => {
                if (isLoggingIn) return;
                setIsLoggingIn(true);
                try {
                  await loginWithGoogle();
                } finally {
                  setIsLoggingIn(false);
                }
              }}
              disabled={isLoggingIn}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-zinc-100 text-zinc-950 font-medium py-3 px-6 rounded-xl transition-all duration-200 group disabled:opacity-50"
            >
              <Chrome className={cn("w-5 h-5", isLoggingIn && "animate-spin")} />
              {isLoggingIn ? "Authenticating..." : "Continue with Google"}
            </button>
            
            <p className="mt-8 text-xs text-zinc-600 text-center uppercase tracking-widest">
              Secure Cloud Access • AES-256
            </p>
          </div>
        </div>
      </div>
    );
  }

  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'planner', label: 'Planner', icon: Calendar },
    { id: 'composer', label: 'Composer', icon: PlusCircle },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'channels', label: 'Channels', icon: Layers },
  ];

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <HomeView onNavigate={setActiveView} />;
      case 'planner': return <PlannerView />;
      case 'composer': return <ComposerView />;
      case 'analytics': return <AnalyticsView />;
      case 'channels': return <ChannelsView />;
      default: return <HomeView onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="h-screen w-full flex bg-zinc-950 text-white overflow-hidden">
      {/* Sidebar Navigation */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="h-full border-r border-zinc-900 bg-zinc-950 flex flex-col p-4 relative z-30"
      >
        <div className="flex items-center gap-3 px-2 mb-12 h-10 overflow-hidden">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Zap className="w-6 h-6 text-white" />
          </div>
          {isSidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-bold text-xl tracking-tight whitespace-nowrap"
            >
              SocialNexus
            </motion.span>
          )}
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative",
                activeView === item.id 
                  ? "bg-blue-600/10 text-blue-500 font-medium" 
                  : "text-zinc-500 hover:text-white hover:bg-zinc-900"
              )}
            >
              <item.icon className="w-5 h-5" />
              {isSidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
              {activeView === item.id && (
                <motion.div 
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-6 bg-blue-500 rounded-full"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-4 border-t border-zinc-900 flex flex-col gap-2">
          {isSidebarOpen && (
             <div className="px-2 mb-4">
                <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold mb-2">Connected as</p>
                <div className="flex items-center gap-3">
                  <img src={user.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${user.displayName}`} className="w-8 h-8 rounded-full border border-zinc-800" alt="Avatar" />
                  <div className="overflow-hidden">
                    <p className="text-sm font-medium text-white truncate">{user.displayName}</p>
                    <p className="text-[10px] text-zinc-500 truncate">{user.email}</p>
                  </div>
                </div>
             </div>
          )}
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-3 py-3 rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-500/5 transition-all w-full"
          >
            <LogOut className="w-5 h-5" />
            {isSidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
        
        {/* Toggle Sidebar Button (Desktop) */}
        <button 
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-zinc-900 border border-zinc-800 rounded-full items-center justify-center hover:bg-zinc-800"
        >
          {isSidebarOpen ? <X className="w-3 h-3 text-zinc-500" /> : <Menu className="w-3 h-3 text-zinc-500" />}
        </button>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* View Header */}
        <header className="h-20 px-8 border-bottom border-zinc-900 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/50 backdrop-blur-xl">
           <AnimatePresence mode="wait">
             <motion.h2 
               key={activeView}
               initial={{ y: 10, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: -10, opacity: 0 }}
               className="text-lg font-medium text-white capitalize"
             >
                {activeView}
             </motion.h2>
           </AnimatePresence>

           <div className="flex items-center gap-4">
              <div className="h-10 w-48 bg-zinc-900 rounded-full flex items-center px-4 overflow-hidden border border-zinc-800 opacity-50 cursor-not-allowed">
                 <span className="text-xs text-zinc-600">Search commands...</span>
              </div>
              <button 
                onClick={() => setActiveView('composer')}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-6 py-2.5 rounded-full transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                New Concept
              </button>
           </div>
        </header>

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="p-8 max-w-7xl mx-auto w-full"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
