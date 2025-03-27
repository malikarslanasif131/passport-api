import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { saveToken } = useAuth();
  const navigate = useNavigate();
  const [form,  setForm]  = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await login(form);
      saveToken(res.data.token);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Welcome back</h1>
        <p style={styles.sub}>Sign in to your account</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={styles.link}>
          No account?{' '}
          <Link to="/register" style={styles.anchor}>Register</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page:   { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f1117' },
  card:   { background: '#1a1d27', borderRadius: 16, padding: '2.5rem', width: '100%', maxWidth: 400, boxShadow: '0 8px 32px rgba(0,0,0,0.4)' },
  title:  { color: '#fff', fontSize: '1.75rem', fontWeight: 700, margin: 0 },
  sub:    { color: '#6b7280', marginTop: 6, marginBottom: 24 },
  error:  { background: '#3b1a1a', color: '#f87171', border: '1px solid #7f1d1d', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: 16, fontSize: 14 },
  form:   { display: 'flex', flexDirection: 'column', gap: 14 },
  input:  { background: '#252836', border: '1px solid #2d3748', borderRadius: 8, padding: '0.75rem 1rem', color: '#fff', fontSize: 15, outline: 'none' },
  btn:    { background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '0.85rem', fontSize: 15, fontWeight: 600, cursor: 'pointer', marginTop: 4 },
  link:   { textAlign: 'center', color: '#6b7280', marginTop: 20, fontSize: 14 },
  anchor: { color: '#6366f1', textDecoration: 'none', fontWeight: 600 },
};