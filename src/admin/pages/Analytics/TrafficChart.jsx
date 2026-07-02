import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', visitors: 1200 },
  { name: 'Tue', visitors: 1500 },
  { name: 'Wed', visitors: 1100 },
  { name: 'Thu', visitors: 1800 },
  { name: 'Fri', visitors: 2200 },
  { name: 'Sat', visitors: 2800 },
  { name: 'Sun', visitors: 2400 },
];

const TrafficChart = () => {
  return (
    <div className="admin-card h-[450px] flex flex-col">
      <div className="mb-8">
        <h3 className="text-lg font-black text-admin-text tracking-tight">Traffic Analytics</h3>
        <p className="text-[10px] font-bold text-admin-muted uppercase tracking-widest">Platform visitor trends</p>
      </div>
      <div className="w-full flex-1 min-h-[300px] relative">
        <ResponsiveContainer width="100%" height="100%" debounce={50}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--admin-border)" vertical={false} />
            <XAxis dataKey="name" stroke="var(--admin-muted)" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
            <YAxis stroke="var(--admin-muted)" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--admin-card)', border: '1px solid var(--admin-border)', borderRadius: '12px' }}
              itemStyle={{ color: '#F59E0B' }}
            />
            <Line 
              type="monotone" 
              dataKey="visitors" 
              stroke="#F59E0B" 
              strokeWidth={4} 
              dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 8, stroke: 'var(--admin-card)', strokeWidth: 2 }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrafficChart;
