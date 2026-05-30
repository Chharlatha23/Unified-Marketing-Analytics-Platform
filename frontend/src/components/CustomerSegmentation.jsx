import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Users, UserCheck } from 'lucide-react';

const COLORS = ['#8b5cf6', '#ec4899', '#3b82f6', '#10b981', '#f59e0b'];

const CustomerSegmentation = ({ segments }) => {
  if (!segments || segments.length === 0) return null;

  return (
    <div className="glass-card rounded-2xl p-6 h-full animate-slow-fade">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 rounded-xl bg-violet-600/10 text-violet-400">
          <Users size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100 m-0">Customer Segmentation</h2>
          <p className="text-xs text-slate-500 m-0">RFM Analysis: Recency, Frequency, Monetary</p>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={segments}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {segments.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length] || COLORS[0]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                border: '1px solid rgba(255,255,255,0.1)', 
                borderRadius: '12px',
                fontSize: '12px',
                color: '#fff'
              }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend 
              verticalAlign="bottom" 
              align="center"
              iconType="circle"
              wrapperStyle={{ paddingTop: '20px', fontSize: '11px', fontWeight: 'bold', color: '#64748b' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-8 space-y-3">
        {segments.map((segment, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
              <span className="text-xs font-bold text-slate-300">{segment.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-500">{segment.value} Customers</span>
              <UserCheck size={12} className="text-slate-600" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerSegmentation;
