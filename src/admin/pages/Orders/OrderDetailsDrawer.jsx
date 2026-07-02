import React from 'react';
import { 
  X, ShoppingBag, User, MapPin, 
  CreditCard, Truck, FileText, ChevronRight,
  Printer, Download, ShieldCheck, AlertCircle
} from 'lucide-react';

const OrderDetailsDrawer = ({ orderId, onClose }) => {
  return (
    <div className="p-10 space-y-12 relative pb-32">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-admin-border pb-8">
        <div>
          <h2 className="text-2xl font-black text-admin-text tracking-tight uppercase">{orderId}</h2>
          <p className="text-[10px] font-black text-admin-primary uppercase tracking-[3px] mt-1">Transaction Identity</p>
        </div>
        <button 
          onClick={onClose}
          className="p-3 bg-admin-bg border border-admin-border rounded-2xl text-admin-muted hover:text-admin-text transition-all hover:rotate-90"
        >
          <X size={24} />
        </button>
      </div>

      {/* Customer Info */}
      <section className="space-y-6">
         <div className="flex items-center gap-3">
            <User size={18} className="text-admin-primary" />
            <h3 className="text-[10px] font-black text-admin-text uppercase tracking-widest">Customer Profile</h3>
         </div>
         <div className="admin-card bg-admin-card border-none p-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-admin-primary/20 border border-admin-primary/30 flex items-center justify-center text-admin-primary font-black">
               AS
            </div>
            <div>
               <p className="text-sm font-black text-admin-text">Aryan Sharma</p>
               <p className="text-[10px] font-bold text-admin-muted uppercase">aryan@example.com</p>
               <p className="text-[10px] font-bold text-admin-muted uppercase mt-1">+91 98765 43210</p>
            </div>
         </div>
      </section>

      {/* Shipping Layer */}
      <section className="space-y-6">
         <div className="flex items-center gap-3">
            <MapPin size={18} className="text-admin-primary" />
            <h3 className="text-[10px] font-black text-admin-text uppercase tracking-widest">Logistic Destination</h3>
         </div>
         <div className="admin-card bg-admin-card border-none p-6 space-y-4">
            <p className="text-xs font-bold text-admin-muted uppercase leading-relaxed">
               Flat 402, Luxury Heights, Sector 54, Gurgaon, Haryana, 122002, India
            </p>
            <div className="flex items-center gap-2 px-3 py-2 bg-blue-500/10 rounded-xl border border-blue-500/20 w-fit">
               <Truck size={14} className="text-blue-500" />
               <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Express Delivery</span>
            </div>
         </div>
      </section>

      {/* Items Breakdown */}
      <section className="space-y-6">
         <div className="flex items-center gap-3">
            <ShoppingBag size={18} className="text-admin-primary" />
            <h3 className="text-[10px] font-black text-admin-text uppercase tracking-widest">Order Consignments</h3>
         </div>
         <div className="space-y-4">
            {[1, 2].map((item) => (
              <div key={item} className="flex items-center justify-between p-4 bg-admin-card rounded-2xl group">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-admin-bg flex items-center justify-center text-admin-muted group-hover:text-admin-primary transition-colors">
                       <ShoppingBag size={20} />
                    </div>
                    <div>
                       <p className="text-xs font-black text-admin-text uppercase tracking-tight">Minimalist Desk Lamp</p>
                       <p className="text-[10px] font-bold text-admin-muted uppercase">Qty: 01 × ₹2,499</p>
                    </div>
                 </div>
                 <p className="text-xs font-black text-admin-text">₹2,499</p>
              </div>
            ))}
         </div>
      </section>

      {/* Commercial Summary */}
      <section className="p-8 rounded-[32px] bg-admin-bg border border-admin-border space-y-4">
         <div className="flex justify-between text-[10px] font-black text-admin-muted uppercase tracking-widest">
            <span>Sub-Total</span>
            <span className="text-admin-text">₹4,998</span>
         </div>
         <div className="flex justify-between text-[10px] font-black text-admin-muted uppercase tracking-widest">
            <span>Logistics Fee</span>
            <span className="text-admin-text">₹150</span>
         </div>
         <div className="flex justify-between text-[10px] font-black text-admin-muted uppercase tracking-widest border-t border-admin-border pt-4">
            <span className="text-admin-primary">Final Settlement</span>
            <span className="text-xl font-black text-admin-text tracking-tighter">₹5,148</span>
         </div>
      </section>

      {/* Action Footer */}
      <div className="absolute bottom-10 left-10 right-10 flex gap-4">
         <button className="flex-1 flex items-center justify-center gap-3 py-4 bg-admin-card border border-admin-border text-admin-text rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-admin-primary/30 transition-all">
            <Printer size={18} />
            Invoice
         </button>
         <button className="flex-1 flex items-center justify-center gap-3 py-4 bg-admin-primary text-admin-text rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-admin-primary/20 hover:scale-105 transition-all">
            <Truck size={18} />
            Update Status
         </button>
      </div>
    </div>
  );
};

export default OrderDetailsDrawer;
