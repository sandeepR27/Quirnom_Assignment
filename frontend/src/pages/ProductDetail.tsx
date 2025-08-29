import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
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
  createdAt: string;
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      setError('Product not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container"><div className="loading">Loading product...</div></div>;
  if (error || !product) return <div className="container"><div className="error">{error || 'Product not found'}</div></div>;

  return (
    <div className="container">
      <Link to="/products" className="back-link">← Back to Products</Link>
      
      <div className="product-detail">
        <div className="product-images">
          {product.images.length > 0 ? (
            <img src={product.images[0]} alt={product.title} className="main-image" />
          ) : (
            <div className="no-image">No image available</div>
          )}
        </div>
        
        <div className="product-info">
          <h1>{product.title}</h1>
          <div className="price">${product.price}</div>
          <p className="description">{product.description}</p>
          
          <div className="product-meta">
            <div className="meta-item">
              <strong>Category:</strong> {product.category}
            </div>
            {product.subcategory && (
              <div className="meta-item">
                <strong>Subcategory:</strong> {product.subcategory}
              </div>
            )}
            {product.location && (
              <div className="meta-item">
                <strong>Location:</strong> 📍 {product.location}
              </div>
            )}
            <div className="meta-item">
              <strong>Seller:</strong> {product.merchant.name}
            </div>
            <div className="meta-item">
              <strong>Listed:</strong> {new Date(product.createdAt).toLocaleDateString()}
            </div>
          </div>
          
          <div className="product-actions">
            <button className="btn btn-primary">Contact Seller</button>
            <button className="btn btn-secondary">Save to Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
}
