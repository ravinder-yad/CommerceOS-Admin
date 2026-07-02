import React from 'react';
import { MoreHorizontal, ExternalLink, Shield, Mail, ShoppingCart } from 'lucide-react';

const mockUsers = [
  { id: 1, name: 'Ravindra Yadav', email: 'ravindra@gmail.com', role: 'Seller', status: 'Active', orders: 28, joined: '12 May 2026', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ravindra' },
  { id: 2, name: 'Aarav Sharma', email: 'aarav@outlook.com', role: 'Customer', status: 'Active', orders: 12, joined: '15 May 2026', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aarav' },
  { id: 3, name: 'Priya Patel', email: 'priya@icloud.com', role: 'Admin', status: 'Active', orders: 0, joined: '01 Jan 2026', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya' },
  { id: 4, name: 'Vikram Singh', email: 'vikram@store.in', role: 'Seller', status: 'Blocked', orders: 145, joined: '10 Mar 2026', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram' },
  { id: 5, name: 'Ananya Iyer', email: 'ananya@gmail.com', role: 'Customer', status: 'Active', orders: 5, joined: '18 May 2026', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya' },
];

const UsersTable = ({ onUserClick }) => {
  return (
    <div className="overflow-x-auto no-scrollbar">
      <table className="w-full text-left border-separate border-spacing-y-4">
        <thead>
          <tr className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">
            <th className="px-6 py-2">Profile</th>
            <th className="px-6 py-2">Role</th>
            <th className="px-6 py-2">Status</th>
            <th className="px-6 py-2">Engagement</th>
            <th className="px-6 py-2">Joined Date</th>
            <th className="px-6 py-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {mockUsers.map((user) => (
            <tr 
              key={user.id}
              onClick={() => onUserClick(user)}
              className="group bg-admin-bg/50 hover:bg-admin-hover transition-all duration-300 cursor-pointer"
            >
              <td className="px-6 py-4 rounded-l-[24px]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl border border-admin-border overflow-hidden bg-admin-card group-hover:border-admin-primary/50 transition-all">
                    <img src={user.avatar} alt={user.name} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-admin-text group-hover:text-admin-primary transition-colors">{user.name}</p>
                    <p className="text-[10px] font-bold text-admin-muted truncate max-w-[150px]">{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                  user.role === 'Admin' ? 'bg-purple-500/10 text-purple-500' :
                  user.role === 'Seller' ? 'bg-admin-primary/10 text-admin-primary' :
                  'bg-blue-500/10 text-blue-500'
                }`}>
                  {user.role}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className={`text-[10px] font-black uppercase ${user.status === 'Active' ? 'text-green-500' : 'text-red-500'}`}>
                    {user.status}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4">
                 <div className="flex items-center gap-2 text-admin-muted">
                    <ShoppingCart size={14} />
                    <span className="text-xs font-black text-admin-text">{user.orders}</span>
                    <span className="text-[10px] font-bold uppercase">Orders</span>
                 </div>
              </td>
              <td className="px-6 py-4 text-[10px] font-black text-admin-muted uppercase">
                {user.joined}
              </td>
              <td className="px-6 py-4 rounded-r-[24px] text-right">
                <button className="p-2 text-admin-muted hover:text-admin-text transition-colors">
                  <MoreHorizontal size={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;
