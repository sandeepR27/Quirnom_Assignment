import { useState } from 'react';
import { z } from 'zod';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['USER','MERCHANT'])
});

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'USER' as 'USER'|'MERCHANT' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) { setError('Please fill all fields correctly'); return; }
    setLoading(true); setError('');
    try {
      const res = await api.post('/api/auth/register', parsed.data);
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="container">
      <h2>Create account</h2>
      <form onSubmit={onSubmit} className="card">
        <label>Name<input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required /></label>
        <label>Email<input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required /></label>
        <label>Password<input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required /></label>
        <label>Role
          <select value={form.role} onChange={e=>setForm({...form, role: e.target.value as any})}>
            <option value="USER">User</option>
            <option value="MERCHANT">Merchant</option>
          </select>
        </label>
        {error && <div className="error">{error}</div>}
        <button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
      </form>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
