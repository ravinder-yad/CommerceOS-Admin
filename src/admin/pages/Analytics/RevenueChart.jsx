import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Jan', revenue: 40000 },
  { name: 'Feb', revenue: 35000 },
  { name: 'Mar', revenue: 55000 },
  { name: 'Apr', revenue: 50000 },
  { name: 'May', revenue: 70000 },
  { name: 'Jun', revenue: 65000 },
  { name: 'Jul', revenue: 85000 },
];

const RevenueChart = ({ fullWidth }) => {
  return (
    <div className={`admin-card flex flex-col h-[450px] overflow-hidden ${fullWidth ? 'w-full' : ''}`}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-black text-admin-text tracking-tight">Revenue Analytics</h3>
          <p className="text-[10px] font-bold text-admin-muted uppercase tracking-widest">Monthly financial growth</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 bg-[#1F2430] text-admin-muted text-[10px] font-black rounded-lg uppercase">Daily</button>
          <button className="px-3 py-1.5 bg-[#1F2430] text-admin-muted text-[10px] font-black rounded-lg uppercase">Weekly</button>
          <button className="px-3 py-1.5 bg-admin-primary text-admin-text text-[10px] font-black rounded-lg uppercase">Monthly</button>
        </div>
      </div>
      
      <div className="w-full h-full min-h-[320px] flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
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
              contentStyle={{ backgroundColor: 'var(--admin-card)', border: '1px solid var(--admin-border)', borderRadius: '16px' }}
              itemStyle={{ color: 'var(--admin-text)', fontWeight: 'bold' }}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke="#F59E0B" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#revenueGradient)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;
