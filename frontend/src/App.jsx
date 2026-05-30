import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import InsightPanel from './components/InsightPanel';
import RecommendationCards from './components/RecommendationCards';
import DecisionTable from './components/DecisionTable';
import BudgetAllocation from './components/BudgetAllocation';
import AuditLogModal from './components/AuditLogModal';
import PlatformDrawer from './components/PlatformDrawer';

const API_BASE_URL = 'http://127.0.0.1:8000';

function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [projections, setProjections] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);
  const [isAuditLogOpen, setIsAuditLogOpen] = useState(false);
  const [attributionData, setAttributionData] = useState(null);
  const [clvData, setClvData] = useState(null);
  const [selectedPlatform, setSelectedPlatform] = useState(null);

  const notify = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const addLog = (message, type = 'SYNC', details = null) => {
    const newLog = {
      timestamp: new Date().toLocaleTimeString(),
      message,
      type,
      details
    };
    setAuditLogs(prev => [newLog, ...prev].slice(0, 50));
  };

  const fetchData = React.useCallback(async () => {
    setIsRefreshing(true);
    console.log('--- FETCHING AI DATA ---', new Date().toLocaleTimeString());
    try {
      const [recsRes, attrRes, clvRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/ai-recommendations`),
        axios.get(`${API_BASE_URL}/attribution`),
        axios.get(`${API_BASE_URL}/predictive-clv`)
      ]);

      console.log('Data Received from All Engines');
      
      const newRecs = recsRes.data.recommendations || [];
      setRecommendations(newRecs);
      setProjections(recsRes.data.projections || null);
      setAttributionData(attrRes.data || null);
      setClvData(clvRes.data || null);
      setLastUpdated(new Date().toLocaleTimeString());
      setError(null);

      // Log the optimization pulse
      if (newRecs.length > 0) {
        const best = newRecs[0];
        addLog(
          `Optimization Pulse: ${best.platform} identified as highest efficiency channel.`,
          'OPTIMIZATION',
          `Top ROAS: ${best.efficiency_score} | Budget Target: ${best.suggested_budget_percentage}%`
        );
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      const errorMsg = 'Backend connection failed. Please ensure the AI engine is running.';
      setError(errorMsg);
      addLog(errorMsg, 'ALERT');
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      fetchData();
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleRefresh = async () => {
    await fetchData();
    addLog('Manual Engine Sync triggered by user.', 'SYNC');
    notify('Engine Synced: New Recommendations Applied');
  };

  return (
    <div className="min-h-screen text-slate-800 selection:bg-blue-200/50 relative overflow-x-hidden z-0">
      <div className="mesh-bg"></div>
      <Header 
        lastUpdated={lastUpdated} 
        onRefresh={handleRefresh} 
        isRefreshing={isRefreshing} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-sm flex items-center gap-3 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            {error}
          </div>
        )}

        {recommendations.length > 0 ? (
          <div className="space-y-8">
            {/* AI Insight Box */}
            <div className="fade-in stagger-1">
              <InsightPanel recommendations={recommendations} projections={projections} />
            </div>

            {/* Platform Recommendation Grid & Summary */}
            <div className="fade-in stagger-2">
              <RecommendationCards 
                recommendations={recommendations} 
                onAction={(p, a) => setSelectedPlatform(p)}
              />
            </div>

            {/* Budget Allocation Progress Bars */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 fade-in stagger-3">
              <BudgetAllocation recommendations={recommendations} />
              <div className="dashboard-card flex flex-col justify-center items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center shadow-sm">
                  <span className="text-2xl text-blue-500">🤖</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Optimization Engine Active</h3>
                  <p className="text-slate-500 text-sm mt-2">AI is continuously analyzing platform efficiency to maximize your ROI per dollar spent.</p>
                  <button 
                    onClick={() => setIsAuditLogOpen(true)}
                    className="mt-4 px-5 py-2.5 bg-white/80 hover:bg-white border border-white/60 shadow-sm rounded-xl text-xs font-bold transition-all text-slate-700"
                  >
                    View Audit Log
                  </button>
                </div>
              </div>
            </div>

            {/* Detailed Decision Table */}
            <div className="fade-in stagger-4">
              <DecisionTable 
                recommendations={recommendations} 
                onAction={(p, a) => setSelectedPlatform(p)}
              />
            </div>
          </div>
        ) : (
          !error && (
            <div className="flex flex-col items-center justify-center py-32 text-slate-400">
              <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin mb-4"></div>
              <p className="font-medium text-slate-500">Connecting to AI Recommendation Engine...</p>
            </div>
          )
        )}
      </main>

      {/* Action Toast */}
      {notification && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-5">
          <div className={`px-6 py-3 rounded-2xl border shadow-lg flex items-center gap-3 backdrop-blur-md bg-white/90 ${
            notification.type === 'info' ? 'border-blue-200 text-blue-700' : 'border-emerald-200 text-emerald-700'
          }`}>
            <div className={`w-2 h-2 rounded-full ${notification.type === 'info' ? 'bg-blue-500' : 'bg-emerald-500'} animate-pulse`} />
            <span className="text-sm font-black uppercase tracking-widest">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Platform Deep-Dive Drawer */}
      <PlatformDrawer 
        platformName={selectedPlatform}
        onClose={() => setSelectedPlatform(null)}
        onDeploy={(p) => {
          notify(`Deployment Success: Strategy active for ${p}`);
          addLog(`User deployed custom strategy for ${p}`, 'SYNC');
        }}
        attributionData={attributionData}
        clvData={clvData}
        recommendations={recommendations}
      />

      {/* Audit Log Modal */}
      <AuditLogModal 
        isOpen={isAuditLogOpen} 
        onClose={() => setIsAuditLogOpen(false)} 
        logs={auditLogs}
      />

      <footer className="py-8 text-center mt-12 bg-white/30 backdrop-blur-md border-t border-white/40">
        <p className="text-slate-500 text-xs font-bold tracking-wider uppercase">
          Enterprise AI Optimization Dashboard • Multi-Platform Synergy v2.0
        </p>
      </footer>
    </div>
  );
}

export default App;
