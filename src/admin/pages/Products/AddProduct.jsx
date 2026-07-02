import React, { useState, useEffect } from 'react';
import { 
  X, Image as ImageIcon, Sparkles, Save, 
  ChevronRight, Info, Plus, Globe, 
  Settings, Box, DollarSign, Layers
} from 'lucide-react';
import api from '../../../utils/api';

const AddProduct = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: ''
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data.data);
      } catch (err) {
        console.error('Failed to fetch categories', err);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.name || !formData.description || !formData.price || !formData.category) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    try {
      await api.post('/products', {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock || 0)
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to add product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 space-y-10 min-h-screen pb-32 relative">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-admin-border pb-8">
        <div>
          <h2 className="text-3xl font-black text-admin-text tracking-tight uppercase">Assemble Product</h2>
          <p className="text-[10px] font-black text-admin-primary uppercase tracking-[3px] mt-1">Catalog Integration Pipeline</p>
        </div>
        <button 
          onClick={onClose}
          type="button"
          className="w-12 h-12 rounded-full bg-admin-bg border border-admin-border flex items-center justify-center text-admin-muted hover:text-admin-text transition-all hover:rotate-90"
        >
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Form Area */}
        <div className="lg:col-span-2 space-y-12">
          
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-sm font-bold uppercase tracking-widest">
              {error}
            </div>
          )}

          {/* Identification Section */}
          <section className="space-y-6">
            <h3 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px] flex items-center gap-2">
               <Box size={14} className="text-admin-primary" />
               Basic Identification
            </h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest ml-1">Product Signature Name *</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter high-fidelity product name..." 
                  className="w-full bg-admin-card border border-admin-border rounded-2xl px-6 py-4 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold placeholder:font-normal"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest ml-1">Narrative Description *</label>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Describe the product experience and craftsmanship..." 
                  className="w-full bg-admin-card border border-admin-border rounded-2xl px-6 py-4 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold no-scrollbar resize-none"
                />
              </div>
            </div>
          </section>

          {/* Pricing & Logic */}
          <section className="space-y-6">
             <h3 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px] flex items-center gap-2">
               <DollarSign size={14} className="text-admin-primary" />
               Commercial Configuration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                 <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest ml-1">Luxury List Price (INR) *</label>
                 <input 
                   type="number" 
                   name="price"
                   value={formData.price}
                   onChange={handleChange}
                   className="w-full bg-admin-card border border-admin-border rounded-2xl px-6 py-4 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold" 
                 />
               </div>
               <div className="space-y-2">
                 <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest ml-1">Initial Stock Capacity</label>
                 <input 
                   type="number" 
                   name="stock"
                   value={formData.stock}
                   onChange={handleChange}
                   className="w-full bg-admin-card border border-admin-border rounded-2xl px-6 py-4 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold" 
                 />
               </div>
            </div>
          </section>

          {/* AI Generation Hook */}
          <div className="p-8 rounded-[32px] bg-gradient-to-br from-admin-primary/10 to-transparent border border-admin-primary/20 flex flex-col md:flex-row items-center gap-6 group">
             <div className="w-16 h-16 rounded-[24px] bg-admin-primary flex items-center justify-center text-admin-text shrink-0 shadow-xl shadow-admin-primary/20 group-hover:scale-110 transition-transform">
                <Sparkles size={32} />
             </div>
             <div className="flex-1">
                <h4 className="text-sm font-black text-admin-text uppercase tracking-tight">AI Content Pipeline</h4>
                <p className="text-[10px] font-bold text-admin-muted uppercase mt-1 leading-relaxed">
                  Generate SEO-optimized titles, descriptions, and tag recommendations using Commerce Intelligence AI.
                </p>
             </div>
             <button type="button" className="px-6 py-3 bg-white/5 border border-admin-primary/30 text-admin-primary rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-admin-primary hover:text-admin-text transition-all shrink-0">
                Generate Narratives
             </button>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-10">
           {/* Image Upload Area */}
           <section className="space-y-6">
              <h3 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">Visual Assets</h3>
              <div className="aspect-square rounded-[32px] border-2 border-dashed border-admin-border flex flex-col items-center justify-center p-8 text-center hover:border-admin-primary/50 transition-all cursor-pointer group">
                 <div className="w-16 h-16 rounded-full bg-admin-card flex items-center justify-center text-admin-muted mb-4 group-hover:text-admin-primary transition-colors">
                    <ImageIcon size={32} />
                 </div>
                 <p className="text-[10px] font-black text-admin-text uppercase tracking-widest">Upload Key Asset</p>
                 <p className="text-[8px] font-bold text-admin-muted uppercase mt-2">High-res PNG or JPG (Max 5MB)</p>
              </div>
           </section>

           {/* Classification */}
           <section className="space-y-6">
              <h3 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">Classification</h3>
              <div className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-admin-muted uppercase tracking-widest ml-1">Engine Category *</label>
                    <select 
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full bg-admin-card border border-admin-border rounded-2xl px-6 py-4 text-sm text-admin-text outline-none focus:border-admin-primary/30 transition-all font-bold appearance-none"
                    >
                       <option value="">Select Category...</option>
                       {categories.map(c => (
                         <option key={c._id} value={c._id}>{c.name}</option>
                       ))}
                    </select>
                 </div>
              </div>
           </section>

           {/* SEO / Global */}
           <section className="space-y-6">
              <h3 className="text-[10px] font-black text-admin-muted uppercase tracking-[3px]">Global SEO</h3>
              <div className="p-6 rounded-[24px] bg-admin-card border border-admin-border space-y-4">
                 <div className="flex items-center gap-2">
                    <Globe size={14} className="text-admin-primary" />
                    <span className="text-[10px] font-black text-admin-text uppercase tracking-widest">Public Reach</span>
                 </div>
                 <p className="text-[10px] font-bold text-admin-muted uppercase leading-relaxed">
                    Auto-generating meta tags and OpenGraph data for marketplace indexing.
                 </p>
              </div>
           </section>
        </div>

        {/* Floating Footer Actions */}
        <div className="fixed bottom-10 right-10 left-auto z-[110] flex items-center gap-4 animate-in fade-in slide-in-from-right-10 duration-700">
           <button 
             type="button"
             onClick={onClose}
             className="px-10 py-5 bg-admin-card border border-admin-border text-admin-muted rounded-[24px] text-xs font-black uppercase tracking-[3px] hover:text-admin-text hover:bg-admin-card transition-all"
           >
             Discard Changes
           </button>
           <button 
             type="submit" 
             disabled={loading}
             className="flex items-center gap-3 px-12 py-5 bg-admin-primary text-admin-text rounded-[24px] text-xs font-black uppercase tracking-[3px] shadow-2xl shadow-admin-primary/40 hover:scale-105 transition-all active:scale-95 disabled:opacity-50"
           >
             <Save size={20} />
             {loading ? 'Initializing...' : 'Initialize Catalog'}
           </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
