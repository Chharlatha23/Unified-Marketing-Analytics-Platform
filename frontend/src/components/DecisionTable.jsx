import React from 'react';
import { Table, ArrowUpRight, Activity } from 'lucide-react';

const DecisionTable = ({ recommendations, onAction }) => {
  if (!recommendations || recommendations.length === 0) return null;

  return (
    <div className="dashboard-card overflow-hidden">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-50 flex items-center justify-center shadow-sm border border-white/80">
          <Table className="text-indigo-600 w-5 h-5" />
        </div>
        <h2 className="text-xl font-bold tracking-tight">Detailed Platform Analysis</h2>
        <div className="ml-auto flex items-center gap-2 bg-white/70 px-3 py-1 rounded-full border border-white/80 shadow-sm backdrop-blur-md">
          <Activity className="w-3 h-3 text-blue-500 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest opacity-60 text-slate-700">Real-time Metrics</span>
        </div>
      </div>

      <div className="overflow-x-auto -mx-6">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/50 bg-white/40 backdrop-blur-md text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
              <th className="px-6 py-4">Platform</th>
              <th className="px-6 py-4">Budget %</th>
              <th className="px-6 py-4">Efficiency Score</th>
              <th className="px-6 py-4 text-right">Action Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/40">
            {[...recommendations].sort((a,b) => b.efficiency_score - a.efficiency_score).map((row, idx) => {
              const score = row.efficiency_score;
              const status = score > 0.7 ? 'Optimal' : score > 0.4 ? 'Growth' : 'Underperforming';
              const statusColor = score > 0.7 ? 'bg-white/70 backdrop-blur-sm text-emerald-800 border-white/60 shadow-sm' : 
                                score > 0.4 ? 'bg-white/70 backdrop-blur-sm text-blue-800 border-white/60 shadow-sm' : 
                                'bg-white/70 backdrop-blur-sm text-rose-800 border-white/60 shadow-sm';
              
              return (
                <tr 
                  key={idx} 
                  onClick={() => onAction(row.platform)}
                  className="group hover:bg-white/50 transition-all cursor-pointer"
                >
                  <td className="px-6 py-5 font-bold text-lg tracking-tight flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${score > 0.4 ? 'bg-blue-500' : 'bg-rose-500'} animate-pulse`} />
                    {row.platform}
                  </td>
                  <td className="px-6 py-5 font-mono text-blue-600 font-bold">
                    {row.suggested_budget_percentage}%
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-800 font-black tracking-tight">{score.toFixed(4)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button 
                      onClick={() => onAction && onAction(row.platform, status)}
                      className={`px-4 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 group-hover:shadow-sm ${statusColor}`}
                    >
                      {status}
                      <ArrowUpRight className="inline-block w-3 h-3 ml-2 opacity-50" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DecisionTable;
