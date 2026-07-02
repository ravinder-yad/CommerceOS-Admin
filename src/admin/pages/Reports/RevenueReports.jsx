import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function RevenueReports() {
  return (
    <div className="admin-card p-12 text-center">
      <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-6">
        <TrendingUp size={40} />
      </div>
      <h3 className="text-xl font-black text-admin-text mb-2 uppercase tracking-tight">Revenue Reports Module</h3>
      <p className="text-xs text-admin-muted font-bold uppercase tracking-widest max-w-sm mx-auto">
        Deep financial analysis and daily revenue tracking is under advanced development ⚡
      </p>
    </div>
  );
}
