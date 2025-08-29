import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar(){
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/">Quirnom Shop</Link>
        <Link to="/products">Products</Link>
      </div>
      <div className="nav-right">
        {user ? (
          <>
            <span>Hi, {user.name} ({user.role.toLowerCase()})</span>
            {user.role === 'MERCHANT' && (
              <Link to="/merchant" className="btn">Dashboard</Link>
            )}
            <button onClick={() => { logout(); navigate('/'); }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
