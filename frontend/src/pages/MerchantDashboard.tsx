import { useState, useEffect } from 'react';
import type { ChangeEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';

interface Product {
  _id: string;
  title: string;
  description: string;
  category: string;
  subcategory?: string;
  price: number;
  location?: string;
  images: string[];
}

export default function MerchantDashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    subcategory: '',
    price: '',
    location: '',
    images: [] as string[]
  });

  const categories = ['Fashion', 'Electronics', 'Home', 'Sports', 'Books'];
  const subcategories = {
    Fashion: ['Clothing', 'Shoes', 'Accessories'],
    Electronics: ['Phones', 'Laptops', 'Gadgets'],
    Home: ['Furniture', 'Decor', 'Kitchen'],
    Sports: ['Fitness', 'Outdoor', 'Team Sports'],
    Books: ['Fiction', 'Non-Fiction', 'Academic']
  } as const;

  useEffect(() => {
    if (user?.role === 'MERCHANT') {
      fetchMyProducts();
    }
  }, [user]);

  const fetchMyProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/products/me/list');
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      const payload = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        subcategory: formData.subcategory || undefined,
        price: Number(formData.price),
        location: formData.location || undefined,
        images: formData.images,
      };
      if (editingProduct) {
        await api.put(`/api/products/${editingProduct._id}`, payload);
      } else {
        await api.post('/api/products', payload);
      }
      resetForm();
      fetchMyProducts();
    } catch (error) {
      console.error('Failed to save product:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      description: product.description,
      category: product.category,
      subcategory: product.subcategory || '',
      price: product.price.toString(),
      location: product.location || '',
      images: product.images
    });
    setShowForm(true);
  };

  const handleDelete = async (productId: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/api/products/${productId}`);
        fetchMyProducts();
      } catch (error) {
        console.error('Failed to delete product:', error);
      }
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const form = new FormData();
      form.append('file', file);
      // Let axios set the correct multipart boundary automatically
      const res = await api.post('/api/upload/image', form);
      setFormData(prev => ({ ...prev, images: [...prev.images, res.data.url] }));
    } catch (err) {
      console.error('Image upload failed', err);
      alert('Image upload failed');
    } finally {
      e.target.value = '';
    }
  };

  const removeImage = (url: string) => {
    setFormData(prev => ({ ...prev, images: prev.images.filter(u => u !== url) }));
  }

  const resetForm = () => {
    setShowForm(false);
    setEditingProduct(null);
    setFormData({ title: '', description: '', category: '', subcategory: '', price: '', location: '', images: [] });
  };

  if (user?.role !== 'MERCHANT') {
    return <div className="container"><div className="error">Access denied. Merchant only.</div></div>;
  }

  if (loading) return <div className="container"><div className="loading">Loading your products...</div></div>;

  return (
    <div className="container">
      <div className="dashboard-header">
        <h2>Merchant Dashboard</h2>
        <button onClick={() => setShowForm(true)} className="btn">Add New Product</button>
      </div>

      {showForm && (
        <div className="product-form card">
          <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Title<input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required /></label>
              <label>Category
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value, subcategory: ''})} required>
                  <option value="">Select Category</option>
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </label>
            </div>
            <div className="form-row">
              <label>Subcategory
                <select value={formData.subcategory} onChange={e => setFormData({...formData, subcategory: e.target.value})}>
                  <option value="">Select Subcategory</option>
                  {formData.category && subcategories[formData.category as keyof typeof subcategories]?.map(sub => 
                    <option key={sub} value={sub}>{sub}</option>
                  )}
                </select>
              </label>
              <label>Price<input type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required /></label>
            </div>
            <div className="form-row">
              <label>Location<input type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} /></label>
            </div>
            <label>Description<textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required rows={3} /></label>

            <div className="form-row">
              <div>
                <label>Images</label>
                <input type="file" accept="image/*" onChange={handleFileChange} />
                <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginTop:8 }}>
                  {formData.images.map((url) => (
                    <div key={url} style={{ position:'relative' }}>
                      <img src={url} alt="preview" style={{ width:96, height:96, objectFit:'cover', borderRadius:6, border:'1px solid #333' }} />
                      <button type="button" className="btn-small btn-danger" onClick={() => removeImage(url)} style={{ position:'absolute', top:4, right:4 }}>x</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn" disabled={saving}>{saving ? 'Saving...' : (editingProduct ? 'Update Product' : 'Add Product')}</button>
              <button type="button" onClick={resetForm} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="my-products">
        <h3>My Products ({products.length})</h3>
        {products.length === 0 ? (
          <div className="no-products">You haven't added any products yet.</div>
        ) : (
          <div className="products-list">
            {products.map(product => (
              <div key={product._id} className="product-item card">
                <div className="product-header">
                  <h4>{product.title}</h4>
                  <div className="product-actions">
                    <button onClick={() => handleEdit(product)} className="btn-small">Edit</button>
                    <button onClick={() => handleDelete(product._id)} className="btn-small btn-danger">Delete</button>
                  </div>
                </div>
                <p className="description">{product.description}</p>
                <div className="product-meta">
                  <span className="category">{product.category}</span>
                  {product.subcategory && <span className="subcategory">{product.subcategory}</span>}
                  <span className="price">${product.price}</span>
                  {product.location && <span className="location">📍 {product.location}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
