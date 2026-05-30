import React from 'react';
import { TrendingUp, Zap, AlertTriangle, ArrowUpRight, BarChart2 } from 'lucide-react';

const RecommendationCards = ({ recommendations, onAction }) => {
  if (!recommendations || recommendations.length === 0) return null;

  // Sorting to find best and secondary
  const sorted = [...recommendations].sort((a, b) => b.efficiency_score - a.efficiency_score);
  const bestPlatform = sorted[0];
  const secondaryPlatform = sorted[1];
  
  // Filter out the best/secondary platforms from the warning list to avoid duplicates
  const warnings = sorted.filter(item => 
    item.platform !== bestPlatform?.platform && 
    item.platform !== secondaryPlatform?.platform &&
    item.efficiency_score < 0.2
  );

  const getBadgeSpecs = (score) => {
    if (score > 0.7) return { label: 'Scale Aggressively', color: 'bg-white/80 backdrop-blur-sm text-emerald-700 border-emerald-200 shadow-sm' };
    if (score >= 0.4) return { label: 'Scale Carefully', color: 'bg-white/80 backdrop-blur-sm text-blue-700 border-blue-200 shadow-sm' };
    if (score > 0.2) return { label: 'Monitor', color: 'bg-white/80 backdrop-blur-sm text-amber-700 border-amber-200 shadow-sm' };
    return { label: 'Pause', color: 'bg-white/80 backdrop-blur-sm text-rose-700 border-rose-200 shadow-sm' };
  };

  return (
    <div className="space-y-8">
      {/* Executive Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          onClick={() => onAction(bestPlatform?.platform)}
          className="dashboard-card stat-card-green flex flex-col justify-between cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <TrendingUp className="w-8 h-8 opacity-80" />
            <div className="bg-white/50 text-emerald-900 border border-white/40 shadow-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Best Platform</div>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-bold opacity-60 uppercase tracking-wider">Top Priority</h3>
            <p className="text-3xl font-black mt-1 tracking-tight">{bestPlatform?.platform}</p>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 text-xs font-bold">
            <span className="bg-white/50 text-emerald-900 border border-white/40 shadow-sm px-2 py-0.5 rounded-lg">
              Efficiency: {bestPlatform?.efficiency_score?.toFixed(2)}
            </span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] uppercase tracking-widest text-emerald-800 flex items-center gap-1">
              View Deep-Dive <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        <div 
          onClick={() => onAction(secondaryPlatform?.platform)}
          className="dashboard-card stat-card-blue flex flex-col justify-between cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <ArrowUpRight className="w-8 h-8 opacity-80" />
            <div className="bg-white/50 text-blue-900 border border-white/40 shadow-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Secondary</div>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-bold opacity-60 uppercase tracking-wider">Growth Potential</h3>
            <p className="text-3xl font-black mt-1 tracking-tight">{secondaryPlatform?.platform || 'N/A'}</p>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 text-xs font-bold">
            <span className="bg-white/50 text-blue-900 border border-white/40 shadow-sm px-2 py-0.5 rounded-lg">
              Allocation: {secondaryPlatform?.suggested_budget_percentage || 0}%
            </span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] uppercase tracking-widest text-blue-800 flex items-center gap-1">
              View Analytics <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </div>

        <div 
          onClick={() => warnings.length > 0 && onAction(warnings[0].platform)}
          className="dashboard-card stat-card-red flex flex-col justify-between cursor-pointer group"
        >
          <div className="flex justify-between items-start">
            <AlertTriangle className="w-8 h-8 opacity-80" />
            <div className="bg-white/50 text-rose-900 border border-white/40 shadow-sm px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Reduce / Pause</div>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-bold opacity-60 uppercase tracking-wider">Efficiency Warning</h3>
            <p className="text-3xl font-black mt-1 tracking-tight">
              {warnings.length > 0 ? warnings[0].platform : 'All Stable'}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 text-xs font-bold">
            <span className="bg-white/50 text-rose-900 border border-white/40 shadow-sm px-2 py-0.5 rounded-lg">
              {warnings.length} Secondary Issues
            </span>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] uppercase tracking-widest text-rose-800 flex items-center gap-1">
              Analyze Risk <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>

      {/* Recommendation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sorted.map((item, idx) => {
          const specs = getBadgeSpecs(item.efficiency_score);
          return (
            <div key={idx} className="dashboard-card group hover:border-blue-300 transition-shadow">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold tracking-tight">{item.platform}</h3>
                <Zap className={`w-5 h-5 ${item.efficiency_score > 0.4 ? 'text-blue-500' : 'text-slate-300'}`} />
              </div>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-slate-500 uppercase font-black tracking-widest mb-1">Budget Allocation</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black tracking-tighter text-blue-600 group-hover:text-blue-500 transition-colors">
                      {item.suggested_budget_percentage}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-slate-100/50 backdrop-blur-sm border border-white/60 rounded-full overflow-hidden shadow-inner">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-400 to-indigo-500 shimmer" 
                      style={{ width: `${item.suggested_budget_percentage}%` }}
                    ></div>
                  </div>
                  <BarChart2 className="w-4 h-4 text-slate-400" />
                </div>
              </div>

              <div className="mt-8">
                <button 
                  onClick={() => onAction(item.platform, specs.label)}
                  className={`inline-flex items-center px-4 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 ${specs.color}`}
                >
                  {specs.label}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecommendationCards;
