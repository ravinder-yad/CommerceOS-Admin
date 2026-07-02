import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Store, UserCheck, TrendingUp, AlertCircle, 
  Search, Filter, ExternalLink, MoreVertical,
  Star, Package, DollarSign, ShieldCheck
} from 'lucide-react';

const mockSellers = [
  { id: 1, storeName: 'Zenith Decor', owner: 'Ravindra Yadav', email: 'ravindra@zenith.com', status: 'Verified', products: 124, revenue: '₹4,20,000', rating: 4.8, joined: '12 May 2026' },
  { id: 2, storeName: 'Aura Minimalist', owner: 'Sanjana Singh', email: 'sanjana@aura.com', status: 'Pending', products: 12, revenue: '₹0', rating: 0, joined: '15 May 2026' },
  { id: 3, storeName: 'Vintage Vibe', owner: 'Vikram Mehta', email: 'vikram@vintage.in', status: 'Verified', products: 86, revenue: '₹1,15,000', rating: 4.5, joined: '10 Mar 2026' },
  { id: 4, storeName: 'Urban Oasis', owner: 'Ananya Iyer', email: 'ananya@urban.com', status: 'Suspended', products: 45, revenue: '₹55,000', rating: 3.2, joined: '01 Feb 2026' },
];

const Sellers = () => {
  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-admin-text tracking-tight">Merchant Central</h1>
          <p className="text-admin-muted font-bold mt-1 uppercase text-xs tracking-widest">Manage platform sellers & store performance</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-admin-primary text-admin-text rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-admin-primary/20 hover:scale-105 transition-all">
            <UserCheck size={18} />
            Verify New Seller
          </button>
        </div>
      </div>

      {/* Seller Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard label="Total Sellers" value="1,942" icon={Store} color="text-blue-500" />
        <StatCard label="Verified Stores" value="1,480" icon={ShieldCheck} color="text-green-500" />
        <StatCard label="Pending Approval" value="12" icon={AlertCircle} color="text-yellow-500" />
        <StatCard label="Total Merchant GMV" value="₹24.8M" icon={TrendingUp} color="text-admin-primary" />
      </div>

      {/* Sellers List */}
      <div className="admin-card bg-admin-card/50 backdrop-blur-3xl overflow-hidden">
        <div className="flex items-center justify-between mb-8 p-2">
           <div className="relative max-w-md w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-admin-muted" size={18} />
              <input 
                type="text" 
                placeholder="Search merchants or stores..." 
                className="w-full bg-admin-bg border border-admin-border rounded-2xl pl-12 pr-4 py-3.5 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all"
              />
           </div>
           <button className="flex items-center gap-2 px-4 py-3 bg-admin-bg border border-admin-border rounded-2xl text-xs font-bold text-admin-text hover:text-admin-primary transition-all">
              <Filter size={18} />
              Advanced Filters
           </button>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-separate border-spacing-y-4">
            <thead>
              <tr className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">
                <th className="px-6 py-2">Merchant Store</th>
                <th className="px-6 py-2">Catalog</th>
                <th className="px-6 py-2">Performance</th>
                <th className="px-6 py-2">Status</th>
                <th className="px-6 py-2">Joined Date</th>
                <th className="px-6 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockSellers.map((seller) => (
                <tr key={seller.id} className="group bg-admin-bg/50 hover:bg-admin-hover transition-all duration-300 cursor-pointer">
                  <td className="px-6 py-4 rounded-l-[24px]">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-admin-card border border-admin-border flex items-center justify-center text-admin-primary group-hover:border-admin-primary/50 transition-all">
                        <Store size={24} />
                      </div>
                      <div>
                        <p className="text-sm font-black text-admin-text group-hover:text-admin-primary transition-colors">{seller.storeName}</p>
                        <p className="text-[10px] font-bold text-admin-muted uppercase">{seller.owner}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-admin-muted">
                      <Package size={14} />
                      <span className="text-xs font-black text-admin-text">{seller.products}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider">SKUs</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1 text-xs font-black text-admin-text">
                        <DollarSign size={12} className="text-green-500" />
                        {seller.revenue}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-admin-primary uppercase">
                        <Star size={10} fill="currentColor" />
                        {seller.rating} / 5.0
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                      seller.status === 'Verified' ? 'bg-green-500/10 text-green-500' :
                      seller.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500' :
                      'bg-red-500/10 text-red-500'
                    }`}>
                      {seller.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[10px] font-black text-admin-muted uppercase">
                    {seller.joined}
                  </td>
                  <td className="px-6 py-4 rounded-r-[24px] text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button className="p-2 text-admin-muted hover:text-admin-primary transition-colors">
                         <ExternalLink size={18} />
                       </button>
                       <button className="p-2 text-admin-muted hover:text-admin-text transition-colors">
                         <MoreVertical size={18} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="admin-card group hover:-translate-y-1 transition-all">
    <div className="flex items-center justify-between mb-4">
       <div className={`p-3 rounded-xl bg-admin-bg border border-admin-border ${color}`}>
         <Icon size={20} />
       </div>
    </div>
    <p className="text-[10px] font-black text-admin-muted uppercase tracking-widest">{label}</p>
    <h3 className="text-2xl font-black text-admin-text mt-1 tracking-tighter">{value}</h3>
  </div>
);

export default Sellers;
