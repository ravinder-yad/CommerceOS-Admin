import React from 'react';
import { MoreHorizontal, Eye, Edit3, Trash2, Store, Star } from 'lucide-react';

const ProductTable = ({ products = [] }) => {
  return (
    <div className="overflow-x-auto no-scrollbar">
      <table className="w-full text-left border-separate border-spacing-y-4">
        <thead>
          <tr className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">
            <th className="px-6 py-2">Product Identification</th>
            <th className="px-6 py-2">Commercials</th>
            <th className="px-6 py-2">Inventory</th>
            <th className="px-6 py-2">Merchant</th>
            <th className="px-6 py-2">Status</th>
            <th className="px-6 py-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
             const status = p.stock > 20 ? 'Active' : p.stock > 0 ? 'Low Stock' : 'Out of Stock';
             return (
              <tr key={p._id} className="group bg-admin-bg/50 hover:bg-admin-hover transition-all duration-300 cursor-pointer">
                <td className="px-6 py-4 rounded-l-[24px]">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-admin-card border border-admin-border overflow-hidden flex items-center justify-center p-1 group-hover:border-admin-primary/30 transition-all">
                      <img 
                        src={p.images?.[0]?.url || `https://api.dicebear.com/7.x/initials/svg?seed=${p.name}`} 
                        alt={p.name} 
                        className="w-full h-full object-cover rounded-xl" 
                      />
                    </div>
                    <div>
                      <p className="text-sm font-black text-admin-text group-hover:text-admin-primary transition-colors truncate max-w-[150px]">{p.name}</p>
                      <p className="text-[10px] font-bold text-admin-muted uppercase tracking-wider">{p.category?.name || 'Uncategorized'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <p className="text-sm font-black text-admin-text tracking-tight">₹{p.price}</p>
                    <div className="flex items-center gap-1 text-[10px] font-black text-admin-primary uppercase">
                        <Star size={10} fill="currentColor" /> {p.ratings || 0}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${p.stock > 20 ? 'bg-green-500' : p.stock > 0 ? 'bg-yellow-500' : 'bg-red-500'}`} />
                        <p className="text-xs font-black text-admin-text">{p.stock}</p>
                    </div>
                    <p className="text-[10px] font-bold text-admin-muted uppercase tracking-tighter">Units Available</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-admin-muted group-hover:text-admin-text transition-colors">
                    <Store size={14} />
                    <span className="text-xs font-bold truncate max-w-[100px]">{p.seller?.name || 'Admin'}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                    status === 'Active' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                    status === 'Low Stock' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                    'bg-red-500/10 text-red-500 border border-red-500/20'
                  }`}>
                    {status}
                  </span>
                </td>
                <td className="px-6 py-4 rounded-r-[24px] text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-admin-muted hover:text-blue-400 transition-colors"><Eye size={18} /></button>
                    <button className="p-2 text-admin-muted hover:text-admin-primary transition-colors"><Edit3 size={18} /></button>
                    <button className="p-2 text-admin-muted hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
             );
          })}
          {products.length === 0 && (
             <tr>
                <td colSpan="6" className="text-center py-12 text-admin-muted font-bold bg-admin-card rounded-[24px]">
                   No products found in the catalog.
                </td>
             </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
