import React from 'react';
import { ShoppingBag, Clock, CheckCircle2, AlertCircle, Trash2 } from 'lucide-react';

const stats = [
  { label: 'Active Pipeline', value: '2,845', icon: ShoppingBag, color: 'text-blue-500', trend: '+12%' },
  { label: 'Pending Response', value: '142', icon: Clock, color: 'text-yellow-500', trend: '-5%' },
  { label: 'Fulfilled Today', value: '894', icon: CheckCircle2, color: 'text-green-500', trend: '+18%' },
  { label: 'Refund Requests', value: '14', icon: AlertCircle, color: 'text-red-500', trend: '-2%' },
  { label: 'Abandoned Orders', value: '42', icon: Trash2, color: 'text-admin-muted', trend: '+3%' },
];

const OrderStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
      {stats.map((stat, idx) => (
        <div key={idx} className="admin-card group hover:-translate-y-1 transition-all duration-500 border-none bg-admin-card">
          <div className="flex items-center justify-between mb-4">
             <div className={`p-3 rounded-2xl bg-admin-bg border border-admin-border ${stat.color} group-hover:scale-110 transition-transform`}>
               <stat.icon size={20} />
             </div>
             <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-md bg-white/5 ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                {stat.trend}
             </span>
          </div>
          <p className="text-[10px] font-black text-admin-muted uppercase tracking-widest">{stat.label}</p>
          <h3 className="text-2xl font-black text-admin-text mt-1 tracking-tighter">{stat.value}</h3>
          <div className="mt-4 h-1 bg-admin-bg rounded-full overflow-hidden">
             <div 
               className={`h-full rounded-full ${stat.color.replace('text-', 'bg-')}`} 
               style={{ width: '60%' }} 
             />
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderStats;
