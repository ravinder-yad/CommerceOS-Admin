import React from 'react';
import { Calendar, Filter } from 'lucide-react';

const Filters = () => {
  return (
    <div className="flex items-center gap-2">
      <button className="flex items-center gap-2 px-4 py-2.5 bg-admin-card border border-admin-border rounded-xl text-xs font-bold text-admin-text hover:border-admin-primary/30 transition-all">
        <Calendar size={16} className="text-admin-primary" />
        Last 30 Days
      </button>
      <button className="p-2.5 bg-admin-card border border-admin-border rounded-xl text-admin-text hover:text-admin-primary transition-all">
        <Filter size={18} />
      </button>
    </div>
  );
};

export default Filters;
