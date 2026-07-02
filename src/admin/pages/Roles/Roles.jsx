import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, ShieldAlert, Users, Plus, 
  Settings, Lock, Activity, Sparkles, 
  ChevronRight, Info, CheckCircle2, XCircle
} from 'lucide-react';

import RolesOverview from './RolesOverview';
import PermissionsMatrix from './PermissionsMatrix';
import CreateRole from './CreateRole';

const Roles = () => {
  const [activeView, setActiveView] = useState('matrix');

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-admin-text tracking-tight">Identity Governance</h1>
          <p className="text-admin-muted font-bold mt-1 uppercase text-xs tracking-widest">Enterprise Role-Based Access Control System</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveView('create')}
            className="flex items-center gap-2 px-6 py-3 bg-admin-primary text-admin-text rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-admin-primary/20 hover:scale-105 transition-all"
          >
            <Plus size={18} />
            Create Custom Role
          </button>
          <button className="p-3 bg-admin-card border border-admin-border rounded-2xl text-admin-muted hover:text-admin-text transition-all">
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* Roles Overview Cards */}
      <RolesOverview />

      {/* Main Matrix / Control Section */}
      <div className="admin-card space-y-8">
        <div className="flex items-center gap-2 p-1 bg-admin-bg rounded-2xl border border-admin-border w-fit">
          <button 
            onClick={() => setActiveView('matrix')}
            className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeView === 'matrix' ? 'bg-admin-primary text-admin-text shadow-lg' : 'text-admin-muted hover:text-admin-text'
            }`}
          >
            Permissions Matrix
          </button>
          <button 
            onClick={() => setActiveView('logs')}
            className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              activeView === 'logs' ? 'bg-admin-primary text-admin-text shadow-lg' : 'text-admin-muted hover:text-admin-text'
            }`}
          >
            Security Logs
          </button>
        </div>

        <motion.div
          key={activeView}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeView === 'matrix' && <PermissionsMatrix />}
          {activeView === 'create' && <CreateRole onClose={() => setActiveView('matrix')} />}
          {activeView === 'logs' && (
            <div className="p-10 text-center border-2 border-dashed border-admin-border rounded-3xl">
              <Activity className="mx-auto text-admin-muted mb-4" size={48} />
              <h3 className="text-admin-text font-black uppercase tracking-widest">Security Log Stream</h3>
              <p className="text-admin-muted text-xs font-bold mt-2">Initializing live monitoring feed...</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* AI Suggestions Footer */}
      <div className="admin-card bg-gradient-to-r from-admin-primary/10 to-transparent border-admin-primary/20">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-admin-primary flex items-center justify-center text-admin-text shrink-0">
               <Sparkles size={24} />
            </div>
            <div>
               <h4 className="text-sm font-black text-admin-text uppercase tracking-tight">AI Governance Suggestion</h4>
               <p className="text-[10px] font-bold text-admin-muted uppercase mt-1 tracking-wider leading-relaxed">
                  AI predicts 12 unused permissions in the "Moderator" role. Optimization recommended to reduce attack surface.
               </p>
            </div>
            <button className="ml-auto px-4 py-2 bg-admin-primary/20 text-admin-primary rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-admin-primary hover:text-admin-text transition-all">
               Run Audit
            </button>
         </div>
      </div>
    </div>
  );
};

export default Roles;
