import React from 'react';
import { Package, CheckCircle2, XCircle, AlertTriangle, Star } from 'lucide-react';

const stats = [
  { label: 'Total Products', value: '12,450', icon: Package, color: 'text-blue-500' },
  { label: 'Active Catalog', value: '11,820', icon: CheckCircle2, color: 'text-green-500' },
  { label: 'Out of Stock', value: '142', icon: XCircle, color: 'text-red-500' },
  { label: 'Low Stock Alerts', value: '28', icon: AlertTriangle, color: 'text-yellow-500' },
  { label: 'Featured Units', value: '15', icon: Star, color: 'text-admin-primary' },
];

const ProductStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {stats.map((stat, idx) => (
        <div key={idx} className="admin-card group hover:shadow-2xl shadow-black/20 transition-all border-none bg-admin-card">
          <div className="flex items-center justify-between mb-4">
             <div className={`p-3 rounded-2xl bg-admin-bg border border-admin-border ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
               <stat.icon size={20} />
             </div>
          </div>
          <p className="text-[10px] font-black text-admin-muted uppercase tracking-widest">{stat.label}</p>
          <h3 className="text-2xl font-black text-admin-text mt-1 tracking-tighter">{stat.value}</h3>
          <div className="mt-4 flex items-center gap-2">
             <div className="flex-1 h-1 bg-admin-bg rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${stat.color.replace('text-', 'bg-')}`}
                  style={{ width: '70%' }}
                />
             </div>
             <span className="text-[8px] font-black text-admin-text uppercase opacity-50">+12%</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductStats;
