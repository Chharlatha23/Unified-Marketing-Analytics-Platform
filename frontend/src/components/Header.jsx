import React from 'react';
import { RefreshCcw, Activity } from 'lucide-react';

const Header = ({ lastUpdated, onRefresh, isRefreshing }) => {
  return (
    <header className="sticky top-6 z-50 bg-white/60 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_0_rgba(31,38,135,0.05)] py-4 px-6 mx-4 sm:mx-8 lg:mx-auto max-w-7xl rounded-3xl mb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shadow-sm">
            <Activity className="text-blue-600 w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">AI Recommendation Engine</h1>
            <p className="text-slate-500 text-sm font-medium">Smart budget allocation insights</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Last Synced</p>
            <p className="text-sm font-mono text-blue-400">{lastUpdated || '--:--:--'}</p>
          </div>
          
          <button 
            onClick={onRefresh}
            disabled={isRefreshing}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold transition-all hover:-translate-y-0.5 active:translate-y-0 ${
              isRefreshing 
                ? 'bg-white/40 text-slate-400 cursor-not-allowed border border-white/50' 
                : 'bg-white/80 hover:bg-white text-blue-700 shadow-sm border border-white/80 hover:shadow-md'
            }`}
          >
            <RefreshCcw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Processing...' : 'Refresh Engine'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
