import React from 'react';
import { Users } from 'lucide-react';

export default function CustomerReports() {
  return (
    <div className="admin-card p-12 text-center">
      <div className="w-20 h-20 bg-purple-500/10 rounded-full flex items-center justify-center text-purple-500 mx-auto mb-6">
        <Users size={40} />
      </div>
      <h3 className="text-xl font-black text-admin-text mb-2 uppercase tracking-tight">Customer Intelligence</h3>
      <p className="text-xs text-admin-muted font-bold uppercase tracking-widest max-w-sm mx-auto">
        Demographic insights and behavior analysis reports are being processed ⚡
      </p>
    </div>
  );
}
