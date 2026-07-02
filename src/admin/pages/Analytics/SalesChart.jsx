import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';

const data = [
  { name: 'Chairs', sales: 400 },
  { name: 'Vases', sales: 300 },
  { name: 'Lamps', sales: 500 },
  { name: 'Art', sales: 280 },
  { name: 'Decor', sales: 390 },
];

const COLORS = ['#F59E0B', '#B8860B', '#DAA520', '#FFD700', '#F0E68C'];

const SalesChart = () => {
  return (
    <div className="admin-card h-[450px] flex flex-col">
      <div className="mb-8">
        <h3 className="text-lg font-black text-admin-text tracking-tight">Top Categories</h3>
        <p className="text-[10px] font-bold text-admin-muted uppercase tracking-widest">Sales distribution by category</p>
      </div>
      <div className="w-full flex-1 min-h-[300px] relative">
        <ResponsiveContainer width="100%" height="100%" debounce={50}>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--admin-border)" horizontal={false} />
            <XAxis type="number" stroke="var(--admin-muted)" fontSize={10} fontWeight="bold" axisLine={false} tickLine={false} />
            <YAxis 
              dataKey="name" 
              type="category" 
              stroke="var(--admin-muted)" 
              fontSize={10} 
              fontWeight="bold" 
              axisLine={false} 
              tickLine={false}
              width={60}
            />
            <Tooltip 
              cursor={{ fill: '#1F2430' }}
              contentStyle={{ backgroundColor: 'var(--admin-card)', border: '1px solid var(--admin-border)', borderRadius: '12px' }}
            />
            <Bar dataKey="sales" radius={[0, 10, 10, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
