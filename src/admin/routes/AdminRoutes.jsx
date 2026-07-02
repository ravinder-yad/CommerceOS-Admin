import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import Dashboard from '../pages/Dashboard/Dashboard';
import Analytics from '../pages/Analytics/Analytics';
import Reports from '../pages/Reports/Reports';
import Users from '../pages/Users/Users';
import Sellers from '../pages/Sellers/Sellers';
import Roles from '../pages/Roles/Roles';
import Products from '../pages/Products/Products';
import Categories from '../pages/Categories/Categories';
import Orders from '../pages/Orders/Orders';
import { Sparkles } from 'lucide-react';

// Placeholder components for other pages
const Placeholder = ({ title }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
    <div className="w-20 h-20 bg-admin-card border border-admin-border rounded-[32px] flex items-center justify-center text-admin-primary mb-6 animate-pulse">
      <Sparkles size={40} />
    </div>
    <h2 className="text-3xl font-black text-admin-text mb-2">{title}</h2>
    <p className="text-admin-muted font-bold uppercase text-xs tracking-widest">This module is under advanced development ⚡</p>
  </div>
);

const AdminRoutes = () => {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/users" element={<Users />} />
        <Route path="/sellers" element={<Sellers />} />
        <Route path="/roles" element={<Roles />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/notifications" element={<Placeholder title="Notifications Hub" />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/payments" element={<Placeholder title="Financial Console" />} />
        <Route path="/ai-assistant" element={<Placeholder title="AI Command Center" />} />
        <Route path="/settings" element={<Placeholder title="System Settings" />} />
        {/* Add more routes as needed */}
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminRoutes;
