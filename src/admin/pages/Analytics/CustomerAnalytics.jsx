import React from 'react';
import { Users, UserPlus, UserCheck, Heart } from 'lucide-react';

const CustomerAnalytics = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { label: 'New Customers', value: '482', icon: UserPlus, color: 'text-blue-500' },
        { label: 'Returning Rate', value: '24%', icon: UserCheck, color: 'text-green-500' },
        { label: 'Avg. Wishlist Items', value: '12', icon: Heart, color: 'text-red-500' },
        { label: 'Active Users', value: '2.4k', icon: Users, color: 'text-purple-500' },
      ].map((item, idx) => (
        <div key={idx} className="admin-card">
          <div className="flex items-center gap-4 mb-4">
             <div className={`p-3 rounded-xl bg-white/5 ${item.color}`}>
               <item.icon size={20} />
             </div>
             <div>
               <p className="text-[10px] font-black text-admin-muted uppercase tracking-widest">{item.label}</p>
               <h3 className="text-xl font-black text-admin-text">{item.value}</h3>
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CustomerAnalytics;
