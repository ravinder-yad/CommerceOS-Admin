import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Target, Lightbulb } from 'lucide-react';

const AIReports = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="admin-card bg-gradient-to-br from-admin-primary/10 to-transparent">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="text-admin-primary" size={24} />
            <h3 className="text-lg font-black text-admin-text uppercase tracking-tight">Predictive Insights</h3>
          </div>
          <ul className="space-y-4">
            {[
              "Furniture category expected to grow by 22% in next 30 days.",
              "Optimal restocking time for 'Oak Series' is Thursday.",
              "Customer segment 'Premium Minimalist' shows 40% higher LTV."
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3 p-4 rounded-xl bg-admin-bg/50 border border-admin-border text-xs font-bold text-admin-muted leading-relaxed">
                <Target size={14} className="text-admin-primary mt-1 shrink-0" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="admin-card">
           <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="text-blue-500" size={24} />
            <h3 className="text-lg font-black text-admin-text uppercase tracking-tight">Strategic Recommendations</h3>
          </div>
          <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20 text-xs font-bold text-blue-100 leading-relaxed italic">
            "Based on recent traffic patterns, shifting marketing spend towards Instagram between 7 PM and 10 PM will likely yield a 15% lower CAC."
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIReports;
