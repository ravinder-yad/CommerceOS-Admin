import React from 'react';
import { Activity, Clock, CheckCircle2, Download } from 'lucide-react';

const ActivityLogs = () => {
  const logs = [
    { action: 'Report Generated', details: 'Monthly Revenue PDF', time: '2 mins ago', user: 'Admin Chief' },
    { action: 'Data Exported', details: 'Customer CSV Export', time: '1 hour ago', user: 'Admin Chief' },
    { action: 'System Backup', details: 'Automated Database Backup', time: '5 hours ago', user: 'System' },
    { action: 'Report Scheduled', details: 'Weekly Sales Automation', time: 'Yesterday', user: 'Admin Chief' },
  ];

  return (
    <div className="admin-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-admin-border">
              <th className="pb-4 text-[10px] font-black text-admin-muted uppercase tracking-widest px-4">Action</th>
              <th className="pb-4 text-[10px] font-black text-admin-muted uppercase tracking-widest px-4">Details</th>
              <th className="pb-4 text-[10px] font-black text-admin-muted uppercase tracking-widest px-4">Time</th>
              <th className="pb-4 text-[10px] font-black text-admin-muted uppercase tracking-widest px-4">User</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-admin-border/50">
            {logs.map((log, i) => (
              <tr key={i} className="hover:bg-admin-hover transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <Activity size={14} className="text-admin-primary" />
                    <span className="text-xs font-black text-admin-text">{log.action}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-xs font-bold text-admin-muted">{log.details}</td>
                <td className="py-4 px-4 text-[10px] font-black text-admin-muted uppercase">{log.time}</td>
                <td className="py-4 px-4">
                   <span className="px-2 py-1 bg-white/5 rounded-md text-[10px] font-black text-admin-text uppercase">{log.user}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogs;
