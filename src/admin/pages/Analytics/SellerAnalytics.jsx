import React from 'react';
import { Store, TrendingUp, ShieldCheck, Award } from 'lucide-react';

const SellerAnalytics = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Top Seller Revenue', value: '₹42,000', icon: Award, color: 'text-yellow-500' },
          { label: 'Seller Growth', value: '+18%', icon: TrendingUp, color: 'text-green-500' },
          { label: 'Verified Stores', value: '184', icon: ShieldCheck, color: 'text-blue-500' },
        ].map((item, idx) => (
          <div key={idx} className="admin-card">
            <div className="flex items-center gap-4">
               <div className={`p-4 rounded-2xl bg-admin-bg border border-admin-border ${item.color}`}>
                 <item.icon size={24} />
               </div>
               <div>
                 <p className="text-[10px] font-black text-admin-muted uppercase tracking-widest">{item.label}</p>
                 <h3 className="text-2xl font-black text-admin-text">{item.value}</h3>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellerAnalytics;
