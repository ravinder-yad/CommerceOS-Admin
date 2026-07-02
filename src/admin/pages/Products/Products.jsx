import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, Plus, LayoutGrid, List, Search, 
  Filter, Download, TrendingUp, AlertTriangle,
  ChevronRight, MoreHorizontal, Eye, Edit3, Trash2
} from 'lucide-react';

import ProductStats from './ProductStats';
import ProductTable from './ProductTable';
import ProductFilters from './ProductFilters';
import AddProduct from './AddProduct';
import api from '../../../utils/api';

const Products = () => {
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get('/products');
      setProducts(res.data.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleProductAdded = () => {
    setShowAddProduct(false);
    fetchProducts(); // Refresh list after adding
  };

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-admin-text tracking-tight">Inventory Intelligence</h1>
          <p className="text-admin-muted font-bold mt-1 uppercase text-xs tracking-widest">Futuristic Product Catalog & Stock Engine</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowAddProduct(true)}
            className="flex items-center gap-2 px-6 py-3 bg-admin-primary text-admin-text rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-admin-primary/20 hover:scale-105 transition-all"
          >
            <Plus size={18} />
            Add New Product
          </button>
          <div className="flex items-center gap-1 p-1 bg-admin-card border border-admin-border rounded-2xl">
            <button 
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-xl transition-all ${viewMode === 'table' ? 'bg-admin-primary text-admin-text shadow-lg' : 'text-admin-muted hover:text-admin-text'}`}
            >
              <List size={20} />
            </button>
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-admin-primary text-admin-text shadow-lg' : 'text-admin-muted hover:text-admin-text'}`}
            >
              <LayoutGrid size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Product Statistics */}
      <ProductStats />

      {/* Main Catalog View */}
      <div className="admin-card space-y-8 bg-admin-card/50 backdrop-blur-3xl border-none">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-admin-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search by product name, SKU or brand..." 
              className="w-full bg-admin-bg border border-admin-border rounded-2xl pl-12 pr-4 py-3.5 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold placeholder:font-normal"
            />
          </div>
          <ProductFilters />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20 text-admin-muted">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-admin-primary"></div>
          </div>
        ) : viewMode === 'table' ? (
          <ProductTable products={products} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map(p => (
              <ProductGridCard key={p._id} product={p} />
            ))}
            {products.length === 0 && (
              <div className="col-span-full text-center py-12 text-admin-muted font-bold">
                No products found. Create one!
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Product Overlay */}
      <AnimatePresence>
        {showAddProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddProduct(false)}
              className="absolute inset-0 bg-admin-text/20 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl h-screen bg-admin-bg border-l border-admin-border shadow-2xl overflow-y-auto no-scrollbar"
            >
              <AddProduct onClose={() => setShowAddProduct(false)} onSuccess={handleProductAdded} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProductGridCard = ({ product }) => (
  <div className="admin-card group p-0 overflow-hidden bg-admin-card border-none hover:-translate-y-2 transition-all duration-500 shadow-xl">
    <div className="aspect-[4/5] bg-admin-bg relative overflow-hidden">
      <img 
        src={product.images?.[0]?.url || `https://api.dicebear.com/7.x/initials/svg?seed=${product.name}&backgroundColor=0B0F19&textColor=D4AF37`} 
        alt={product.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60"
      />
      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
        <button className="p-2 bg-white/10 backdrop-blur-md rounded-xl text-admin-text hover:bg-admin-primary transition-colors"><Edit3 size={16}/></button>
        <button className="p-2 bg-white/10 backdrop-blur-md rounded-xl text-admin-text hover:bg-red-500 transition-colors"><Trash2 size={16}/></button>
      </div>
      <div className="absolute bottom-4 left-4">
        <span className="px-3 py-1 bg-green-500/10 backdrop-blur-md text-green-500 text-[8px] font-black uppercase rounded-lg border border-green-500/20">
          {product.stock > 0 ? 'Active' : 'Out of Stock'}
        </span>
      </div>
    </div>
    <div className="p-6 space-y-2">
      <p className="text-[10px] font-black text-admin-primary uppercase tracking-widest">{product.category?.name || 'Uncategorized'}</p>
      <h4 className="text-sm font-black text-admin-text leading-tight uppercase tracking-tight truncate">{product.name}</h4>
      <div className="flex items-center justify-between pt-2">
        <p className="text-lg font-black text-admin-text tracking-tighter">₹{product.price}</p>
        <p className="text-[10px] font-bold text-admin-muted uppercase">Stock: {product.stock}</p>
      </div>
    </div>
  </div>
);

export default Products;
