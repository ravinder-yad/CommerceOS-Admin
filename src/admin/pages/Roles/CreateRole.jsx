import React from 'react';
import { motion } from 'framer-motion';
import { X, Shield, Save, Info } from 'lucide-react';

const CreateRole = ({ onClose }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between border-b border-admin-border pb-6">
        <div>
          <h2 className="text-xl font-black text-admin-text uppercase tracking-tight">Create Custom Role</h2>
          <p className="text-xs text-admin-muted font-bold uppercase tracking-widest mt-1">Define new access levels & permissions</p>
        </div>
        <button 
          onClick={onClose}
          className="p-3 bg-admin-bg border border-admin-border rounded-2xl text-admin-muted hover:text-admin-text transition-all"
        >
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Form Section */}
        <div className="space-y-6">
           <div className="space-y-2">
             <label className="text-[10px] font-black text-admin-muted uppercase tracking-[2px]">Role Identity Name</label>
             <input 
               type="text" 
               placeholder="e.g. WAREHOUSE_MANAGER" 
               className="w-full bg-admin-bg border border-admin-border rounded-2xl px-6 py-4 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-black placeholder:font-normal"
             />
           </div>

           <div className="space-y-2">
             <label className="text-[10px] font-black text-admin-muted uppercase tracking-[2px]">Governance Description</label>
             <textarea 
               placeholder="Define the purpose and scope of this role..." 
               rows={4}
               className="w-full bg-admin-bg border border-admin-border rounded-2xl px-6 py-4 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold no-scrollbar resize-none"
             />
           </div>

           <div className="p-6 rounded-[24px] bg-blue-500/5 border border-blue-500/20 flex gap-4">
              <Info className="text-blue-500 shrink-0" size={20} />
              <p className="text-[10px] font-bold text-blue-200 uppercase leading-relaxed italic">
                Tip: Custom roles are audited by AI every 24 hours to ensure they don't violate global platform security policies.
              </p>
           </div>
        </div>

        {/* Permissions Selection (Mock) */}
        <div className="space-y-6">
           <label className="text-[10px] font-black text-admin-muted uppercase tracking-[2px]">Assign Capabilities</label>
           <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto no-scrollbar pr-2">
              {[
                'View Global Analytics', 'Manage User Identity', 'Access Financial Reports',
                'Edit Product Catalog', 'Override AI Predictions', 'System Configuration',
                'Process Refunds', 'View Audit Logs', 'Manage IP Whitelist'
              ].map((perm, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-admin-bg border border-admin-border hover:border-admin-primary/30 transition-all cursor-pointer group">
                   <span className="text-xs font-bold text-admin-muted group-hover:text-admin-text transition-colors">{perm}</span>
                   <div className="w-5 h-5 rounded-md border-2 border-admin-border group-hover:border-admin-primary transition-all" />
                </div>
              ))}
           </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 border-t border-admin-border pt-8">
        <button 
          onClick={onClose}
          className="px-8 py-4 bg-transparent text-admin-muted text-xs font-black uppercase tracking-widest hover:text-admin-text transition-all"
        >
          Discard
        </button>
        <button className="flex items-center gap-2 px-10 py-4 bg-admin-primary text-admin-text rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-admin-primary/20 hover:scale-105 transition-all">
          <Save size={18} />
          Finalize Role
        </button>
      </div>
    </div>
  );
};

export default CreateRole;
