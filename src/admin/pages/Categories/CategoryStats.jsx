import React from 'react';
import { Layers, GitBranch, Star, Sparkles } from 'lucide-react';

const stats = [
  { label: 'Total Categories', value: '128', icon: Layers, color: 'text-blue-500' },
  { label: 'Sub-Layers', value: '542', icon: GitBranch, color: 'text-purple-500' },
  { label: 'Featured Collections', value: '12', icon: Star, color: 'text-admin-primary' },
  { label: 'AI Trending Sets', value: '8', icon: Sparkles, color: 'text-green-500' },
];

const CategoryStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {stats.map((stat, idx) => (
        <div key={idx} className="admin-card group hover:-translate-y-1 transition-all duration-300 border-none bg-admin-card">
          <div className="flex items-center justify-between mb-4">
             <div className={`p-4 rounded-2xl bg-admin-bg border border-admin-border ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
               <stat.icon size={20} />
             </div>
             <div className="text-[8px] font-black text-admin-muted uppercase tracking-widest bg-white/5 px-2 py-1 rounded-lg">Healthy</div>
          </div>
          <p className="text-[10px] font-black text-admin-muted uppercase tracking-widest">{stat.label}</p>
          <h3 className="text-3xl font-black text-admin-text mt-1 tracking-tighter">{stat.value}</h3>
          <div className="mt-4 flex items-center gap-2">
             <div className="flex-1 h-1 bg-admin-bg rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${stat.color.replace('text-', 'bg-')}`}
                  style={{ width: '65%' }}
                />
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategoryStats;
