import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { saveToken } = useAuth();
  const navigate = useNavigate();
  const [form,   setForm]   = useState({ name: '', email: '', password: '', password_confirmation: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const res = await register(form);
      saveToken(res.data.token);
      navigate('/profile');
    } catch (err) {
      // Laravel validation returns errors as { errors: { field: [msg] } }
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        setErrors({ general: err.response?.data?.message || 'Registration failed.' });
      }
    } finally {
      setLoading(false);
    }
  };

  const fieldError = (field) =>
    errors[field] ? <span style={styles.fieldErr}>{errors[field][0]}</span> : null;

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create account</h1>
        <p style={styles.sub}>Get started today</p>

        {errors.general && <div style={styles.error}>{errors.general}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div>
            <input style={styles.input} name="name"     placeholder="Full Name" value={form.name}     onChange={handleChange} required />
            {fieldError('name')}
          </div>
          <div>
            <input style={styles.input} name="email"    type="email" placeholder="Email" value={form.email}    onChange={handleChange} required />
            {fieldError('email')}
          </div>
          <div>
            <input style={styles.input} name="password" type="password" placeholder="Password (min 8)" value={form.password} onChange={handleChange} required />
            {fieldError('password')}
          </div>
          <div>
            <input style={styles.input} name="password_confirmation" type="password" placeholder="Confirm Password" value={form.password_confirmation} onChange={handleChange} required />
          </div>

          <button style={styles.btn} type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p style={styles.link}>
          Have an account?{' '}
          <Link to="/login" style={styles.anchor}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page:     { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f1117' },
  card:     { background: '#1a1d27', borderRadius: 16, padding: '2.5rem', width: '100%', maxWidth: 400, boxShadow: '0 8px 32px rgba(0,0,0,0.4)' },
  title:    { color: '#fff', fontSize: '1.75rem', fontWeight: 700, margin: 0 },
  sub:      { color: '#6b7280', marginTop: 6, marginBottom: 24 },
  error:    { background: '#3b1a1a', color: '#f87171', border: '1px solid #7f1d1d', borderRadius: 8, padding: '0.75rem 1rem', marginBottom: 16, fontSize: 14 },
  form:     { display: 'flex', flexDirection: 'column', gap: 14 },
  input:    { background: '#252836', border: '1px solid #2d3748', borderRadius: 8, padding: '0.75rem 1rem', color: '#fff', fontSize: 15, outline: 'none', width: '100%', boxSizing: 'border-box' },
  fieldErr: { color: '#f87171', fontSize: 12, marginTop: 4, display: 'block' },
  btn:      { background: '#6366f1', color: '#fff', border: 'none', borderRadius: 8, padding: '0.85rem', fontSize: 15, fontWeight: 600, cursor: 'pointer', marginTop: 4 },
  link:     { textAlign: 'center', color: '#6b7280', marginTop: 20, fontSize: 14 },
  anchor:   { color: '#6366f1', textDecoration: 'none', fontWeight: 600 },
};