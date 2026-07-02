import React from 'react';
import { DollarSign, ShoppingBag, Users, Store, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const stats = [
  { label: 'Total Revenue', value: '₹1,24,500', trend: '+12.5%', icon: DollarSign, color: 'text-green-500' },
  { label: 'Total Orders', value: '1,482', trend: '+8.2%', icon: ShoppingBag, color: 'text-blue-500' },
  { label: 'Total Customers', value: '8,942', trend: '+15.3%', icon: Users, color: 'text-purple-500' },
  { label: 'Active Sellers', value: '248', trend: '-2.4%', icon: Store, color: 'text-red-500' },
  { label: 'Conversion Rate', value: '3.2%', trend: '+0.5%', icon: TrendingUp, color: 'text-yellow-500' },
];

const AnalyticsOverview = () => {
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
            <div className={`flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-lg ${
              stat.trend.startsWith('+') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
            }`}>
              {stat.trend.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              {stat.trend}
            </div>
          </div>
          <p className="text-[10px] font-black text-admin-muted uppercase tracking-[2px]">{stat.label}</p>
          <h3 className="text-2xl font-black text-admin-text mt-1 tracking-tight">{stat.value}</h3>
          
          {/* Micro chart simulation */}
          <div className="mt-4 h-1 w-full bg-[#1F2430] rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${stat.color.replace('text-', 'bg-')}`} 
              style={{ width: `${Math.random() * 60 + 40}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnalyticsOverview;
