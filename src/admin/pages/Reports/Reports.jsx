import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, Plus, Download, Clock, 
  Calendar, PieChart, TrendingUp, Users, 
  Store, Sparkles, Activity, ShoppingBag
} from 'lucide-react';

import ReportsOverview from './ReportsOverview';
import GenerateReport from './GenerateReport';
import RevenueReports from './RevenueReports';
import SalesReports from './SalesReports';
import CustomerReports from './CustomerReports';
import SellerReports from './SellerReports';
import AIReports from './AIReports';
import ExportReports from './ExportReports';
import ScheduledReports from './ScheduledReports';
import ActivityLogs from './ActivityLogs';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'generate', label: 'Generate', icon: Plus },
    { id: 'revenue', label: 'Revenue', icon: TrendingUp },
    { id: 'sales', label: 'Sales', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'sellers', label: 'Sellers', icon: Store },
    { id: 'ai', label: 'AI Reports', icon: Sparkles },
    { id: 'scheduled', label: 'Scheduled', icon: Clock },
    { id: 'logs', label: 'Activity Logs', icon: Activity },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="relative overflow-hidden p-10 rounded-[40px] bg-gradient-to-br from-[#111111] to-[#0B0F19] border border-white/5">
        <div className="relative z-10">
          <h1 className="text-5xl font-black text-admin-text tracking-tight leading-tight">
            Commerce Intelligence <span className="text-admin-primary">Reports</span>
          </h1>
          <p className="text-admin-muted font-bold mt-4 max-w-2xl leading-relaxed">
            Generate intelligent reports, monitor platform performance, and export business insights effortlessly with our AI-powered enterprise reporting system.
          </p>
          <div className="flex items-center gap-4 mt-10">
            <button 
              onClick={() => setActiveTab('generate')}
              className="px-8 py-4 bg-admin-primary text-admin-text rounded-2xl font-black text-sm uppercase tracking-[2px] shadow-lg shadow-admin-primary/20 hover:scale-105 transition-all"
            >
              Generate Report
            </button>
            <button className="px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 text-admin-text rounded-2xl font-black text-sm uppercase tracking-[2px] hover:bg-white/10 transition-all">
              Export All Data
            </button>
          </div>
        </div>
        <div className="absolute top-1/2 right-[-10%] -translate-y-1/2 w-96 h-96 bg-admin-primary/20 rounded-full blur-[120px] opacity-50" />
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 p-1 bg-admin-card rounded-2xl border border-admin-border w-full overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 px-6 py-4 rounded-xl text-xs font-black transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-admin-primary text-admin-text shadow-lg shadow-admin-primary/20' 
                : 'text-admin-muted hover:text-admin-text hover:bg-admin-hover'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {activeTab === 'overview' && <ReportsOverview />}
        {activeTab === 'generate' && <GenerateReport />}
        {activeTab === 'revenue' && <RevenueReports />}
        {activeTab === 'sales' && <SalesReports />}
        {activeTab === 'customers' && <CustomerReports />}
        {activeTab === 'sellers' && <SellerReports />}
        {activeTab === 'ai' && <AIReports />}
        {activeTab === 'scheduled' && <ScheduledReports />}
        {activeTab === 'logs' && <ActivityLogs />}
      </motion.div>
    </div>
  );
};

export default Reports;
