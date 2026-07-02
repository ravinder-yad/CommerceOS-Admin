import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users as UsersIcon, UserPlus, UserCheck, 
  ShieldAlert, ShieldCheck, Search, Filter, 
  Download, Plus, MoreHorizontal 
} from 'lucide-react';

import UsersOverview from './UsersOverview';
import UsersTable from './UsersTable';
import UserFilters from './UserFilters';
import UserDrawer from './UserDrawer';

const Users = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setIsDrawerOpen(true);
  };

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-admin-text tracking-tight">Identity Center</h1>
          <p className="text-admin-muted font-bold mt-1 uppercase text-xs tracking-widest">Intelligent User & Access Management</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-admin-primary text-admin-text rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-admin-primary/20 hover:scale-105 transition-all">
            <UserPlus size={18} />
            Add New User
          </button>
          <button className="p-3 bg-admin-card border border-admin-border rounded-2xl text-admin-muted hover:text-admin-text transition-all">
            <Download size={20} />
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <UsersOverview />

      {/* Main Control Section */}
      <div className="admin-card space-y-8 bg-admin-card/50 backdrop-blur-3xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-admin-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search by name, email or store..." 
              className="w-full bg-admin-bg border border-admin-border rounded-2xl pl-12 pr-4 py-3.5 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all"
            />
          </div>
          <UserFilters />
        </div>

        <UsersTable onUserClick={handleUserClick} />
      </div>

      {/* User Detail Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <UserDrawer 
            user={selectedUser} 
            onClose={() => setIsDrawerOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Users;
