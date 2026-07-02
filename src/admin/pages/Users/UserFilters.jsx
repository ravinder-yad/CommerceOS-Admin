import React from 'react';
import { Filter, ChevronDown } from 'lucide-react';

const UserFilters = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 px-4 py-3 bg-admin-bg border border-admin-border rounded-2xl text-xs font-bold text-admin-text hover:border-admin-primary/30 transition-all cursor-pointer group">
        <Filter size={16} className="text-admin-primary group-hover:rotate-180 transition-transform duration-500" />
        <span>Filter Users</span>
        <ChevronDown size={14} className="text-admin-muted" />
      </div>

      <div className="flex items-center gap-2 p-1 bg-admin-bg border border-admin-border rounded-2xl">
        {['All', 'Sellers', 'Customers', 'Admins'].map((tab) => (
          <button 
            key={tab}
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              tab === 'All' ? 'bg-admin-primary text-admin-text shadow-lg shadow-admin-primary/20' : 'text-admin-muted hover:text-admin-text'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default UserFilters;
