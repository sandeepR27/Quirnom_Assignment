import { Routes, Route, Navigate, BrowserRouter, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import MerchantDashboard from './pages/MerchantDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function Home(){
  return (
    <div className="container">
      <h2>Welcome to Quirnom Shop</h2>
      <p>Discover amazing products from trusted merchants.</p>
      <div className="home-actions">
        <Link to="/products" className="btn btn-large">Browse Products</Link>
        <Link to="/register" className="btn btn-secondary btn-large">Join as Merchant</Link>
      </div>
    </div>
  );
}

export default function App(){
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/merchant" element={<ProtectedRoute role="MERCHANT"><MerchantDashboard /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
