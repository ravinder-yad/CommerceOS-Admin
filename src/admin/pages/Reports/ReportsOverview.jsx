import React from 'react';
import { DollarSign, ShoppingBag, Users, Store, RotateCcw, TrendingUp, ArrowUpRight } from 'lucide-react';

const stats = [
  { label: 'Total Revenue', value: '₹1,24,500', trend: '+12.5%', icon: DollarSign, color: 'text-green-500' },
  { label: 'Monthly Sales', value: '482 Units', trend: '+8.2%', icon: ShoppingBag, color: 'text-blue-500' },
  { label: 'Active Sellers', value: '248', trend: '+15.3%', icon: Store, color: 'text-purple-500' },
  { label: 'Refund Requests', value: '12', trend: '-2.4%', icon: RotateCcw, color: 'text-red-500' },
  { label: 'Traffic Growth', value: '38%', trend: '+5.0%', icon: TrendingUp, color: 'text-yellow-500' },
];

const ReportsOverview = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
      {stats.map((stat, idx) => (
        <div 
          key={idx} 
          className="admin-card group hover:-translate-y-2 transition-all duration-500"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`p-4 rounded-2xl bg-admin-bg border border-admin-border group-hover:border-admin-primary/30 transition-all ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div className="flex items-center gap-1 text-[10px] font-black text-green-500 bg-green-500/10 px-2 py-1 rounded-lg">
              <ArrowUpRight size={14} />
              {stat.trend}
            </div>
          </div>
          <p className="text-[10px] font-black text-admin-muted uppercase tracking-[2px]">{stat.label}</p>
          <h3 className="text-2xl font-black text-admin-text mt-1 tracking-tight">{stat.value}</h3>
          
          <div className="mt-4 flex items-center gap-2">
            <div className="flex-1 h-1 bg-[#1F2430] rounded-full overflow-hidden">
               <div className={`h-full rounded-full ${stat.color.replace('text-', 'bg-')}`} style={{ width: '70%' }} />
            </div>
            <span className="text-[10px] font-bold text-admin-muted">70%</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReportsOverview;
