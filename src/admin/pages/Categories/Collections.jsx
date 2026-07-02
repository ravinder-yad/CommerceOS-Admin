import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Star, LayoutGrid } from 'lucide-react';

const collections = [
  { name: 'Summer Minimalism', items: 124, trending: true, image: 'https://api.dicebear.com/7.x/initials/svg?seed=SM' },
  { name: 'Workspace Excellence', items: 86, trending: false, image: 'https://api.dicebear.com/7.x/initials/svg?seed=WE' },
  { name: 'Luxury Living', items: 45, trending: true, image: 'https://api.dicebear.com/7.x/initials/svg?seed=LL' },
  { name: 'Future Tech', items: 230, trending: true, image: 'https://api.dicebear.com/7.x/initials/svg?seed=FT' },
];

const Collections = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {collections.map((col, idx) => (
        <div key={idx} className="admin-card group p-0 overflow-hidden bg-admin-card border-none hover:-translate-y-2 transition-all duration-500 shadow-xl">
          <div className="aspect-video bg-admin-bg relative overflow-hidden">
            <img 
              src={col.image} 
              alt={col.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"
            />
            {col.trending && (
              <div className="absolute top-4 left-4">
                <div className="flex items-center gap-1.5 px-3 py-1 bg-admin-primary/20 backdrop-blur-md text-admin-primary text-[8px] font-black uppercase rounded-lg border border-admin-primary/30">
                  <Sparkles size={10} />
                  AI Trending
                </div>
              </div>
            )}
          </div>
          <div className="p-6 space-y-2">
            <h4 className="text-sm font-black text-admin-text leading-tight uppercase tracking-tight">{col.name}</h4>
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-admin-muted">
                 <LayoutGrid size={12} />
                 <span className="text-[10px] font-black uppercase">{col.items} Products</span>
              </div>
              <button className="text-[10px] font-black text-admin-primary uppercase tracking-widest hover:underline">Manage</button>
            </div>
          </div>
        </div>
      ))}

      <button className="admin-card border-2 border-dashed border-admin-border flex flex-col items-center justify-center p-12 hover:border-admin-primary/50 transition-all group">
         <div className="w-12 h-12 rounded-full bg-admin-card flex items-center justify-center text-admin-muted group-hover:text-admin-primary mb-4 transition-all">
            <Plus size={24} />
         </div>
         <span className="text-[10px] font-black text-admin-muted uppercase tracking-widest">New Collection</span>
      </button>
    </div>
  );
};

const Plus = ({ size }) => <span>+</span>; // Fallback

export default Collections;
