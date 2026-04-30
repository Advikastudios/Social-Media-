import React, { useEffect, useState } from 'react';
import { Post, PostService } from '../../services/socialService';
import { 
  Users, 
  Eye, 
  MousePointer2, 
  TrendingUp,
  ArrowUpRight,
  MoreHorizontal
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomeView({ onNavigate }: { onNavigate: (view: string) => void }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    PostService.getPosts().then(res => {
      setPosts(res);
      setLoading(false);
    });
  }, []);

  const stats = [
    { label: 'Deployed Artifacts', value: posts.filter(p => p.status === 'published').length.toString(), trend: '+0%', icon: Users, color: 'text-blue-500' },
    { label: 'Scheduled', value: posts.filter(p => p.status === 'scheduled').length.toString(), trend: 'Active', icon: Eye, color: 'text-purple-500' },
    { label: 'Draft Designs', value: posts.filter(p => p.status === 'draft').length.toString(), trend: 'Pending', icon: MousePointer2, color: 'text-emerald-500' },
    { label: 'System Health', value: '100%', trend: 'Nominal', icon: TrendingUp, color: 'text-orange-500' },
  ];

  return (
    <div className="space-y-12">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label}
            className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl group hover:border-zinc-700 transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl bg-zinc-950 border border-zinc-800 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-zinc-500 text-xs font-medium bg-zinc-950 px-2 py-1 rounded-full border border-zinc-800">
                {stat.trend}
              </span>
            </div>
            <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold mb-1">{stat.label}</p>
            <h3 className="text-3xl font-bold text-white tracking-tight">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-medium text-white">Recent Artifacts</h3>
            <button onClick={() => onNavigate('planner')} className="text-xs text-blue-500 hover:underline uppercase tracking-widest font-bold">View Pipeline</button>
          </div>
          
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
            {loading ? (
              <div className="p-12 text-center text-zinc-600 animate-pulse">Scanning database...</div>
            ) : posts.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-zinc-950 rounded-full flex items-center justify-center border border-zinc-800">
                  <ArrowUpRight className="w-6 h-6 text-zinc-700" />
                </div>
                <p className="text-zinc-500">No content deployed yet. Ready to start?</p>
                <button onClick={() => onNavigate('composer')} className="text-blue-500 font-medium">Create your first post</button>
              </div>
            ) : (
              <div className="divide-y divide-zinc-800">
                {posts.slice(0, 5).map((post) => (
                  <div key={post.id} className="p-6 hover:bg-zinc-950 transition-colors flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-zinc-800 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center border border-zinc-700">
                         {post.mediaUrls?.[0] ? (
                           <img src={post.mediaUrls[0]} className="w-full h-full object-cover" alt="Media" />
                         ) : (
                           <span className="text-[10px] text-zinc-600 font-bold uppercase">Text</span>
                         )}
                      </div>
                      <div className="max-w-md">
                        <p className="text-white font-medium truncate">{post.content}</p>
                        <div className="flex items-center gap-2 mt-1">
                          {post.platforms.map(p => (
                            <span key={p} className="text-[10px] uppercase tracking-tighter px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">{p}</span>
                          ))}
                          <span className="text-zinc-600 text-[10px]">•</span>
                          <span className="text-zinc-600 text-[10px] uppercase tracking-widest">{post.status}</span>
                        </div>
                      </div>
                    </div>
                    <button className="p-2 opacity-0 group-hover:opacity-100 transition-opacity text-zinc-500 hover:text-white">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Small Analytics Widget */}
        <div className="space-y-6">
          <h3 className="text-xl font-medium text-white">Platform Health</h3>
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-6">
             <div className="space-y-4">
               {['Meta', 'TikTok', 'LinkedIn'].map((platform, i) => (
                 <div key={platform} className="space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-zinc-400">{platform}</span>
                      <span className="text-white">{85 - i * 15}% Affinity</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: `${85 - i * 15}%` }}
                         className="h-full bg-blue-600"
                        />
                    </div>
                 </div>
               ))}
             </div>
             
             <div className="pt-6 border-t border-zinc-800">
                <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold mb-4">Optimization Tip</p>
                <div className="p-4 bg-blue-600/5 border border-blue-500/20 rounded-2xl">
                   <p className="text-sm text-blue-200">
                     "Your TikTok engagement spikes at 8 PM UTC. Consider rescheduling your next 'Review' post to match this window."
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
