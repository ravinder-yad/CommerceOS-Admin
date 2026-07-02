import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, Download, Calendar, 
  Filter, CheckCircle2, Loader2,
  FileSpreadsheet, FileJson, FileCode
} from 'lucide-react';

const GenerateReport = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Configuration Form */}
      <div className="admin-card bg-admin-card/80 backdrop-blur-2xl">
        <h3 className="text-xl font-black text-admin-text mb-8 tracking-tight">Report Configuration</h3>
        
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest">Report Name</label>
              <input 
                type="text" 
                placeholder="e.g. Q2 Revenue Report"
                className="w-full bg-admin-bg border border-admin-border rounded-xl px-4 py-3.5 text-sm text-admin-text outline-none focus:border-admin-primary/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest">Report Type</label>
              <select className="w-full bg-admin-bg border border-admin-border rounded-xl px-4 py-3.5 text-sm text-admin-text outline-none focus:border-admin-primary/50 transition-all appearance-none">
                <option>Revenue Report</option>
                <option>Sales Performance</option>
                <option>Customer Behavior</option>
                <option>Seller Growth</option>
                <option>Refund Analysis</option>
                <option>AI Predictions</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest">Date Range</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-admin-primary" size={16} />
                <input 
                  type="date" 
                  className="w-full bg-admin-bg border border-admin-border rounded-xl pl-12 pr-4 py-3.5 text-sm text-admin-text outline-none focus:border-admin-primary/50 transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest">To Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-admin-primary" size={16} />
                <input 
                  type="date" 
                  className="w-full bg-admin-bg border border-admin-border rounded-xl pl-12 pr-4 py-3.5 text-sm text-admin-text outline-none focus:border-admin-primary/50 transition-all"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest">Export Format</label>
            <div className="grid grid-cols-4 gap-4">
              {[
                { id: 'pdf', label: 'PDF', icon: FileText, color: 'text-red-500' },
                { id: 'csv', label: 'CSV', icon: FileCode, color: 'text-blue-500' },
                { id: 'excel', label: 'Excel', icon: FileSpreadsheet, color: 'text-green-500' },
                { id: 'json', label: 'JSON', icon: FileJson, color: 'text-yellow-500' },
              ].map((format) => (
                <button
                  key={format.id}
                  type="button"
                  className="flex flex-col items-center justify-center p-4 rounded-2xl bg-admin-bg border border-admin-border hover:border-admin-primary/50 transition-all group"
                >
                  <format.icon size={24} className={`${format.color} mb-2 group-hover:scale-110 transition-transform`} />
                  <span className="text-[10px] font-bold text-admin-text uppercase">{format.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-admin-primary text-admin-text rounded-2xl font-black text-sm uppercase tracking-[3px] shadow-xl shadow-admin-primary/20 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : success ? (
              <CheckCircle2 size={20} />
            ) : (
              <Download size={20} />
            )}
            {loading ? 'Processing Data...' : success ? 'Report Generated!' : 'Generate Intelligence Report'}
          </button>
        </form>
      </div>

      {/* Report Preview / Placeholder */}
      <div className="space-y-6">
        <div className="admin-card border-dashed border-2 flex flex-col items-center justify-center text-center p-12 min-h-[400px]">
          <div className="w-20 h-20 bg-admin-primary/10 rounded-full flex items-center justify-center text-admin-primary mb-6">
            <FileText size={40} />
          </div>
          <h4 className="text-xl font-black text-admin-text mb-2">Report Preview</h4>
          <p className="text-xs text-admin-muted font-bold max-w-xs uppercase tracking-widest leading-relaxed">
            Select your parameters and click generate to see a live preview of your business intelligence data.
          </p>
        </div>

        <div className="admin-card bg-gradient-to-tr from-admin-primary/20 to-transparent border-admin-primary/20">
          <div className="flex items-start gap-4">
             <div className="w-10 h-10 rounded-xl bg-admin-primary flex items-center justify-center text-admin-text shrink-0">
               <FileText size={20} />
             </div>
             <div>
               <h5 className="text-sm font-black text-admin-text uppercase tracking-tight">Pro Tip: Automated Reports</h5>
               <p className="text-[10px] font-bold text-admin-muted mt-1 uppercase tracking-wider leading-relaxed">
                 You can schedule this report to be sent to your email every Monday. Use the "Scheduled" tab to set up automation.
               </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerateReport;
