import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Fingerprint, Info } from 'lucide-react';

const AttributionInsights = ({ attributionData }) => {
  if (!attributionData || Object.keys(attributionData.linear).length === 0) return null;

  // Prepare data for Recharts
  const platforms = Object.keys(attributionData.linear);
  const chartData = platforms.map(plat => ({
    name: plat,
    'First Touch': attributionData.first_touch[plat] || 0,
    'Last Touch': attributionData.last_touch[plat] || 0,
    'Linear': attributionData.linear[plat] || 0,
  }));

  return (
    <div className="glass-card rounded-2xl p-6 mt-12 animate-slow-fade">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-orange-500/10 text-orange-400">
            <Fingerprint size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100 m-0">Multi-Touch Attribution</h2>
            <p className="text-xs text-slate-500 m-0">Comparing revenue credit across different attribution models</p>
          </div>
        </div>
        
        <div className="group relative">
          <Info size={18} className="text-slate-600 hover:text-slate-400 cursor-help" />
          <div className="absolute right-0 top-full mt-2 w-64 p-3 bg-slate-900 border border-white/10 rounded-xl text-[10px] leading-relaxed text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none shadow-2xl">
            <p className="mb-2"><span className="text-orange-400 font-bold">First-Touch:</span> Gives 100% credit to the discovery channel.</p>
            <p className="mb-2"><span className="text-orange-400 font-bold">Last-Touch:</span> Gives 100% credit to the closing channel.</p>
            <p><span className="text-orange-400 font-bold">Linear:</span> Distributes credit equally across all touchpoints.</p>
          </div>
        </div>
      </div>

      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 11 }} 
              tickFormatter={(val) => `$${val}`}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                border: '1px solid rgba(255,255,255,0.1)', 
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 'bold',
                color: '#fff'
              }}
            />
            <Legend 
              verticalAlign="top" 
              align="right" 
              iconType="circle"
              wrapperStyle={{ paddingBottom: '30px', fontSize: '11px', fontWeight: 'bold' }}
            />
            <Bar dataKey="First Touch" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={20} />
            <Bar dataKey="Last Touch" fill="#f472b6" radius={[4, 4, 0, 0]} barSize={20} />
            <Bar dataKey="Linear" fill="#34d399" radius={[4, 4, 0, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 pt-6">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1 m-0">Detection Latency</p>
          <p className="text-lg font-black text-slate-300 m-0">0.42ms</p>
        </div>
        <div className="text-center border-x border-white/5 px-4">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1 m-0">Journeys Analyzed</p>
          <p className="text-lg font-black text-slate-300 m-0">Live Stream</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1 m-0">Attribution Delta</p>
          <p className="text-lg font-black text-emerald-400 m-0">+/- 2.4%</p>
        </div>
      </div>
    </div>
  );
};

export default AttributionInsights;
