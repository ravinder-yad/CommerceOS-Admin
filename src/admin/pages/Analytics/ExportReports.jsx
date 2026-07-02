import React from 'react';
import { Download, FileText, FileSpreadsheet, Mail } from 'lucide-react';

const ExportReports = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="p-3 bg-admin-card border border-admin-border rounded-xl text-admin-muted hover:text-admin-primary transition-all group relative cursor-pointer">
        <Download size={18} />
        <div className="absolute top-full right-0 mt-2 hidden group-hover:block bg-admin-card border border-admin-border p-2 rounded-xl shadow-2xl z-50 w-48 cursor-default">
          <button className="w-full flex items-center gap-2 p-2 hover:bg-admin-hover rounded-lg text-[10px] font-black uppercase text-admin-text">
            <FileText size={14} className="text-red-500" /> Export PDF
          </button>
          <button className="w-full flex items-center gap-2 p-2 hover:bg-admin-hover rounded-lg text-[10px] font-black uppercase text-admin-text">
            <FileSpreadsheet size={14} className="text-green-500" /> Export Excel
          </button>
          <button className="w-full flex items-center gap-2 p-2 hover:bg-admin-hover rounded-lg text-[10px] font-black uppercase text-admin-text">
            <Mail size={14} className="text-blue-500" /> Email Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportReports;
