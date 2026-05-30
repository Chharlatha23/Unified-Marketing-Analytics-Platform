import React from 'react';
import { BarChart3 } from 'lucide-react';

const BudgetAllocation = ({ recommendations }) => {
  if (!recommendations || recommendations.length === 0) return null;

  return (
    <div className="dashboard-card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-50 flex items-center justify-center shadow-sm border border-white/80">
          <BarChart3 className="text-blue-600 w-5 h-5" />
        </div>
        <h2 className="text-xl font-bold tracking-tight">Budget Distribution</h2>
      </div>

      <div className="space-y-6">
        {recommendations.map((item, idx) => {
          const percentage = item.suggested_budget_percentage;
          let barColor = "bg-gradient-to-r from-blue-400 to-indigo-500 shimmer";
          if (percentage > 40) barColor = "bg-gradient-to-r from-emerald-400 to-teal-500 shimmer";
          if (percentage < 15) barColor = "bg-gradient-to-r from-rose-400 to-pink-500 shimmer";

          return (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold tracking-wide uppercase text-slate-500">
                  {item.platform}
                </span>
                <span className="text-lg font-black text-slate-800">
                  {percentage}%
                </span>
              </div>
              <div className="h-3 w-full bg-white/40 rounded-full overflow-hidden border border-white/60 shadow-inner backdrop-blur-sm">
                <div 
                  className={`h-full ${barColor} transition-all duration-1000 ease-out shadow-sm`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 pt-6 border-t border-slate-200">
        <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em] text-center">
          Adaptive Allocation Mapping Active
        </p>
      </div>
    </div>
  );
};

export default BudgetAllocation;
