import React from 'react';
import { motion } from 'framer-motion';
import { 
  X, Mail, Phone, MapPin, 
  ShoppingBag, Heart, Shield, 
  Trash2, Ban, UserCheck, Activity,
  Globe, Fingerprint, Calendar
} from 'lucide-react';

const UserDrawer = ({ user, onClose }) => {
  if (!user) return null;

  return (
    <>
      {/* Background Overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-admin-text/20 backdrop-blur-sm z-[60]"
      />

      {/* Side Drawer */}
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 right-0 h-screen w-full max-w-[480px] bg-admin-card border-l border-admin-border z-[70] flex flex-col shadow-2xl shadow-black/50"
      >
        {/* Header */}
        <div className="p-8 border-b border-admin-border flex items-center justify-between bg-gradient-to-br from-[#1F2430] to-transparent">
          <div className="flex items-center gap-4">
             <div className="w-16 h-16 rounded-[24px] border-2 border-admin-primary p-1">
               <img src={user.avatar} alt={user.name} className="w-full h-full rounded-[20px] object-cover" />
             </div>
             <div>
               <h3 className="text-xl font-black text-admin-text tracking-tight">{user.name}</h3>
               <p className="text-[10px] font-black text-admin-primary uppercase tracking-[3px] mt-1">{user.role}</p>
             </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-admin-bg flex items-center justify-center text-admin-muted hover:text-admin-text transition-all border border-admin-border"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-8 space-y-10">
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-admin-bg border border-admin-border">
              <div className="flex items-center gap-2 mb-2">
                <ShoppingBag size={14} className="text-admin-primary" />
                <span className="text-[10px] font-black text-admin-muted uppercase">Total Orders</span>
              </div>
              <p className="text-xl font-black text-admin-text">{user.orders}</p>
            </div>
            <div className="p-4 rounded-2xl bg-admin-bg border border-admin-border">
              <div className="flex items-center gap-2 mb-2">
                <Heart size={14} className="text-red-500" />
                <span className="text-[10px] font-black text-admin-muted uppercase">Wishlist</span>
              </div>
              <p className="text-xl font-black text-admin-text">14</p>
            </div>
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px] border-b border-admin-border pb-4">Personal Intelligence</h4>
            <div className="grid gap-4">
              <DetailItem icon={Mail} label="Email Address" value={user.email} />
              <DetailItem icon={Phone} label="Phone Number" value="+91 98765 43210" />
              <DetailItem icon={MapPin} label="Base Location" value="Jaipur, India" />
              <DetailItem icon={Globe} label="Last IP Address" value="192.168.1.104" />
              <DetailItem icon={Calendar} label="Member Since" value={user.joined} />
            </div>
          </div>

          {/* Security & Risk (AI) */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px] border-b border-admin-border pb-4">Security Center</h4>
            <div className="p-6 rounded-[24px] bg-admin-primary/5 border border-admin-primary/20">
               <div className="flex items-center gap-3 mb-3">
                 <Shield className="text-admin-primary" size={18} />
                 <span className="text-xs font-black text-admin-text uppercase tracking-tight">AI Risk Assessment: Low</span>
               </div>
               <p className="text-[10px] font-bold text-admin-muted leading-relaxed uppercase">
                 No suspicious login attempts detected in the last 30 days. User behavior matches standard consumer patterns.
               </p>
            </div>
          </div>

          {/* Activity Logs */}
          <div className="space-y-4">
             <h4 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">Recent Activity</h4>
             <div className="space-y-3">
                <ActivityLogItem time="2 hours ago" action="Logged in from Chrome" />
                <ActivityLogItem time="Yesterday" action="Added Zenith Vase to cart" />
                <ActivityLogItem time="3 days ago" action="Updated profile image" />
             </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-8 border-t border-admin-border grid grid-cols-2 gap-4 bg-admin-bg/30">
          <button className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-admin-hover text-admin-text text-xs font-black uppercase tracking-widest border border-admin-border hover:bg-admin-border transition-all">
            <Ban size={16} className="text-red-500" />
            Block User
          </button>
          <button className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-admin-primary text-admin-text text-xs font-black uppercase tracking-widest shadow-lg shadow-admin-primary/20 hover:scale-105 transition-all">
            <UserCheck size={16} />
            Save Profile
          </button>
        </div>
      </motion.div>
    </>
  );
};

const DetailItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-4 p-4 rounded-2xl bg-admin-bg border border-admin-border/50">
    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-admin-muted shrink-0">
      <Icon size={18} />
    </div>
    <div>
      <p className="text-[10px] font-black text-admin-muted uppercase tracking-wider">{label}</p>
      <p className="text-sm font-bold text-admin-text">{value}</p>
    </div>
  </div>
);

const ActivityLogItem = ({ time, action }) => (
  <div className="flex items-center gap-3">
    <div className="w-1.5 h-1.5 rounded-full bg-admin-primary shadow-[0_0_8px_#F59E0B]" />
    <span className="text-[10px] font-black text-admin-text uppercase tracking-tight">{action}</span>
    <span className="text-[10px] font-bold text-admin-muted uppercase ml-auto">{time}</span>
  </div>
);

export default UserDrawer;
