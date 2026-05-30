import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Sparkles, TrendingUp, ShieldAlert } from 'lucide-react';

const PredictiveCLV = ({ clvData }) => {
  if (!clvData || !clvData.top_future_customers) return null;

  // Mock trend data for the chart (just for visualization)
  const trendData = [
    { month: 'Jan', revenue: 4000 },
    { month: 'Feb', revenue: 4500 },
    { month: 'Mar', revenue: 5100 },
    { month: 'Apr', revenue: 6000 },
    { month: 'May', revenue: 7200 },
    { month: 'Jun', revenue: clvData.total_clv_projection / 12 }
  ];

  return (
    <div className="glass-card rounded-2xl p-6 mt-12 animate-slow-fade">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
            <Sparkles size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100 m-0">Predictive Customer Value</h2>
            <p className="text-xs text-slate-500 m-0">ML-driven 12-month revenue projections</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1 m-0">Total Projected (12M)</p>
          <p className="text-2xl font-black text-white m-0">${clvData.total_clv_projection?.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <TrendingUp size={14} className="text-emerald-400" />
            Revenue Growth Projection
          </h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 10 }}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#22d3ee" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">High-Value Future Targets</h3>
          <div className="space-y-4">
            {clvData.top_future_customers.map((cust, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-slate-300">ID: #{cust.customer_id}</span>
                  <div className="flex items-center gap-1">
                    <ShieldAlert size={10} className={cust.churn_risk > 50 ? 'text-rose-400' : 'text-emerald-400'} />
                    <span className="text-[10px] font-bold text-slate-500">{cust.churn_risk}% Risk</span>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] uppercase text-slate-600 font-bold m-0">Historical</p>
                    <p className="text-xs font-bold text-slate-400 m-0">${cust.current_spend}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase text-cyan-500/70 font-bold m-0">Predicted</p>
                    <p className="text-sm font-black text-cyan-400 m-0">${cust.predicted_clv}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveCLV;
