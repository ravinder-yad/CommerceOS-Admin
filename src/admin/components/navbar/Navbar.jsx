import React, { useState } from 'react';
import { 
  RiSearchLine, 
  RiNotification3Line, 
  RiMoonLine, 
  RiSunLine, 
  RiSparklingLine, 
  RiMenuLine,
  RiUser3Line,
  RiSettings4Line,
  RiLogoutBoxRLine,
  RiArrowDownSLine
} from 'react-icons/ri';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

const Navbar = ({ toggleSidebar }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="h-20 bg-admin-bg/80 backdrop-blur-2xl border-b border-admin-border px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 transition-colors duration-300">
      
      {/* Left: Mobile Menu + Page Info */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2.5 bg-admin-card border border-admin-border rounded-[14px] text-admin-text lg:hidden shadow-sm hover:border-admin-primary transition-colors"
        >
          <RiMenuLine size={20} />
        </button>
        
        <div className="hidden sm:block">
          <h2 className="text-xl md:text-2xl font-black text-admin-text tracking-tight leading-none mb-1">Overview</h2>
          <p className="hidden md:block text-[10px] font-bold text-admin-muted uppercase tracking-[2.5px]">Platform Metrics</p>
        </div>
      </div>

      {/* Center: Global Search (Hidden on small mobile) */}
      <div className="hidden md:block relative max-w-xs lg:max-w-md w-full mx-4 lg:mx-8">
        <div className="group relative">
          <RiSearchLine className="absolute left-5 top-1/2 -translate-y-1/2 text-admin-muted group-focus-within:text-admin-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search transactions, users, reports..." 
            className="w-full bg-admin-card border border-admin-border rounded-[20px] pl-14 pr-16 py-3.5 text-sm outline-none focus:border-admin-primary transition-all text-admin-text font-bold placeholder:font-medium shadow-sm hover:border-admin-primary/50"
          />
          <div className="hidden lg:flex items-center justify-center absolute right-5 top-1/2 -translate-y-1/2 px-2 py-1 bg-admin-bg rounded-lg border border-admin-border text-[10px] font-black text-admin-muted shadow-sm">
            ⌘ K
          </div>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* AI Assistant Orb */}
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 md:w-11 md:h-11 rounded-[16px] bg-gradient-to-tr from-admin-primary to-yellow-400 flex items-center justify-center text-white shadow-[0_0_15px_rgba(var(--admin-primary),0.4)] relative group border border-white/20"
        >
          <RiSparklingLine size={20} className="animate-pulse" />
          <div className="absolute inset-0 bg-white/20 rounded-[16px] opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>

        <div className="h-8 w-[1px] bg-admin-border mx-1 hidden sm:block" />

        <div className="hidden sm:flex items-center gap-1.5 md:gap-2">
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 md:w-11 md:h-11 rounded-[14px] hover:bg-admin-card border border-transparent hover:border-admin-border flex items-center justify-center text-admin-muted hover:text-admin-primary transition-all shadow-sm hover:shadow-md"
          >
            {theme === 'dark' ? <RiSunLine size={20} /> : <RiMoonLine size={20} />}
          </button>

          <button className="w-10 h-10 md:w-11 md:h-11 rounded-[14px] hover:bg-admin-card border border-transparent hover:border-admin-border flex items-center justify-center text-admin-muted hover:text-admin-text transition-all relative shadow-sm hover:shadow-md group">
            <RiNotification3Line size={20} className="group-hover:animate-swing" />
            <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-admin-bg" />
          </button>
        </div>

        {/* Profile Dropdown */}
        <div className="relative ml-2">
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 p-1.5 rounded-[20px] hover:bg-admin-card border border-transparent hover:border-admin-border transition-all shadow-sm hover:shadow-md"
          >
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-[14px] bg-admin-primary/10 border border-admin-primary/30 overflow-hidden flex shrink-0">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="w-full h-full object-cover" />
            </div>
            <div className="text-left hidden lg:block mr-2">
              <p className="text-[13px] font-black text-admin-text leading-none">Admin Chief</p>
              <p className="text-[10px] font-bold text-admin-primary uppercase tracking-wider mt-1">Online</p>
            </div>
            <RiArrowDownSLine size={16} className={`text-admin-muted hidden lg:block transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="absolute top-full right-0 mt-3 w-64 bg-admin-card border border-admin-border rounded-[24px] p-2 shadow-2xl z-50 overflow-hidden"
              >
                <div className="p-4 border-b border-admin-border mb-2 bg-admin-bg/50 rounded-t-[16px]">
                  <p className="text-sm font-black text-admin-text">Admin Chief</p>
                  <p className="text-[11px] font-bold text-admin-muted truncate mt-0.5">chief@commerceos.com</p>
                </div>
                
                <div className="space-y-1 p-1">
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-[14px] text-[13px] font-bold text-admin-muted hover:bg-admin-hover hover:text-admin-text transition-all group">
                    <RiUser3Line size={18} className="group-hover:text-admin-primary transition-colors" />
                    My Profile
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-[14px] text-[13px] font-bold text-admin-muted hover:bg-admin-hover hover:text-admin-text transition-all group">
                    <RiSettings4Line size={18} className="group-hover:text-admin-primary transition-colors" />
                    Admin Settings
                  </button>
                  <div className="h-[1px] bg-admin-border my-2 mx-2" />
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-[14px] text-[13px] font-bold text-red-500 hover:bg-red-500/10 transition-all">
                    <RiLogoutBoxRLine size={18} />
                    Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
