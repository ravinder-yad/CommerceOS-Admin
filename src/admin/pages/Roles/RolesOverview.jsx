import React from 'react';
import { ShieldCheck, Users, Lock, ShieldAlert } from 'lucide-react';

const roles = [
  { name: 'Admin', users: 24, permissions: 48, status: 'Active', icon: ShieldCheck, color: 'text-purple-500' },
  { name: 'Seller', users: 1942, permissions: 18, status: 'Active', icon: Lock, color: 'text-admin-primary' },
  { name: 'Customer', users: 10240, permissions: 6, status: 'Active', icon: Users, color: 'text-blue-500' },
  { name: 'Moderator', users: 12, permissions: 14, status: 'Auditing', icon: ShieldAlert, color: 'text-red-500' },
];

const RolesOverview = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {roles.map((role, idx) => (
        <div key={idx} className="admin-card group hover:-translate-y-1 transition-all">
          <div className="flex items-center justify-between mb-6">
             <div className={`p-4 rounded-[20px] bg-admin-bg border border-admin-border ${role.color} group-hover:border-admin-primary/30 transition-all`}>
               <role.icon size={24} />
             </div>
             <span className={`px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-tighter ${
               role.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
             }`}>
               {role.status}
             </span>
          </div>
          <h3 className="text-xl font-black text-admin-text tracking-tight">{role.name}</h3>
          <div className="mt-4 flex items-center justify-between">
             <div className="text-[10px] font-black text-admin-muted uppercase tracking-widest">
               {role.users} Active Users
             </div>
             <div className="text-[10px] font-black text-admin-primary uppercase tracking-widest">
               {role.permissions} Perimissions
             </div>
          </div>
          {/* Progress simulation */}
          <div className="mt-4 h-1 w-full bg-[#1F2430] rounded-full overflow-hidden">
             <div 
               className={`h-full rounded-full ${role.color.replace('text-', 'bg-')}`} 
               style={{ width: `${(role.permissions / 48) * 100}%` }}
             />
          </div>
        </div>
      ))}
    </div>
  );
};

export default RolesOverview;
