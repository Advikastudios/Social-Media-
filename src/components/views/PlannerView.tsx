import React, { useState, useEffect } from 'react';
import { Post, PostService } from '../../services/socialService';
import { format, isSameDay, startOfWeek, addDays, getWeek } from 'date-fns';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Calendar as CalendarIcon,
  MoreVertical,
  Plus
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function PlannerView() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    PostService.getPosts().then(res => {
      setPosts(res);
      setLoading(false);
    });
  }, []);

  const weekStart = startOfWeek(selectedDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <h3 className="text-3xl font-bold tracking-tight mb-2">Content Pipeline</h3>
           <p className="text-zinc-500">Orchestration schedule for week {getWeek(selectedDate)} of {format(selectedDate, 'yyyy')}</p>
        </div>

        <div className="flex items-center gap-4">
           <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-2xl p-1">
              <button 
                onClick={() => setSelectedDate(addDays(selectedDate, -7))}
                className="p-2 hover:bg-zinc-800 rounded-xl text-zinc-500 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="px-4 text-sm font-medium text-white">{format(weekStart, 'MMM d')} - {format(weekDays[6], 'MMM d')}</span>
              <button 
                onClick={() => setSelectedDate(addDays(selectedDate, 7))}
                className="p-2 hover:bg-zinc-800 rounded-xl text-zinc-500 hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
           </div>
           
           <button className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-2.5 rounded-2xl text-sm font-medium hover:bg-zinc-800 transition-all">
              <CalendarIcon className="w-4 h-4 text-blue-500" />
              Today
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
        {weekDays.map((day) => {
          const dayPosts = posts.filter(p => p.scheduledAt && isSameDay(p.scheduledAt, day));
          const isToday = isSameDay(day, new Date());

          return (
            <div key={day.toString()} className="flex flex-col gap-4">
              <div className="text-center p-2">
                 <p className="text-[10px] uppercase font-bold text-zinc-600 tracking-widest">{format(day, 'EEE')}</p>
                 <div className={`mt-1 w-8 h-8 mx-auto flex items-center justify-center rounded-full text-sm font-medium ${isToday ? 'bg-blue-600 text-white' : 'text-zinc-400'}`}>
                    {format(day, 'd')}
                 </div>
              </div>
              
              <div className="flex-1 bg-zinc-900/50 border border-zinc-800/50 border-dashed rounded-3xl min-h-[400px] p-2 space-y-3">
                 {dayPosts.map(post => (
                   <motion.div
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: 1, scale: 1 }}
                     key={post.id}
                     className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3 group cursor-pointer hover:border-zinc-600 transition-all shadow-lg shadow-black/20"
                   >
                      <div className="flex justify-between items-start">
                         <div className="flex gap-1">
                            {post.platforms.map(p => (
                              <div key={p} className="w-1.5 h-1.5 rounded-full bg-blue-500" title={p} />
                            ))}
                         </div>
                         <button className="opacity-0 group-hover:opacity-100 transition-opacity"><MoreVertical className="w-3 h-3 text-zinc-600" /></button>
                      </div>
                      
                      <p className="text-xs text-zinc-300 line-clamp-3 leading-relaxed">{post.content}</p>
                      
                      {post.mediaUrls?.[0] && (
                        <div className="h-16 w-full rounded-lg overflow-hidden border border-zinc-800">
                           <img src={post.mediaUrls[0]} className="w-full h-full object-cover" alt="Media" />
                        </div>
                      )}

                      <div className="flex items-center gap-1.5 text-[9px] text-zinc-500 font-bold uppercase tracking-widest pt-2 border-t border-zinc-800/50">
                         <Clock className="w-3 h-3" />
                         {post.scheduledAt ? format(post.scheduledAt, 'HH:mm') : 'Draft'}
                      </div>
                   </motion.div>
                 ))}
                 
                 <button className="w-full py-4 rounded-2xl border border-zinc-800 border-dashed flex flex-col items-center justify-center gap-1 text-zinc-700 hover:text-zinc-500 hover:border-zinc-700 hover:bg-zinc-900 transition-all group">
                    <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-tighter">Draft</span>
                 </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
