import React from 'react';
import { Clock, Calendar, Mail, Bell } from 'lucide-react';

const ScheduledReports = () => {
  const schedules = [
    { name: 'Weekly Revenue', type: 'Revenue', frequency: 'Every Monday', recipient: 'admin@commerceos.com' },
    { name: 'Daily Sales', type: 'Sales', frequency: 'Daily at 9 PM', recipient: 'finance@commerceos.com' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {schedules.map((s, i) => (
          <div key={i} className="admin-card group">
            <div className="flex items-start justify-between mb-6">
              <div className="w-12 h-12 bg-admin-primary/10 rounded-2xl flex items-center justify-center text-admin-primary">
                <Clock size={24} />
              </div>
              <button className="px-3 py-1 bg-green-500/10 text-green-500 text-[8px] font-black uppercase rounded-lg">Active</button>
            </div>
            <h4 className="text-lg font-black text-admin-text mb-1 uppercase tracking-tight">{s.name}</h4>
            <div className="space-y-3 mt-4">
              <div className="flex items-center gap-2 text-xs font-bold text-admin-muted">
                <Calendar size={14} className="text-admin-primary" />
                <span>{s.frequency}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-admin-muted">
                <Mail size={14} className="text-admin-primary" />
                <span>{s.recipient}</span>
              </div>
            </div>
            <button className="w-full py-3 mt-6 bg-admin-hover text-admin-text text-[10px] font-black rounded-xl uppercase tracking-widest hover:bg-admin-primary transition-all">
              Manage Schedule
            </button>
          </div>
        ))}

        <button className="admin-card border-dashed border-2 flex flex-col items-center justify-center text-center p-8 hover:border-admin-primary/50 transition-all group">
          <div className="w-12 h-12 rounded-full bg-admin-card border border-admin-border flex items-center justify-center text-admin-muted group-hover:text-admin-primary mb-4 transition-all">
            <Plus size={24} />
          </div>
          <span className="text-xs font-black text-admin-muted uppercase tracking-widest">Schedule New Report</span>
        </button>
      </div>
    </div>
  );
};

const Plus = ({ size }) => <span>+</span>; // Fallback

export default ScheduledReports;
