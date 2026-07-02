import React from 'react';
import { Users, UserCheck, Store, ShieldCheck, ShieldAlert, Wifi } from 'lucide-react';

const stats = [
  { label: 'Total Users', value: '12,482', icon: Users, color: 'text-blue-500' },
  { label: 'Customers', value: '10,240', icon: UserCheck, color: 'text-green-500' },
  { label: 'Sellers', value: '1,942', icon: Store, color: 'text-admin-primary' },
  { label: 'Admins', value: '24', icon: ShieldCheck, color: 'text-purple-500' },
  { label: 'Blocked', value: '82', icon: ShieldAlert, color: 'text-red-500' },
  { label: 'Online', value: '1,204', icon: Wifi, color: 'text-green-400' },
];

const UsersOverview = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
      {stats.map((stat, idx) => (
        <div key={idx} className="admin-card group hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
             <div className={`p-3 rounded-xl bg-admin-bg border border-admin-border ${stat.color}`}>
               <stat.icon size={20} />
             </div>
             {stat.label === 'Online' && (
               <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
             )}
          </div>
          <p className="text-[10px] font-black text-admin-muted uppercase tracking-widest">{stat.label}</p>
          <h3 className="text-xl font-black text-admin-text mt-1">{stat.value}</h3>
        </div>
      ))}
    </div>
  );
};

export default UsersOverview;
