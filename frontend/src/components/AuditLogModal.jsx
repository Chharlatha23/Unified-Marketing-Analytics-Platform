import React from 'react';
import { X, Terminal, Cpu, Zap, AlertCircle, Download } from 'lucide-react';

const AuditLogModal = ({ isOpen, onClose, logs }) => {
  const downloadLogs = () => {
    const logText = logs.map(log => 
      `[${log.timestamp}] ${log.type}: ${log.message}${log.details ? `\nDetails: ${log.details}` : ''}`
    ).join('\n' + '-'.repeat(50) + '\n');
    
    const blob = new Blob([logText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `AI_Audit_Log_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/20 backdrop-blur-md animate-in fade-in duration-300" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-white/70 backdrop-blur-3xl border border-white/60 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] rounded-[2.5rem] overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        <div className="flex items-center justify-between p-6 border-b border-white/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shadow-lg">
              <Terminal className="text-white w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Optimization Audit Log</h2>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Real-time AI Decision Stream</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="bg-slate-50/80 px-6 py-2 border-b border-white/40 flex justify-between items-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Historical Activity Stream</p>
          <button 
            onClick={downloadLogs}
            disabled={logs.length === 0}
            className="flex items-center gap-2 px-3 py-1 bg-white hover:bg-blue-50 text-blue-600 border border-blue-100 rounded-lg text-[10px] font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-3 h-3" />
            Export Log (.txt)
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4 custom-scrollbar">
          {logs.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                <Cpu className="text-slate-300 w-8 h-8" />
              </div>
              <p className="text-slate-400 font-bold">No optimization pulses recorded yet.</p>
              <p className="text-xs text-slate-300 uppercase tracking-widest mt-1">Waiting for engine sync...</p>
            </div>
          ) : (
            [...logs].reverse().map((log, idx) => (
              <div 
                key={idx} 
                className="flex gap-4 p-4 rounded-2xl bg-white/40 border border-white/60 hover:bg-white/60 transition-colors group"
              >
                <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                  log.type === 'OPTIMIZATION' ? 'bg-blue-100 text-blue-600' :
                  log.type === 'ALERT' ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                }`}>
                  {log.type === 'OPTIMIZATION' ? <Zap className="w-4 h-4" /> :
                   log.type === 'ALERT' ? <AlertCircle className="w-4 h-4" /> : <Cpu className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-40">
                      {log.type}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {log.timestamp}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-700 leading-relaxed">
                    {log.message}
                  </p>
                  {log.details && (
                    <div className="mt-2 text-[11px] font-mono bg-slate-800/5 p-2 rounded-lg text-slate-500 overflow-hidden">
                      {log.details}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50/50 border-t border-white/40 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Engine Pulse Active</span>
          </div>
          <p className="text-[10px] text-slate-400 font-bold">Showing latest {logs.length} events</p>
        </div>
      </div>
    </div>
  );
};

export default AuditLogModal;
