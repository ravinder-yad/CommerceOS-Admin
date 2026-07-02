import React from 'react';
import { motion } from 'framer-motion';
import { MoreHorizontal, User, Package, CreditCard, Clock } from 'lucide-react';

const columns = [
  { id: 'pending', title: 'Pending Approval', color: 'bg-yellow-500' },
  { id: 'confirmed', title: 'Confirmed', color: 'bg-blue-500' },
  { id: 'packed', title: 'Packed', color: 'bg-purple-500' },
  { id: 'shipped', title: 'Shipped', color: 'bg-admin-primary' },
  { id: 'delivered', title: 'Delivered', color: 'bg-green-500' },
];

const mockOrders = [
  { id: 'ORD-8273', customer: 'Aryan Sharma', amount: '₹12,499', status: 'pending', items: 3, time: '2 mins ago' },
  { id: 'ORD-1024', customer: 'Sneha Rao', amount: '₹4,200', status: 'confirmed', items: 1, time: '15 mins ago' },
  { id: 'ORD-9921', customer: 'Kabir Singh', amount: '₹8,800', status: 'packed', items: 2, time: '1 hour ago' },
  { id: 'ORD-5542', customer: 'Isha Patel', amount: '₹15,000', status: 'shipped', items: 5, time: '3 hours ago' },
  { id: 'ORD-2109', customer: 'Rohan Mehra', amount: '₹2,499', status: 'delivered', items: 1, time: '5 hours ago' },
];

const OrderPipelineBoard = ({ onSelectOrder }) => {
  return (
    <div className="flex gap-6 overflow-x-auto no-scrollbar pb-10 min-h-[600px] px-8">
      {columns.map((col) => (
        <div key={col.id} className="flex-shrink-0 w-80 space-y-6">
          <div className="flex items-center justify-between px-2">
             <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${col.color} shadow-[0_0_10px_rgba(0,0,0,0.5)] shadow-inherit`} />
                <h4 className="text-[10px] font-black text-admin-text uppercase tracking-[3px]">{col.title}</h4>
                <span className="text-[10px] font-black text-admin-muted bg-admin-card px-2 py-0.5 rounded-md">
                   {mockOrders.filter(o => o.status === col.id).length}
                </span>
             </div>
             <button className="text-admin-muted hover:text-admin-text transition-colors"><MoreHorizontal size={16}/></button>
          </div>

          <div className="space-y-4">
            {mockOrders.filter(o => o.status === col.id).map((order) => (
              <motion.div 
                key={order.id}
                layoutId={order.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => onSelectOrder(order.id)}
                className="admin-card bg-admin-card border-none p-5 cursor-pointer hover:shadow-2xl shadow-black/40 group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full opacity-50 group-hover:opacity-100 transition-opacity bg-gradient-to-b from-admin-primary to-transparent" />
                <div className="flex justify-between items-start mb-4">
                   <p className="text-[10px] font-black text-admin-primary uppercase tracking-widest">{order.id}</p>
                   <div className="flex items-center gap-1 text-[8px] font-black text-admin-muted uppercase bg-white/5 px-2 py-1 rounded-md">
                      <Clock size={10} />
                      {order.time}
                   </div>
                </div>
                <h5 className="text-sm font-black text-admin-text group-hover:text-admin-primary transition-colors truncate mb-1">{order.customer}</h5>
                <div className="flex items-center gap-2 text-[10px] font-bold text-admin-muted uppercase mb-4">
                   <Package size={12} />
                   {order.items} Units Logic
                </div>
                <div className="pt-4 border-t border-admin-border/30 flex items-center justify-between">
                   <p className="text-sm font-black text-admin-text tracking-tighter">{order.amount}</p>
                   <div className="w-8 h-8 rounded-full bg-admin-primary/10 flex items-center justify-center text-admin-primary">
                      <CreditCard size={14} />
                   </div>
                </div>
              </motion.div>
            ))}
            
            {/* Empty State placeholder */}
            {mockOrders.filter(o => o.status === col.id).length === 0 && (
              <div className="h-32 border-2 border-dashed border-admin-border rounded-[24px] flex items-center justify-center">
                 <p className="text-[10px] font-black text-admin-muted uppercase tracking-widest">No Active Orders</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderPipelineBoard;
