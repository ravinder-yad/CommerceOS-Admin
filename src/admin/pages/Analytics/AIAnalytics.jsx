import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, BrainCircuit, TrendingUp, AlertTriangle, Zap } from 'lucide-react';

const insights = [
  { 
    type: 'prediction', 
    title: 'Minimal Furniture Surge', 
    content: 'AI predicts 18% increase in minimal furniture sales next week based on trending decor blogs.',
    icon: TrendingUp,
    color: 'text-admin-primary'
  },
  { 
    type: 'inventory', 
    title: 'Low Stock Alert', 
    content: 'Ceramic Zenith Vase is predicted to sell out in 3 days. Consider bulk restocking.',
    icon: AlertTriangle,
    color: 'text-red-500'
  },
  { 
    type: 'optimization', 
    title: 'Optimal Sales Time', 
    content: 'Highest user engagement occurs between 8 PM - 11 PM. Schedule flash sales during this window.',
    icon: Zap,
    color: 'text-blue-500'
  }
];

const AIAnalytics = ({ fullView }) => {
  return (
    <div className={`admin-card flex flex-col ${fullView ? 'w-full' : 'h-[450px]'}`}>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-admin-primary/10 flex items-center justify-center text-admin-primary">
          <BrainCircuit size={24} className="animate-pulse" />
        </div>
        <div>
          <h3 className="text-lg font-black text-admin-text tracking-tight">AI Insights Engine</h3>
          <p className="text-[10px] font-bold text-admin-primary uppercase tracking-widest">Predictive commerce intelligence</p>
        </div>
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto no-scrollbar">
        {insights.map((insight, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-5 rounded-[24px] bg-admin-bg border border-admin-border hover:border-admin-primary/30 transition-all group"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${insight.color}`}>
                <insight.icon size={18} />
              </div>
              <h4 className="text-sm font-black text-admin-text uppercase tracking-tight">{insight.title}</h4>
            </div>
            <p className="text-xs text-admin-muted font-bold leading-relaxed">
              {insight.content}
            </p>
          </motion.div>
        ))}
      </div>

      {!fullView && (
        <button className="w-full py-4 mt-6 text-[10px] font-black text-admin-primary uppercase tracking-[3px] border-t border-admin-border hover:bg-admin-hover transition-colors">
          View Full AI Reports
        </button>
      )}
    </div>
  );
};

export default AIAnalytics;
