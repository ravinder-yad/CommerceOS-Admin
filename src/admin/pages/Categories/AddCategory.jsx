import React from 'react';
import { 
  X, Sparkles, Save, Image as ImageIcon, 
  Globe, Info, Plus, ChevronRight, Layers,
  Layout, Monitor, Smartphone, Star
} from 'lucide-react';

const AddCategory = ({ onClose }) => {
  return (
    <div className="p-10 space-y-10 min-h-screen pb-32 relative">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-admin-border pb-8">
        <div>
          <h2 className="text-3xl font-black text-admin-text tracking-tight uppercase">Initialize Taxonomy</h2>
          <p className="text-[10px] font-black text-admin-primary uppercase tracking-[3px] mt-1">Discovery Infrastructure Pipeline</p>
        </div>
        <button 
          onClick={onClose}
          className="w-12 h-12 rounded-full bg-admin-bg border border-admin-border flex items-center justify-center text-admin-muted hover:text-admin-text transition-all hover:rotate-90"
        >
          <X size={24} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Form Area */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* Identity Section */}
          <section className="space-y-6">
            <h3 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px] flex items-center gap-2">
               <Layers size={14} className="text-admin-primary" />
               Category Identity
            </h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest ml-1">Taxonomy Primary Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Minimalist Home Decor..." 
                  className="w-full bg-admin-card border border-admin-border rounded-2xl px-6 py-4 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold placeholder:font-normal"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest ml-1">Discovery Narrative</label>
                <textarea 
                  rows={4}
                  placeholder="Describe how users will discover products in this category..." 
                  className="w-full bg-admin-card border border-admin-border rounded-2xl px-6 py-4 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold no-scrollbar resize-none"
                />
              </div>
            </div>
          </section>

          {/* AI Generation Hook */}
          <div className="p-8 rounded-[32px] bg-gradient-to-br from-admin-primary/10 to-transparent border border-admin-primary/20 flex flex-col md:flex-row items-center gap-6 group">
             <div className="w-16 h-16 rounded-[24px] bg-admin-primary flex items-center justify-center text-admin-text shrink-0 shadow-xl shadow-admin-primary/20 group-hover:scale-110 transition-transform">
                <Sparkles size={32} />
             </div>
             <div className="flex-1">
                <h4 className="text-sm font-black text-admin-text uppercase tracking-tight">AI Discovery Pipeline</h4>
                <p className="text-[10px] font-bold text-admin-muted uppercase mt-1 leading-relaxed">
                  Generate SEO tags, subcategory suggestions, and trending keywords for this taxonomy.
                </p>
             </div>
             <button className="px-6 py-3 bg-white/5 border border-admin-primary/30 text-admin-primary rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-admin-primary hover:text-admin-text transition-all shrink-0">
                Optimize Discovery
             </button>
          </div>

          {/* Configuration */}
          <section className="space-y-6">
             <h3 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px] flex items-center gap-2">
               <Layout size={14} className="text-admin-primary" />
               Frontend Configuration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="p-6 rounded-[24px] bg-admin-card border border-admin-border flex items-center justify-between group cursor-pointer hover:border-admin-primary/30 transition-all">
                  <div className="flex items-center gap-3">
                     <Star size={18} className="text-admin-primary" />
                     <span className="text-xs font-black text-admin-text uppercase tracking-tight">Featured Category</span>
                  </div>
                  <div className="w-10 h-5 bg-admin-bg rounded-full relative p-1 border border-admin-border">
                     <div className="w-3 h-3 bg-admin-muted rounded-full" />
                  </div>
               </div>
               <div className="p-6 rounded-[24px] bg-admin-card border border-admin-border flex items-center justify-between group cursor-pointer hover:border-admin-primary/30 transition-all">
                  <div className="flex items-center gap-3">
                     <TrendingUp size={18} className="text-green-500" />
                     <span className="text-xs font-black text-admin-text uppercase tracking-tight">Trending Labels</span>
                  </div>
                  <div className="w-10 h-5 bg-admin-bg rounded-full relative p-1 border border-admin-border">
                     <div className="w-3 h-3 bg-admin-muted rounded-full" />
                  </div>
               </div>
            </div>
          </section>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-10">
           {/* Visual Assets */}
           <section className="space-y-6">
              <h3 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">Visual Assets</h3>
              <div className="aspect-video rounded-[32px] border-2 border-dashed border-admin-border flex flex-col items-center justify-center p-8 text-center hover:border-admin-primary/50 transition-all cursor-pointer group">
                 <div className="w-12 h-12 rounded-full bg-admin-card flex items-center justify-center text-admin-muted mb-4 group-hover:text-admin-primary transition-colors">
                    <ImageIcon size={24} />
                 </div>
                 <p className="text-[10px] font-black text-admin-text uppercase tracking-widest">Upload Banner</p>
                 <p className="text-[8px] font-bold text-admin-muted uppercase mt-2">Cinematic 16:9 Aspect Ratio</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="aspect-square rounded-3xl border-2 border-dashed border-admin-border flex flex-col items-center justify-center p-4 text-center hover:border-admin-primary/50 transition-all cursor-pointer group">
                    <ImageIcon size={18} className="text-admin-muted mb-2 group-hover:text-admin-primary transition-colors" />
                    <span className="text-[8px] font-black text-admin-text uppercase tracking-widest">Icon</span>
                 </div>
                 <div className="aspect-square rounded-3xl border-2 border-dashed border-admin-border flex flex-col items-center justify-center p-4 text-center hover:border-admin-primary/50 transition-all cursor-pointer group">
                    <ImageIcon size={18} className="text-admin-muted mb-2 group-hover:text-admin-primary transition-colors" />
                    <span className="text-[8px] font-black text-admin-text uppercase tracking-widest">Thumb</span>
                 </div>
              </div>
           </section>

           {/* Global SEO */}
           <section className="space-y-6">
              <h3 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">Global SEO</h3>
              <div className="p-6 rounded-[24px] bg-admin-card border border-admin-border space-y-4">
                 <div className="flex items-center gap-2">
                    <Globe size={14} className="text-admin-primary" />
                    <span className="text-[10px] font-black text-admin-text uppercase tracking-widest">Public Indexing</span>
                 </div>
                 <p className="text-[10px] font-bold text-admin-muted uppercase leading-relaxed">
                    Auto-generating meta descriptions and discovery keywords for search engines.
                 </p>
              </div>
           </section>
        </div>
      </div>

      {/* Floating Footer Actions */}
      <div className="fixed bottom-10 right-10 left-auto z-[110] flex items-center gap-4 animate-in fade-in slide-in-from-right-10 duration-700">
         <button 
           onClick={onClose}
           className="px-10 py-5 bg-admin-card border border-admin-border text-admin-muted rounded-[24px] text-xs font-black uppercase tracking-[3px] hover:text-admin-text hover:bg-admin-card transition-all"
         >
           Discard Changes
         </button>
         <button className="flex items-center gap-3 px-12 py-5 bg-admin-primary text-admin-text rounded-[24px] text-xs font-black uppercase tracking-[3px] shadow-2xl shadow-admin-primary/40 hover:scale-105 transition-all active:scale-95">
           <Save size={20} />
           Deploy Taxonomy
         </button>
      </div>
    </div>
  );
};

export default AddCategory;
