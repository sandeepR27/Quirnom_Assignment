import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
  merchant: { _id: string; name: string };
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [filters, setFilters] = useState({
    q: '',
    category: '',
    subcategory: '',
    minPrice: '',
    maxPrice: '',
    location: '',
    sort: 'newest'
  });

  const categories = ['Fashion', 'Electronics', 'Home', 'Sports', 'Books'];
  const subcategories = {
    Fashion: ['Clothing', 'Shoes', 'Accessories'],
    Electronics: ['Phones', 'Laptops', 'Gadgets'],
    Home: ['Furniture', 'Decor', 'Kitchen'],
    Sports: ['Fitness', 'Outdoor', 'Team Sports'],
    Books: ['Fiction', 'Non-Fiction', 'Academic']
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [filters]);

  const fetchProducts = async (pageNum = page) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value as string);
      });
      params.append('page', String(pageNum));
      params.append('limit', '12');
      
      const response = await api.get(`/api/products?${params}`);
      setProducts(response.data.items);
      setPage(response.data.page);
      setPages(response.data.pages);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const goToPage = (p: number) => {
    const next = Math.min(Math.max(1, p), pages);
    setPage(next);
    fetchProducts(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <div className="container"><div className="loading">Loading products...</div></div>;

  return (
    <div className="container">
      <h2>Products</h2>
      
      {/* Filters */}
      <div className="filters card">
        <h3>Filters</h3>
        <div className="filter-grid">
          <div>
            <label>Search<input type="text" placeholder="Search products..." value={filters.q} onChange={e => handleFilterChange('q', e.target.value)} /></label>
          </div>
          <div>
            <label>Category
              <select value={filters.category} onChange={e => handleFilterChange('category', e.target.value)}>
                <option value="">All Categories</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </label>
          </div>
          <div>
            <label>Subcategory
              <select value={filters.subcategory} onChange={e => handleFilterChange('subcategory', e.target.value)}>
                <option value="">All Subcategories</option>
                {filters.category && subcategories[filters.category as keyof typeof subcategories]?.map(sub => 
                  <option key={sub} value={sub}>{sub}</option>
                )}
              </select>
            </label>
          </div>
          <div>
            <label>Min Price<input type="number" placeholder="Min" value={filters.minPrice} onChange={e => handleFilterChange('minPrice', e.target.value)} /></label>
          </div>
          <div>
            <label>Max Price<input type="number" placeholder="Max" value={filters.maxPrice} onChange={e => handleFilterChange('maxPrice', e.target.value)} /></label>
          </div>
          <div>
            <label>Location<input type="text" placeholder="Location" value={filters.location} onChange={e => handleFilterChange('location', e.target.value)} /></label>
          </div>
          <div>
            <label>Sort By
              <select value={filters.sort} onChange={e => handleFilterChange('sort', e.target.value)}>
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {products.length === 0 ? (
          <div className="no-products">No products found</div>
        ) : (
          products.map(product => (
            <div key={product._id} className="product-card card">
              {product.images[0] && (
                <img src={product.images[0]} alt={product.title} className="product-image" />
              )}
              <div className="product-info">
                <h3>{product.title}</h3>
                <p className="description">{product.description}</p>
                <div className="product-meta">
                  <span className="category">{product.category}</span>
                  {product.subcategory && <span className="subcategory">{product.subcategory}</span>}
                  {product.location && <span className="location">📍 {product.location}</span>}
                </div>
                <div className="price-merchant">
                  <span className="price">${product.price}</span>
                  <span className="merchant">by {product.merchant.name}</span>
                </div>
                <Link to={`/product/${product._id}`} className="btn">View Details</Link>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {pages > 1 && (
        <div style={{ display:'flex', justifyContent:'center', gap:8, marginTop:24 }}>
          <button onClick={() => goToPage(page - 1)} disabled={page <= 1}>Prev</button>
          <span style={{ alignSelf:'center' }}>Page {page} of {pages}</span>
          <button onClick={() => goToPage(page + 1)} disabled={page >= pages}>Next</button>
        </div>
      )}
    </div>
  );
}
