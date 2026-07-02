import React from 'react';
import { Store } from 'lucide-react';

export default function SellerReports() {
  return (
    <div className="admin-card p-12 text-center">
      <div className="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center text-yellow-500 mx-auto mb-6">
        <Store size={40} />
      </div>
      <h3 className="text-xl font-black text-admin-text mb-2 uppercase tracking-tight">Seller Performance</h3>
      <p className="text-xs text-admin-muted font-bold uppercase tracking-widest max-w-sm mx-auto">
        Individual store growth and rating reports are currently being optimized ⚡
      </p>
    </div>
  );
}
