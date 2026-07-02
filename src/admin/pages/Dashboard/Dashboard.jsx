import React from 'react';
import { 
  TrendingUp, Users, ShoppingBag, 
  DollarSign, ArrowUpRight, ArrowDownRight,
  Package, Calendar
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';

const data = [
  { name: 'Mon', revenue: 4000, orders: 24 },
  { name: 'Tue', revenue: 3000, orders: 18 },
  { name: 'Wed', revenue: 5000, orders: 32 },
  { name: 'Thu', revenue: 4500, orders: 28 },
  { name: 'Fri', revenue: 6000, orders: 40 },
  { name: 'Sat', revenue: 8000, orders: 55 },
  { name: 'Sun', revenue: 7500, orders: 48 },
];

const stats = [
  { label: 'Total Revenue', value: '₹1,24,500', icon: DollarSign, trend: '+12.5%', color: 'text-green-500' },
  { label: 'Total Orders', value: '1,482', icon: ShoppingBag, trend: '+8.2%', color: 'text-blue-500' },
  { label: 'Total Customers', value: '8,942', icon: Users, trend: '+15.3%', color: 'text-purple-500' },
  { label: 'Active Sellers', value: '248', icon: Package, trend: '-2.4%', color: 'text-red-500' },
];

const Dashboard = () => {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-admin-text tracking-tight">Mission Control</h1>
          <p className="text-admin-muted font-bold mt-1 uppercase text-xs tracking-widest">Global platform overview & analytics</p>
        </div>
        <button className="px-6 py-3 bg-admin-card border border-admin-border rounded-xl text-admin-text font-bold text-sm flex items-center gap-2 hover:border-admin-primary/50 transition-all">
          <Calendar size={18} className="text-admin-primary" />
          Last 7 Days
        </button>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="admin-card group">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-2xl bg-admin-bg border border-admin-border group-hover:border-admin-primary/30 transition-all ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-black ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                {stat.trend.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.trend}
              </div>
            </div>
            <p className="text-[10px] font-black text-admin-muted uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-black text-admin-text mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="xl:col-span-2 admin-card h-[450px] flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-black text-admin-text tracking-tight">Revenue Insights</h3>
            <div className="flex gap-2">
               <button className="px-4 py-1.5 bg-admin-primary text-admin-text text-[10px] font-black rounded-lg uppercase tracking-widest">Revenue</button>
               <button className="px-4 py-1.5 bg-admin-hover text-admin-muted text-[10px] font-black rounded-lg uppercase tracking-widest">Orders</button>
            </div>
          </div>
          <div className="w-full h-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--admin-border)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--admin-muted)" 
                  fontSize={10} 
                  fontWeight="bold"
                  axisLine={false}
                  tickLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="var(--admin-muted)" 
                  fontSize={10} 
                  fontWeight="bold"
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `₹${value/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--admin-card)', border: '1px solid var(--admin-border)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--admin-text)', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#F59E0B" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales by Category */}
        <div className="admin-card h-[450px] flex flex-col">
          <h3 className="text-lg font-black text-admin-text tracking-tight mb-8">Quick Activity</h3>
          <div className="flex-1 space-y-6 overflow-y-auto no-scrollbar">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-admin-bg/50 border border-admin-border hover:border-admin-primary/20 transition-all cursor-pointer group">
                <div className="w-10 h-10 rounded-xl bg-admin-card border border-admin-border flex items-center justify-center text-admin-primary group-hover:scale-110 transition-transform">
                  <ShoppingBag size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-black text-admin-text">Order #OS-728{i}</p>
                  <p className="text-[10px] font-bold text-admin-muted uppercase">2 mins ago • ₹4,200</p>
                </div>
                <span className="px-2 py-1 bg-green-500/10 text-green-500 text-[8px] font-black uppercase rounded-md">Paid</span>
              </div>
            ))}
          </div>
          <button className="w-full py-4 mt-6 text-xs font-black text-admin-primary uppercase tracking-[2px] border-t border-admin-border hover:bg-admin-hover transition-colors">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
