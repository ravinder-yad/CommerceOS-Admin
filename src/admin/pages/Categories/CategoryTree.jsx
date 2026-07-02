import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, Folder, FileText, Plus, 
  Settings, Trash2, Edit3, GripVertical,
  Layers, Package
} from 'lucide-react';

const mockTree = [
  {
    id: 1, name: 'Furniture', products: 420,
    sub: [
      { id: 11, name: 'Chairs', products: 120 },
      { id: 12, name: 'Tables', products: 85 },
      { id: 13, name: 'Sofas', products: 215 },
    ]
  },
  {
    id: 2, name: 'Electronics', products: 840,
    sub: [
      { id: 21, name: 'Phones', products: 450 },
      { id: 22, name: 'Laptops', products: 280 },
      { id: 23, name: 'Accessories', products: 110 },
    ]
  },
  {
    id: 3, name: 'Decor', products: 230,
    sub: [
      { id: 31, name: 'Vases', products: 45 },
      { id: 32, name: 'Wall Art', products: 185 },
    ]
  }
];

const CategoryTree = () => {
  return (
    <div className="space-y-6">
      {mockTree.map((cat) => (
        <TreeNode key={cat.id} node={cat} />
      ))}
    </div>
  );
};

const TreeNode = ({ node }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-3">
      {/* Parent Row */}
      <div className={`admin-card flex items-center justify-between p-4 bg-admin-bg/50 border-admin-border hover:border-admin-primary/30 transition-all group ${isOpen ? 'ring-1 ring-admin-primary/20' : ''}`}>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`w-8 h-8 rounded-lg bg-admin-card flex items-center justify-center text-admin-muted hover:text-admin-text transition-all ${isOpen ? 'rotate-90 text-admin-primary' : ''}`}
          >
            <ChevronRight size={16} />
          </button>
          <div className="w-10 h-10 rounded-xl bg-admin-primary/10 flex items-center justify-center text-admin-primary">
             <Layers size={18} />
          </div>
          <div>
            <h4 className="text-sm font-black text-admin-text group-hover:text-admin-primary transition-colors uppercase tracking-tight">{node.name}</h4>
            <p className="text-[10px] font-bold text-admin-muted uppercase tracking-widest">{node.products} Integrated Products</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
           <button className="p-2 text-admin-muted hover:text-admin-text transition-colors"><Plus size={16}/></button>
           <button className="p-2 text-admin-muted hover:text-admin-primary transition-colors"><Edit3 size={16}/></button>
           <button className="p-2 text-admin-muted hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
           <div className="w-px h-4 bg-admin-border mx-2" />
           <button className="cursor-grab active:cursor-grabbing text-admin-muted"><GripVertical size={16}/></button>
        </div>
      </div>

      {/* Sub-layers */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="pl-12 space-y-3 overflow-hidden"
          >
            {node.sub.map((sub) => (
              <div key={sub.id} className="flex items-center justify-between p-4 rounded-2xl bg-admin-card border border-admin-border/50 hover:border-admin-primary/20 transition-all group">
                <div className="flex items-center gap-3">
                   <div className="w-1 h-1 rounded-full bg-admin-primary/50" />
                   <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-admin-muted">
                      <Package size={14} />
                   </div>
                   <span className="text-xs font-bold text-admin-text uppercase tracking-wider">{sub.name}</span>
                   <span className="text-[10px] font-black text-admin-muted uppercase ml-2 bg-white/5 px-2 py-0.5 rounded-md">{sub.products}</span>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-1.5 text-admin-muted hover:text-admin-primary transition-colors"><Edit3 size={14}/></button>
                   <button className="p-1.5 text-admin-muted hover:text-red-500 transition-colors"><Trash2 size={14}/></button>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoryTree;
