import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, Plus, GitBranch, LayoutGrid, 
  Search, Filter, TrendingUp, Sparkles, 
  ChevronRight, MoreVertical, Edit3, Trash2,
  FolderTree, Image as ImageIcon
} from 'lucide-react';

import CategoryStats from './CategoryStats';
import CategoryTree from './CategoryTree';
import AddCategory from './AddCategory';
import Collections from './Collections';

const Categories = () => {
  const [activeView, setActiveView] = useState('tree'); // 'tree' or 'collections'
  const [showAddCategory, setShowAddCategory] = useState(false);

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-admin-text tracking-tight">Organization Engine</h1>
          <p className="text-admin-muted font-bold mt-1 uppercase text-xs tracking-widest">Intelligent Taxonomy & Discovery Infrastructure</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowAddCategory(true)}
            className="flex items-center gap-2 px-6 py-3 bg-admin-primary text-admin-text rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-admin-primary/20 hover:scale-105 transition-all"
          >
            <Plus size={18} />
            Initialize Category
          </button>
          <div className="flex items-center gap-1 p-1 bg-admin-card border border-admin-border rounded-2xl">
            <button 
              onClick={() => setActiveView('tree')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'tree' ? 'bg-admin-primary text-admin-text shadow-lg' : 'text-admin-muted hover:text-admin-text'}`}
            >
              <FolderTree size={16} />
              Taxonomy Tree
            </button>
            <button 
              onClick={() => setActiveView('collections')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'collections' ? 'bg-admin-primary text-admin-text shadow-lg' : 'text-admin-muted hover:text-admin-text'}`}
            >
              <LayoutGrid size={16} />
              Collections
            </button>
          </div>
        </div>
      </div>

      {/* Category Statistics */}
      <CategoryStats />

      {/* Main Control View */}
      <div className="admin-card space-y-8 bg-admin-card/50 backdrop-blur-3xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-admin-border pb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-admin-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search taxonomies or sub-layers..." 
              className="w-full bg-admin-bg border border-admin-border rounded-2xl pl-12 pr-4 py-3.5 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold placeholder:font-normal"
            />
          </div>
          <div className="flex items-center gap-3">
             <div className="p-4 rounded-2xl bg-admin-primary/5 border border-admin-primary/20 flex items-center gap-3 group cursor-pointer hover:bg-admin-primary/10 transition-all">
                <Sparkles size={18} className="text-admin-primary group-hover:rotate-180 transition-transform duration-500" />
                <span className="text-[10px] font-black text-admin-primary uppercase tracking-widest">AI Categorization Suggestions</span>
             </div>
          </div>
        </div>

        <motion.div
          key={activeView}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeView === 'tree' ? <CategoryTree /> : <Collections />}
        </motion.div>
      </div>

      {/* Add Category Drawer Overlay */}
      <AnimatePresence>
        {showAddCategory && (
          <div className="fixed inset-0 z-[100] flex items-center justify-end">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowAddCategory(false)}
               className="absolute inset-0 bg-admin-text/20 backdrop-blur-sm"
             />
             <motion.div 
               initial={{ x: '100%' }}
               animate={{ x: 0 }}
               exit={{ x: '100%' }}
               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className="relative w-full max-w-3xl h-screen bg-admin-bg border-l border-admin-border shadow-2xl overflow-y-auto no-scrollbar"
             >
               <AddCategory onClose={() => setShowAddCategory(false)} />
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Categories;
