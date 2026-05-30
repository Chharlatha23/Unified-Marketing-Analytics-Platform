import React from 'react';
import { X, TrendingUp, Users, Target, ShieldCheck, BarChart2, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const PlatformDrawer = ({ platformName, onClose, onDeploy, attributionData, clvData, recommendations }) => {
  if (!platformName) return null;

  const platformInfo = recommendations.find(r => r.platform === platformName) || {};
  
  // Prepare Attribution Chart Data
  const chartData = [
    { name: 'First Touch', value: attributionData?.first_touch?.[platformName] || 0, color: '#6366f1' },
    { name: 'Linear', value: attributionData?.linear?.[platformName] || 0, color: '#8b5cf6' },
    { name: 'Last Touch', value: attributionData?.last_touch?.[platformName] || 0, color: '#a855f7' },
  ];

  const avgClv = clvData?.platform_clv?.[platformName] || 0;
  const efficiency = platformInfo.efficiency_score || 0;

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/10 backdrop-blur-sm animate-in fade-in duration-500" 
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-lg bg-white/80 backdrop-blur-3xl border-l border-white/60 shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.1)] h-full animate-in slide-in-from-right duration-500 flex flex-col">
        {/* Header */}
        <div className="p-8 border-b border-white/40">
          <div className="flex items-center justify-between mb-6">
            <div className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100">
              Platform Deep-Dive
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-6 h-6 text-slate-400" />
            </button>
          </div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">{platformName}</h2>
          <p className="text-slate-500 mt-2 font-medium">Analytics & Strategic Performance Review</p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-3xl bg-white/50 border border-white shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Budget Target</p>
              <p className="text-2xl font-black text-slate-800">{platformInfo.suggested_budget_percentage}%</p>
            </div>
            <div className="p-4 rounded-3xl bg-white/50 border border-white shadow-sm">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Efficiency</p>
              <p className="text-2xl font-black text-blue-600">{(efficiency * 100).toFixed(1)}%</p>
            </div>
          </div>

          {/* Attribution Chart Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-purple-500" />
              <h3 className="font-bold text-slate-700">Multi-Touch Attribution</h3>
            </div>
            <div className="h-64 w-full bg-white/30 rounded-3xl border border-white/60 p-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.05)" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.4)' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={30}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed italic">
              * Comparison of First-Touch (acquisition), Last-Touch (conversion), and Linear (journey) models.
            </p>
          </div>

          {/* Predictive CLV Section */}
          <div className="p-6 rounded-[2rem] bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl -mr-16 -mt-16" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-4 h-4 opacity-80" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Predictive Intelligence</span>
              </div>
              <h4 className="text-sm font-bold opacity-90 uppercase tracking-widest">Average Lifetime Value</h4>
              <p className="text-4xl font-black mt-1">${avgClv.toLocaleString()}</p>
              <div className="mt-6 flex items-center gap-2 text-xs font-bold bg-white/20 backdrop-blur-md rounded-xl p-3 border border-white/20">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>High-Retention Segment identified for {platformName}.</span>
              </div>
            </div>
          </div>

          {/* Strategic Recommendation */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <h3 className="font-bold text-slate-700">Strategic Roadmap</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Short Term', text: 'Optimize creative assets for mobile audiences.' },
                { label: 'Medium Term', text: 'Expand lookalike audience targeting based on LTV.' },
                { label: 'Long Term', text: 'Integrate offline conversion tracking API.' }
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-white/50 border border-white shadow-sm hover:bg-white/80 transition-colors">
                  <div className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-blue-400" />
                  <div>
                    <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-0.5">{step.label}</p>
                    <p className="text-sm font-bold text-slate-600">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="p-8 bg-slate-50/50 border-t border-white/40 flex justify-between items-center">
          <button 
            onClick={() => {
              onDeploy(platformName);
              onClose();
            }}
            className="w-full py-4 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-black uppercase tracking-[0.2em] text-xs shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
          >
            Deploy Updated Strategy <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlatformDrawer;
