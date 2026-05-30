import React from 'react';
import { Sparkles, Lightbulb } from 'lucide-react';

const InsightPanel = ({ recommendations, projections }) => {
  if (!recommendations || recommendations.length === 0) return null;

  const best = recommendations.reduce((prev, current) => 
    (prev.efficiency_score > current.efficiency_score) ? prev : current
  );
  
  const worst = recommendations.reduce((prev, current) => 
    (prev.efficiency_score < current.efficiency_score) ? prev : current
  );

  return (
    <div className="space-y-6">
      <div className="dashboard-card bg-white/50 border-white/60 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200/30 blur-[100px] -mr-32 -mt-32 rounded-full group-hover:bg-blue-200/50 transition-all duration-500" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-8">
          <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-50 rounded-[1.5rem] flex items-center justify-center shadow-sm border border-white/80">
            <Sparkles className="text-blue-600 w-8 h-8" />
          </div>
          
          <div className="flex-1 space-y-4">
            <div>
              <span className="text-[10px] bg-white/80 text-blue-800 border border-white/80 shadow-sm backdrop-blur-sm px-3 py-1.5 rounded-full font-black uppercase tracking-widest">
                AI Optimization Strategy
              </span>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight mt-2 text-slate-800">
                Shift <span className="text-blue-600">{best.suggested_budget_percentage}%</span> of your budget to <span className="underline decoration-blue-300">{best.platform}</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/60 p-5 rounded-2xl border border-white/80 shadow-[0_4px_16px_rgba(0,0,0,0.02)] backdrop-blur-md transition-all hover:bg-white/80">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2"><span className="block w-1.5 h-1.5 rounded-full bg-emerald-400"></span>Recommended Action</p>
                <p className="text-sm font-bold text-slate-700">
                  Increase <span className="text-emerald-600">{best.platform}</span> investment by {best.suggested_budget_percentage}% to capture high ROAS.
                </p>
              </div>
              <div className="bg-white/60 p-5 rounded-2xl border border-white/80 shadow-[0_4px_16px_rgba(0,0,0,0.02)] backdrop-blur-md transition-all hover:bg-white/80">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2"><span className="block w-1.5 h-1.5 rounded-full bg-rose-400"></span>Risk Mitigation</p>
                <p className="text-sm font-bold text-slate-700">
                  Reduce <span className="text-rose-600">{worst.platform}</span> spend immediately to control CAC inflation.
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-row lg:flex-col gap-4 border-t lg:border-t-0 lg:border-l border-white/50 pt-6 lg:pt-0 lg:pl-8">
            <div className="flex-1">
              <p className="text-3xl font-black text-emerald-600">+{projections?.roi_lift || 0}%</p>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-wider">Projected ROI Lift</p>
            </div>
            <div className="flex-1 lg:mt-4">
              <p className="text-3xl font-black text-blue-600">-{projections?.cac_reduction || 0}%</p>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-wider">Estimated CAC Reduction</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightPanel;
