import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  RiDashboardLine, 
  RiBarChartBoxLine, 
  RiFileList3Line,
  RiGroupLine,
  RiStore2Line,
  RiShieldUserLine,
  RiBox3Line,
  RiListUnordered,
  RiShoppingCart2Line,
  RiStarSmileLine,
  RiCoupon2Line,
  RiRobot2Line,
  RiCustomerService2Line,
  RiSparklingLine,
  RiBankCardLine,
  RiExchangeDollarLine,
  RiSettings4Line,
  RiLifebuoyLine,
  RiServerLine,
  RiSearchLine,
  RiCloseLine,
  RiArrowLeftSLine
} from 'react-icons/ri';

const menuItems = [
  {
    title: 'Overview',
    items: [
      { name: 'Dashboard', icon: RiDashboardLine, path: '/admin/dashboard' },
      { name: 'Analytics', icon: RiBarChartBoxLine, path: '/admin/analytics' },
      { name: 'Reports', icon: RiFileList3Line, path: '/admin/reports' },
    ]
  },
  {
    title: 'People',
    items: [
      { name: 'Customers', icon: RiGroupLine, path: '/admin/users' },
      { name: 'Merchants', icon: RiStore2Line, path: '/admin/sellers' },
      { name: 'Access Control', icon: RiShieldUserLine, path: '/admin/roles' },
    ]
  },
  {
    title: 'Inventory & Sales',
    items: [
      { name: 'Products', icon: RiBox3Line, path: '/admin/products' },
      { name: 'Categories', icon: RiListUnordered, path: '/admin/categories' },
      { name: 'Orders', icon: RiShoppingCart2Line, path: '/admin/orders' },
      { name: 'Reviews', icon: RiStarSmileLine, path: '/admin/reviews' },
      { name: 'Promotions', icon: RiCoupon2Line, path: '/admin/coupons' },
    ]
  },
  {
    title: 'Intelligence',
    items: [
      { name: 'AI Copilot', icon: RiRobot2Line, path: '/admin/ai-assistant' },
      { name: 'Voice Commerce', icon: RiCustomerService2Line, path: '/admin/voice-shopping' },
      { name: 'AI Analytics', icon: RiSparklingLine, path: '/admin/ai-analytics' },
    ]
  },
  {
    title: 'Finance',
    items: [
      { name: 'Payouts', icon: RiBankCardLine, path: '/admin/payments' },
      { name: 'Transactions', icon: RiExchangeDollarLine, path: '/admin/transactions' },
    ]
  },
  {
    title: 'Configuration',
    items: [
      { name: 'Settings', icon: RiSettings4Line, path: '/admin/settings' },
      { name: 'Help Desk', icon: RiLifebuoyLine, path: '/admin/support' },
      { name: 'System Status', icon: RiServerLine, path: '/admin/system' },
    ]
  }
];

const Sidebar = ({ isOpen, closeSidebar }) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <div className={`
      w-[280px] h-screen bg-admin-card/80 backdrop-blur-3xl border-r border-admin-border flex flex-col fixed left-0 top-0 z-50 overflow-hidden transition-transform duration-300 shadow-2xl shadow-black/5
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      {/* Logo Section */}
      <div className="p-8 pb-4 flex items-center justify-between">
        <Link to="/admin/dashboard" onClick={closeSidebar} className="flex items-center gap-3">
          <div className="w-12 h-12 bg-admin-primary rounded-[20px] flex items-center justify-center shadow-[0_0_20px_rgba(var(--admin-primary),0.4)]">
            <RiRobot2Line className="text-white" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-admin-text tracking-tighter leading-none">CommerceOS</h1>
            <span className="text-[10px] font-black text-admin-primary uppercase tracking-[3px] mt-1 block">Admin Control</span>
          </div>
        </Link>
        <button onClick={closeSidebar} className="p-2 text-admin-muted hover:text-admin-text lg:hidden">
          <RiCloseLine size={24} />
        </button>
      </div>

      {/* Sidebar Search */}
      <div className="px-6 py-4">
        <div className="relative group">
          <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-admin-muted group-focus-within:text-admin-primary transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="Search menu..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-admin-bg/50 border border-admin-border rounded-[18px] pl-10 pr-4 py-3.5 text-xs text-admin-text outline-none focus:border-admin-primary transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-6 mt-2">
        {menuItems.map((section, idx) => {
          const filteredItems = section.items.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
          
          if (filteredItems.length === 0) return null;

          return (
            <div key={idx} className="mb-8">
              <h3 className="px-2 text-[10px] font-black text-admin-muted uppercase tracking-[3px] mb-4">
                {section.title}
              </h3>
              <div className="space-y-1">
                {filteredItems.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={closeSidebar}
                    className={({ isActive }) => 
                      `flex items-center gap-3.5 px-3.5 py-3 rounded-[16px] transition-all duration-300 font-bold text-[13px] group relative overflow-hidden ${
                        isActive 
                          ? 'bg-admin-primary/10 text-admin-primary' 
                          : 'text-admin-muted hover:bg-admin-hover hover:text-admin-text'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {/* Active Glow */}
                        {isActive && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/4 bg-admin-primary rounded-r-full shadow-[0_0_12px_rgba(var(--admin-primary),1)]" />
                        )}
                        <item.icon size={20} className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110 group-hover:text-admin-primary'}`} />
                        <span>{item.name}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Profile */}
      <div className="p-4 border-t border-admin-border bg-admin-bg/80 backdrop-blur-md">
        <div className="flex items-center gap-3 p-3 rounded-[20px] hover:bg-admin-hover transition-colors cursor-pointer group border border-transparent hover:border-admin-border">
          <div className="w-10 h-10 rounded-[14px] bg-admin-primary/10 border border-admin-primary/20 flex items-center justify-center overflow-hidden shrink-0">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-black text-admin-text group-hover:text-admin-primary transition-colors truncate">Admin Chief</p>
            <p className="text-[10px] font-bold text-admin-muted uppercase tracking-wider truncate">Super Admin</p>
          </div>
          <RiArrowLeftSLine size={18} className="text-admin-muted group-hover:text-admin-text transition-transform group-hover:-translate-x-1" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
