import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, Filter, Calendar, 
  TrendingUp, Sparkles, PieChart, 
  BarChart4, Users, ShoppingBag 
} from 'lucide-react';

import AnalyticsOverview from './AnalyticsOverview';
import RevenueChart from './RevenueChart';
import SalesChart from './SalesChart';
import TrafficChart from './TrafficChart';
import CustomerAnalytics from './CustomerAnalytics';
import SellerAnalytics from './SellerAnalytics';
import AIAnalytics from './AIAnalytics';
import ExportReports from './ExportReports';
import Filters from './Filters';

const Analytics = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart4 },
    { id: 'revenue', label: 'Revenue', icon: TrendingUp },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'sellers', label: 'Sellers', icon: ShoppingBag },
    { id: 'ai', label: 'AI Insights', icon: Sparkles },
  ];

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-admin-text tracking-tight">Intelligence Hub</h1>
          <p className="text-admin-muted font-bold mt-1 uppercase text-xs tracking-widest">Advanced AI-powered commerce analytics</p>
        </div>
        <div className="flex items-center gap-4">
          <Filters />
          <ExportReports />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 p-1 bg-admin-card rounded-2xl border border-admin-border w-fit overflow-x-auto no-scrollbar max-w-full">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 px-6 py-3 rounded-xl text-sm font-black transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-admin-primary text-admin-text shadow-lg shadow-admin-primary/20' 
                : 'text-admin-muted hover:text-admin-text hover:bg-admin-hover'
            }`}
          >
            <tab.icon size={18} />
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
        {activeTab === 'overview' && (
          <div className="space-y-10">
            <AnalyticsOverview />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <RevenueChart />
              <SalesChart />
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <TrafficChart />
              </div>
              <AIAnalytics />
            </div>
          </div>
        )}
        {activeTab === 'revenue' && <RevenueChart fullWidth />}
        {activeTab === 'customers' && <CustomerAnalytics />}
        {activeTab === 'sellers' && <SellerAnalytics />}
        {activeTab === 'ai' && <AIAnalytics fullView />}
      </motion.div>
    </div>
  );
};

export default Analytics;
