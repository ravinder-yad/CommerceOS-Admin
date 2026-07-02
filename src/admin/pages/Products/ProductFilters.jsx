import React from 'react';
import { Filter, ChevronDown, Sparkles } from 'lucide-react';

const ProductFilters = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 px-4 py-3 bg-admin-bg border border-admin-border rounded-2xl text-xs font-bold text-admin-text hover:border-admin-primary/30 transition-all cursor-pointer group">
        <Filter size={16} className="text-admin-primary group-hover:rotate-180 transition-transform duration-500" />
        <span>Advanced Filters</span>
        <ChevronDown size={14} className="text-admin-muted" />
      </div>

      <div className="flex items-center gap-2 p-1 bg-admin-bg border border-admin-border rounded-2xl">
        {['All', 'Active', 'Out of Stock', 'Featured'].map((tab) => (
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

      <button className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-admin-primary/10 to-transparent border border-admin-primary/30 rounded-2xl text-[10px] font-black text-admin-primary uppercase tracking-widest hover:scale-105 transition-all group">
         <Sparkles size={14} className="group-hover:animate-spin" />
         AI Suggestions
      </button>
    </div>
  );
};

export default ProductFilters;
