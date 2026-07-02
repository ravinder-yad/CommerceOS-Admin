import React from 'react';
import { CheckCircle2, XCircle, Shield, Info } from 'lucide-react';

const features = [
  { name: 'User Management', permissions: ['view_users', 'edit_users', 'delete_users', 'manage_roles'] },
  { name: 'Product Engine', permissions: ['add_product', 'edit_product', 'delete_product', 'bulk_upload'] },
  { name: 'Financial Pipeline', permissions: ['view_revenue', 'process_payouts', 'refund_orders'] },
  { name: 'AI Management', permissions: ['manage_ai_models', 'view_ai_analytics', 'override_predictions'] },
  { name: 'System Security', permissions: ['view_audit_logs', 'manage_ip_whitelist', 'database_access'] },
];

const roles = ['Admin', 'Seller', 'Moderator', 'Customer'];

const PermissionsMatrix = () => {
  return (
    <div className="overflow-x-auto no-scrollbar">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-admin-border">
            <th className="px-6 py-6 text-[10px] font-black text-admin-muted uppercase tracking-[3px] bg-admin-card/50 rounded-tl-3xl">Feature Action</th>
            {roles.map(role => (
              <th key={role} className="px-6 py-6 text-[10px] font-black text-admin-text uppercase tracking-[3px] text-center bg-admin-card/50">
                {role}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-admin-border/30">
          {features.map((feature, fIdx) => (
            <React.Fragment key={fIdx}>
              <tr className="bg-admin-card/20">
                <td colSpan={5} className="px-6 py-4 text-xs font-black text-admin-primary uppercase tracking-widest bg-admin-primary/5">
                  <div className="flex items-center gap-2">
                     <Shield size={14} />
                     {feature.name}
                  </div>
                </td>
              </tr>
              {feature.permissions.map((perm, pIdx) => (
                <tr key={pIdx} className="hover:bg-white/5 transition-colors group">
                  <td className="px-10 py-5">
                    <div className="flex items-center justify-between">
                       <span className="text-xs font-bold text-admin-muted uppercase tracking-wider">{perm.replace('_', ' ')}</span>
                       <Info size={14} className="text-admin-muted opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
                    </div>
                  </td>
                  {roles.map(role => (
                    <td key={role} className="px-6 py-5 text-center">
                      <PermissionCheck role={role} perm={perm} />
                    </td>
                  ))}
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const PermissionCheck = ({ role, perm }) => {
  // Logic to determine if role has permission (simulated)
  const hasAccess = 
    role === 'Admin' || 
    (role === 'Seller' && (perm.includes('product') || perm.includes('revenue'))) ||
    (role === 'Moderator' && (perm.includes('users') || perm.includes('audit')));

  return (
    <div className="flex justify-center">
      {hasAccess ? (
        <div className="w-8 h-8 rounded-full bg-admin-primary/10 flex items-center justify-center text-admin-primary shadow-[0_0_15px_rgba(212,175,55,0.1)]">
          <CheckCircle2 size={18} strokeWidth={3} />
        </div>
      ) : (
        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-admin-muted opacity-20">
          <XCircle size={18} />
        </div>
      )}
    </div>
  );
};

export default PermissionsMatrix;
