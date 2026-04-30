import React, { useState, useEffect } from 'react';
import { ChannelService } from '../../services/socialService';
import { 
  Plus, 
  CheckCircle2, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Music2,
  ExternalLink,
  ShieldCheck,
  RefreshCcw,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';

const PLATFORMS = [
  { id: 'meta', label: 'Meta (Instagram/FB)', icon: Instagram, color: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, color: 'bg-[#0077b5]' },
  { id: 'tiktok', label: 'TikTok', icon: Music2, color: 'bg-zinc-800' },
  { id: 'youtube', label: 'YouTube', icon: Youtube, color: 'bg-[#ff0000]' },
];

export default function ChannelsView() {
  const [channels, setChannels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState<string | null>(null);

  useEffect(() => {
    fetchChannels();
  }, []);

  const fetchChannels = async () => {
    const res = await ChannelService.getChannels();
    setChannels(res);
    setLoading(false);
  };

  const connectPlatform = async (platformId: string) => {
    setConnecting(platformId);
    // Simulate OAuth Delay
    setTimeout(async () => {
      await ChannelService.connectChannel(platformId, `${platformId}_official_handle`);
      await fetchChannels();
      setConnecting(null);
    }, 1500);
  };

  return (
    <div className="space-y-12">
      <div className="max-w-3xl">
        <h3 className="text-3xl font-bold mb-4 tracking-tight">Connected Realms</h3>
        <p className="text-zinc-500 text-lg">
          Sync your social identities to allow SocialNexus to orchestrate your distribution pipeline.
          All connections use official APIs and encrypted session handshakes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PLATFORMS.map((platform) => {
          const connected = channels.find(c => c.platform === platform.id);
          
          return (
            <motion.div
              layout
              key={platform.id}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex items-center justify-between group hover:border-zinc-700 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white ${platform.color} shadow-lg shadow-black/20`}>
                   <platform.icon className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg">{platform.label}</h4>
                  {connected ? (
                    <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold uppercase tracking-widest mt-1">
                      <ShieldCheck className="w-3 h-3" />
                      Active: {connected.accountName}
                    </div>
                  ) : (
                    <p className="text-zinc-600 text-xs uppercase tracking-widest font-bold mt-1">Status: Offline</p>
                  )}
                </div>
              </div>

              {connected ? (
                <div className="flex items-center gap-2">
                   <button className="p-2 text-zinc-600 hover:text-white transition-colors">
                     <RefreshCcw className="w-5 h-5" />
                   </button>
                   <button className="p-2 text-zinc-600 hover:text-white transition-colors">
                     <ExternalLink className="w-5 h-5" />
                   </button>
                </div>
              ) : (
                <button
                  disabled={!!connecting}
                  onClick={() => connectPlatform(platform.id)}
                  className="bg-white hover:bg-zinc-200 text-zinc-950 text-xs font-bold px-5 py-2.5 rounded-full uppercase tracking-widest disabled:opacity-50 transition-all flex items-center gap-2"
                >
                  {connecting === platform.id ? (
                    <Zap className="w-4 h-4 animate-spin" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  Connect
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Security Info */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
         <div className="w-24 h-24 bg-blue-600/10 rounded-full flex items-center justify-center border border-blue-500/20">
            <ShieldCheck className="w-10 h-10 text-blue-500" />
         </div>
         <div className="flex-1">
            <h4 className="text-white font-medium text-xl mb-2">Enterprise-Grade Security</h4>
            <p className="text-zinc-500 text-sm">
              SocialNexus uses read/write scopes strictly necessary for scheduling and analytics. 
              We never store your passwords, and all session tokens are rotated every 24 hours 
              to ensure your digital assets remain secure within the perimeter.
            </p>
         </div>
      </div>
    </div>
  );
}
