import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  BarChart,
  Bar
} from 'recharts';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Activity, 
  Target, 
  Globe,
  Zap
} from 'lucide-react';

const DATA = [
  { name: 'Mon', reach: 4000, engagements: 2400, clicks: 2400 },
  { name: 'Tue', reach: 3000, engagements: 1398, clicks: 2210 },
  { name: 'Wed', reach: 2000, engagements: 9800, clicks: 2290 },
  { name: 'Thu', reach: 2780, engagements: 3908, clicks: 2000 },
  { name: 'Fri', reach: 1890, engagements: 4800, clicks: 2181 },
  { name: 'Sat', reach: 2390, engagements: 3800, clicks: 2500 },
  { name: 'Sun', reach: 3490, engagements: 4300, clicks: 2100 },
];

const PLATFORM_DATA = [
  { platform: 'Meta', value: 45 },
  { platform: 'TikTok', value: 30 },
  { platform: 'LinkedIn', value: 15 },
  { platform: 'YouTube', value: 10 },
];

export default function AnalyticsView() {
  return (
    <div className="space-y-12">
      {/* High-Level Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between h-48 relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4 group-hover:scale-110 transition-transform">
               <Activity className="w-48 h-48 text-blue-500" />
            </div>
            <div>
               <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest mb-1">Growth Index</p>
               <h3 className="text-5xl font-bold text-white tracking-tighter">8.42</h3>
            </div>
            <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold">
               <ArrowUpRight className="w-4 h-4" />
               <span>12.5% increase vs last period</span>
            </div>
         </div>

         <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between h-48 group">
            <div>
               <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest mb-1">Total Impressions</p>
               <h3 className="text-5xl font-bold text-white tracking-tighter">1.4M</h3>
            </div>
            <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold">
               <ArrowUpRight className="w-4 h-4" />
               <span>Synced across 4 realms</span>
            </div>
         </div>

         <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between h-48 group">
            <div>
               <p className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest mb-1">Engagement Core</p>
               <h3 className="text-5xl font-bold text-white tracking-tighter">4.2%</h3>
            </div>
            <div className="flex items-center gap-2 text-red-500 text-xs font-bold">
               <ArrowDownRight className="w-4 h-4" />
               <span>0.4% deviation from baseline</span>
            </div>
         </div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
            <div className="flex items-center justify-between">
               <h4 className="text-white font-medium flex items-center gap-2">
                 <Zap className="w-4 h-4 text-blue-500" /> Velocity Sync
               </h4>
               <div className="flex gap-4">
                  <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500" /><span className="text-[10px] text-zinc-500 uppercase">Reach</span></div>
                  <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-purple-500" /><span className="text-[10px] text-zinc-500 uppercase">Engagements</span></div>
               </div>
            </div>
            <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DATA}>
                    <defs>
                      <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorEng" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 10}} />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px'}} 
                      itemStyle={{fontSize: '10px'}}
                    />
                    <Area type="monotone" dataKey="reach" stroke="#3b82f6" fillOpacity={1} fill="url(#colorReach)" strokeWidth={2} />
                    <Area type="monotone" dataKey="engagements" stroke="#a855f7" fillOpacity={1} fill="url(#colorEng)" strokeWidth={2} />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
            <h4 className="text-white font-medium flex items-center gap-2">
               <Globe className="w-4 h-4 text-emerald-500" /> Platform Distribution
            </h4>
            <div className="h-[300px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={PLATFORM_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
                    <XAxis dataKey="platform" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 10}} />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{fill: 'rgba(255,255,255,0.05)'}}
                      contentStyle={{backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px'}}
                      itemStyle={{fontSize: '10px'}}
                    />
                    <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>

      {/* Performance Ledger */}
      <div className="space-y-6 pt-12 border-t border-zinc-900">
         <h4 className="text-white font-medium">Critical Performance Artifacts</h4>
         <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden">
            <table className="w-full text-left">
               <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-950/50">
                     <th className="px-8 py-5 text-zinc-500 text-[10px] uppercase font-bold tracking-widest">Platform</th>
                     <th className="px-8 py-5 text-zinc-500 text-[10px] uppercase font-bold tracking-widest">Reach</th>
                     <th className="px-8 py-5 text-zinc-500 text-[10px] uppercase font-bold tracking-widest">CTR</th>
                     <th className="px-8 py-5 text-zinc-500 text-[10px] uppercase font-bold tracking-widest">Sentiment</th>
                     <th className="px-8 py-5 text-zinc-500 text-[10px] uppercase font-bold tracking-widest">Status</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-zinc-800 text-sm">
                  {[
                    { p: 'Meta', r: '45.2k', ctr: '3.2%', s: 'Positive', st: 'Performing' },
                    { p: 'TikTok', r: '112.8k', ctr: '5.8%', s: 'Viral', st: 'Scaling' },
                    { p: 'LinkedIn', r: '12.4k', ctr: '1.2%', s: 'Neutral', st: 'Inert' },
                  ].map((row) => (
                    <tr key={row.p} className="hover:bg-zinc-950/50 transition-colors">
                       <td className="px-8 py-5 text-white font-medium">{row.p}</td>
                       <td className="px-8 py-5 text-zinc-400 font-mono">{row.r}</td>
                       <td className="px-8 py-5 text-zinc-400 font-mono">{row.ctr}</td>
                       <td className="px-8 py-5 text-zinc-400">{row.s}</td>
                       <td className="px-8 py-5">
                          <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase tracking-widest border border-blue-500/20">{row.st}</span>
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}
