import React from 'react';
import { Eye, Printer, Truck, CheckCircle2, Clock, XCircle, MoreVertical } from 'lucide-react';

const mockOrders = [
  { id: 'ORD-8273', customer: 'Aryan Sharma', seller: 'Muji Studio', amount: '₹12,499', status: 'Shipped', payment: 'Paid', date: 'Oct 24, 2024' },
  { id: 'ORD-1024', customer: 'Sneha Rao', seller: 'Aura Minimalist', amount: '₹4,200', status: 'Delivered', payment: 'Paid', date: 'Oct 23, 2024' },
  { id: 'ORD-9921', customer: 'Kabir Singh', seller: 'Zenith Decor', amount: '₹8,800', status: 'Processing', payment: 'Pending', date: 'Oct 24, 2024' },
  { id: 'ORD-5542', customer: 'Isha Patel', seller: 'Muji Studio', amount: '₹15,000', status: 'Cancelled', payment: 'Refunded', date: 'Oct 22, 2024' },
];

const OrdersTable = ({ onSelectOrder }) => {
  return (
    <div className="overflow-x-auto no-scrollbar">
      <table className="w-full text-left border-separate border-spacing-y-4">
        <thead>
          <tr className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">
            <th className="px-6 py-2">Order Identification</th>
            <th className="px-6 py-2">Merchant</th>
            <th className="px-6 py-2">Commercials</th>
            <th className="px-6 py-2">Logistics</th>
            <th className="px-6 py-2">Fulfillment</th>
            <th className="px-6 py-2 text-right">Operations</th>
          </tr>
        </thead>
        <tbody>
          {mockOrders.map((order) => (
            <tr key={order.id} className="group bg-admin-bg/50 hover:bg-admin-hover transition-all duration-300 cursor-pointer">
              <td className="px-6 py-4 rounded-l-[24px]">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-admin-card border border-admin-border flex items-center justify-center text-admin-primary group-hover:border-admin-primary/30 transition-all">
                      <ShoppingBag size={20} />
                   </div>
                   <div>
                      <p className="text-sm font-black text-admin-text group-hover:text-admin-primary transition-colors">{order.id}</p>
                      <p className="text-[10px] font-bold text-admin-muted uppercase tracking-widest">{order.customer}</p>
                   </div>
                </div>
              </td>
              <td className="px-6 py-4">
                 <span className="text-xs font-bold text-admin-muted group-hover:text-admin-text transition-colors">{order.seller}</span>
              </td>
              <td className="px-6 py-4">
                 <div className="flex flex-col">
                    <p className="text-sm font-black text-admin-text tracking-tight">{order.amount}</p>
                    <span className={`text-[9px] font-black uppercase ${order.payment === 'Paid' ? 'text-green-500' : 'text-yellow-500'}`}>{order.payment}</span>
                 </div>
              </td>
              <td className="px-6 py-4">
                 <div className="flex items-center gap-2">
                    <Truck size={14} className="text-admin-primary" />
                    <span className="text-[10px] font-black text-admin-text uppercase tracking-widest">{order.date}</span>
                 </div>
              </td>
              <td className="px-6 py-4">
                 <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                   order.status === 'Delivered' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                   order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' :
                   order.status === 'Processing' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                   'bg-red-500/10 text-red-500 border border-red-500/20'
                 }`}>
                   {order.status}
                 </span>
              </td>
              <td className="px-6 py-4 rounded-r-[24px] text-right">
                 <div className="flex items-center justify-end gap-2">
                    <button onClick={() => onSelectOrder(order.id)} className="p-2 text-admin-muted hover:text-blue-400 transition-colors"><Eye size={18} /></button>
                    <button className="p-2 text-admin-muted hover:text-admin-primary transition-colors"><Printer size={18} /></button>
                    <button className="p-2 text-admin-muted hover:text-admin-text transition-colors"><MoreVertical size={18} /></button>
                 </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const ShoppingBag = ({ size }) => <span>🛍️</span>; // Fallback icon

export default OrdersTable;
