import React, { useState } from 'react';
import { PostService } from '../../services/socialService';
import { suggestContent, optimizePost, PostSuggestion } from '../../services/geminiService';
import { 
  Zap, 
  Sparkles, 
  Calendar, 
  Send, 
  Image as ImageIcon, 
  Type,
  Maximize2,
  Check,
  Instagram,
  Linkedin,
  Youtube,
  Music2,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PLATFORMS = [
  { id: 'meta', icon: Instagram, label: 'Meta' },
  { id: 'tiktok', icon: Music2, label: 'TikTok' },
  { id: 'linkedin', icon: Linkedin, label: 'LinkedIn' },
  { id: 'youtube', icon: Youtube, label: 'YouTube' },
];

export default function ComposerView() {
  const [content, setContent] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [scheduledDate, setScheduledDate] = useState<string>('');
  const [suggestion, setSuggestion] = useState<PostSuggestion | null>(null);
  const [loadingSuggestion, setLoadingSuggestion] = useState(false);
  const [mediaUrl, setMediaUrl] = useState('');
  const [status, setStatus] = useState<'idle' | 'saving' | 'success'>('idle');

  const togglePlatform = (id: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleAISuggestion = async () => {
    if (!content.trim()) return;
    setLoadingSuggestion(true);
    try {
      const res = await suggestContent(content);
      setSuggestion(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSuggestion(false);
    }
  };

  const applyAISuggestion = () => {
    if (!suggestion) return;
    setContent(suggestion.content);
    setSelectedPlatforms(suggestion.bestPlatforms.map(p => p.toLowerCase()));
  };

  const handleSave = async (publishNow = false) => {
    if (!content.trim() || selectedPlatforms.length === 0) return;
    
    setStatus('saving');
    try {
      await PostService.createPost({
        content,
        platforms: selectedPlatforms,
        status: publishNow ? 'published' : 'scheduled',
        scheduledAt: scheduledDate ? new Date(scheduledDate) : undefined,
        publishedAt: publishNow ? new Date() : undefined,
        mediaUrls: mediaUrl ? [mediaUrl] : [],
      });
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setContent('');
        setSelectedPlatforms([]);
        setSuggestion(null);
        setMediaUrl('');
      }, 2000);
    } catch (err) {
      console.error(err);
      setStatus('idle');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 pb-24">
      {/* Primary Composer */}
      <div className="xl:col-span-7 space-y-8">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-8">
          {/* Content Area */}
          <div className="space-y-4">
             <div className="flex items-center justify-between">
                <label className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">Content Architecture</label>
                <div className="flex gap-2">
                   <button className="text-zinc-600 hover:text-white transition-all"><Type className="w-4 h-4" /></button>
                   <button className="text-zinc-600 hover:text-white transition-all"><Maximize2 className="w-4 h-4" /></button>
                </div>
             </div>
             <textarea 
               value={content}
               onChange={(e) => setContent(e.target.value)}
               placeholder="Draft your artifact here..."
               className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-6 text-white min-h-[220px] focus:outline-none focus:border-blue-500 transition-all resize-none text-lg leading-relaxed placeholder:text-zinc-800 font-light"
             />
          </div>

          {/* Platform Distribution */}
          <div className="space-y-4">
            <label className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">Distribution Channels</label>
            <div className="flex flex-wrap gap-3">
               {PLATFORMS.map((p) => (
                 <button
                   key={p.id}
                   onClick={() => togglePlatform(p.id)}
                   className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all ${
                     selectedPlatforms.includes(p.id) 
                       ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/10" 
                       : "bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700"
                   }`}
                 >
                   <p.icon className="w-4 h-4" />
                   <span className="text-sm font-medium">{p.label}</span>
                 </button>
               ))}
            </div>
          </div>

          {/* Media & Schedule */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-4">
                <label className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
                   <ImageIcon className="w-3 h-3" /> Visual Asset URL
                </label>
                <input 
                  type="text"
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm"
                  placeholder="https://images.unsplash..."
                />
                <AnimatePresence>
                  {mediaUrl && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 120 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950"
                    >
                      <img 
                        src={mediaUrl} 
                        className="w-full h-full object-cover" 
                        alt="Preview" 
                        onError={(e) => { (e.target as any).src = 'https://placehold.co/600x400/18181b/3b82f6?text=Invalid+Image+URL'; }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
             <div className="space-y-4">
                <label className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
                   <Calendar className="w-3 h-3" /> Release Window
                </label>
                <input 
                  type="datetime-local"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm"
                />
             </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex items-center justify-between">
           <button 
             onClick={() => { setContent(''); setSelectedPlatforms([]); setMediaUrl(''); }}
             className="flex items-center gap-2 text-zinc-600 hover:text-red-400 text-xs font-bold uppercase tracking-widest transition-all"
           >
              <Trash2 className="w-4 h-4" /> Clear Blueprint
           </button>
           
           <div className="flex gap-4">
              <button 
                onClick={() => handleSave(false)}
                disabled={status === 'saving' || !content.trim()}
                className="bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-full border border-zinc-700 transition-all disabled:opacity-50"
              >
                Schedule Sync
              </button>
              <button 
                onClick={() => handleSave(true)}
                disabled={status === 'saving' || !content.trim()}
                className={`bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 rounded-full transition-all flex items-center gap-2 shadow-xl shadow-blue-500/20 disabled:opacity-50 ${status === 'success' ? 'bg-emerald-600' : ''}`}
              >
                {status === 'saving' ? <Zap className="w-4 h-4 animate-spin" /> : status === 'success' ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                {status === 'success' ? 'Deployed' : 'Deploy Now'}
              </button>
           </div>
        </div>
      </div>

      {/* AI Assistant Sidebar */}
      <div className="xl:col-span-5 space-y-6">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 transition-transform group-hover:scale-125" />
           <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                 </div>
                 <h4 className="font-bold text-xl tracking-tight">Nexus AI Co-Pilot</h4>
              </div>
              
              <p className="text-blue-100 text-sm leading-relaxed">
                Provide a rough draft or topic, and I'll architect the perfect post including optimal platforms and engagement triggers.
              </p>

              <button 
                disabled={loadingSuggestion || !content.trim()}
                onClick={handleAISuggestion}
                className="w-full bg-white text-blue-700 font-bold text-xs uppercase tracking-widest py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-50 transition-all disabled:opacity-50"
              >
                {loadingSuggestion ? <Zap className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                Analyze Artifact
              </button>
           </div>
        </div>

        <AnimatePresence mode="wait">
          {suggestion && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-6"
            >
               <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">Optimized Blueprint</span>
                  <button onClick={applyAISuggestion} className="text-xs text-blue-500 font-bold hover:underline">Apply All</button>
               </div>

               <div className="space-y-4">
                  <div>
                    <p className="text-zinc-600 text-[10px] font-bold uppercase mb-2">Recommended Platforms</p>
                    <div className="flex gap-2">
                       {suggestion.bestPlatforms.map(p => (
                         <span key={p} className="text-[10px] bg-zinc-950 px-2 py-1 rounded border border-zinc-800 text-zinc-400 capitalize">{p}</span>
                       ))}
                    </div>
                  </div>

                  <div>
                     <p className="text-zinc-600 text-[10px] font-bold uppercase mb-2">Engagement Catalyst</p>
                     <div className="bg-blue-500/5 border border-blue-500/20 p-3 rounded-xl">
                        <p className="text-xs text-blue-300 italic">"{suggestion.engagementTip}"</p>
                     </div>
                  </div>

                  <div>
                     <p className="text-zinc-600 text-[10px] font-bold uppercase mb-2">Optimized Hashtags</p>
                     <div className="flex flex-wrap gap-1">
                        {suggestion.hashtags.map(h => (
                          <span key={h} className="text-[10px] text-blue-400">{h.startsWith('#') ? h : `#${h}`}</span>
                        ))}
                     </div>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
