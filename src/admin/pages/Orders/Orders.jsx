import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, List, LayoutGrid, Search, 
  Filter, Download, TrendingUp, Sparkles, 
  ChevronRight, MoreVertical, Eye, Truck,
  CreditCard, Package, Clock
} from 'lucide-react';

import OrderStats from './OrderStats';
import OrderPipelineBoard from './OrderPipelineBoard';
import OrdersTable from './OrdersTable';
import OrderDetailsDrawer from './OrderDetailsDrawer';

const Orders = () => {
  const [activeView, setActiveView] = useState('pipeline'); // 'pipeline' or 'table'
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-admin-text tracking-tight">Order Pipeline</h1>
          <p className="text-admin-muted font-bold mt-1 uppercase text-xs tracking-widest">Real-Time Commerce Operations Control Center</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-admin-card border border-admin-border text-admin-text rounded-2xl font-black text-xs uppercase tracking-widest hover:border-admin-primary/30 transition-all">
            <Download size={18} />
            Export Orders
          </button>
          <div className="flex items-center gap-1 p-1 bg-admin-card border border-admin-border rounded-2xl">
            <button 
              onClick={() => setActiveView('pipeline')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'pipeline' ? 'bg-admin-primary text-admin-text shadow-lg' : 'text-admin-muted hover:text-admin-text'}`}
            >
              <LayoutGrid size={16} />
              Live Pipeline
            </button>
            <button 
              onClick={() => setActiveView('table')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeView === 'table' ? 'bg-admin-primary text-admin-text shadow-lg' : 'text-admin-muted hover:text-admin-text'}`}
            >
              <List size={16} />
              Full Archive
            </button>
          </div>
        </div>
      </div>

      {/* Order Statistics */}
      <OrderStats />

      {/* Main Control View */}
      <div className="admin-card space-y-8 bg-admin-card/50 backdrop-blur-3xl border-none p-0 overflow-hidden">
        <div className="p-8 pb-0 flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-admin-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search by Order ID, Customer or Tracking..." 
              className="w-full bg-admin-bg border border-admin-border rounded-2xl pl-12 pr-4 py-3.5 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold placeholder:font-normal"
            />
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-4 py-3 bg-admin-bg border border-admin-border rounded-2xl text-[10px] font-black text-admin-text uppercase tracking-widest cursor-pointer hover:border-admin-primary/30 transition-all group">
                <Filter size={14} className="text-admin-primary group-hover:rotate-180 transition-transform" />
                Advanced Filters
             </div>
             <button className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-admin-primary/10 to-transparent border border-admin-primary/20 rounded-2xl text-[10px] font-black text-admin-primary uppercase tracking-widest hover:scale-105 transition-all">
                <Sparkles size={14} />
                AI Logistics Insight
             </button>
          </div>
        </div>

        <div className={activeView === 'pipeline' ? 'pt-0' : 'p-8 pt-0'}>
          <motion.div
            key={activeView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeView === 'pipeline' ? (
              <OrderPipelineBoard onSelectOrder={setSelectedOrderId} />
            ) : (
              <OrdersTable onSelectOrder={setSelectedOrderId} />
            )}
          </motion.div>
        </div>
      </div>

      {/* Order Details Drawer Overlay */}
      <AnimatePresence>
        {selectedOrderId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-end">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setSelectedOrderId(null)}
               className="absolute inset-0 bg-admin-text/20 backdrop-blur-sm"
             />
             <motion.div 
               initial={{ x: '100%' }}
               animate={{ x: 0 }}
               exit={{ x: '100%' }}
               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className="relative w-full max-w-xl h-screen bg-admin-bg border-l border-admin-border shadow-2xl overflow-y-auto no-scrollbar"
             >
               <OrderDetailsDrawer 
                 orderId={selectedOrderId} 
                 onClose={() => setSelectedOrderId(null)} 
               />
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Orders;
