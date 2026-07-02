import React from 'react';
import { Download, Share2, Mail, Link as LinkIcon } from 'lucide-react';

export default function ExportReports() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Download All (CSV)', icon: Download, color: 'text-blue-500' },
          { label: 'Share Link', icon: LinkIcon, color: 'text-admin-primary' },
          { label: 'Email Report', icon: Mail, color: 'text-green-500' },
          { label: 'Collaborate', icon: Share2, color: 'text-purple-500' },
        ].map((item, idx) => (
          <button key={idx} className="admin-card flex flex-col items-center justify-center p-8 hover:bg-admin-hover transition-all group">
            <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4 ${item.color} group-hover:scale-110 transition-transform`}>
              <item.icon size={24} />
            </div>
            <span className="text-[10px] font-black text-admin-text uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
