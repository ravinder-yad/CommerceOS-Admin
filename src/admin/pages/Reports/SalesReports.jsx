import React from 'react';
import { ShoppingBag } from 'lucide-react';

export default function SalesReports() {
  return (
    <div className="admin-card p-12 text-center">
      <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500 mx-auto mb-6">
        <ShoppingBag size={40} />
      </div>
      <h3 className="text-xl font-black text-admin-text mb-2 uppercase tracking-tight">Sales Analytics Module</h3>
      <p className="text-xs text-admin-muted font-bold uppercase tracking-widest max-w-sm mx-auto">
        Product performance and order distribution reports are under construction ⚡
      </p>
    </div>
  );
}
