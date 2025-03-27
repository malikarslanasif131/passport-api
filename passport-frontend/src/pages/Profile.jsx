import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { profile, logout } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { clearAuth, setUser, user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  useEffect(() => {
    profile()
      .then((res) => setUser(res.data.user))
      .catch(() => { clearAuth(); navigate('/login'); })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    try { await logout(); } catch (_) {}
    clearAuth();
    navigate('/login');
  };

  if (loading) return <div style={styles.center}><div style={styles.spinner} /></div>;
  if (error)   return <div style={styles.center}><p style={{ color: '#f87171' }}>{error}</p></div>;

  const initial = user?.name?.[0]?.toUpperCase() || '?';

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Avatar */}
        <div style={styles.avatar}>{initial}</div>

        <h2 style={styles.name}>{user?.name}</h2>
        <p style={styles.email}>{user?.email}</p>

        <div style={styles.infoBox}>
          <Row label="User ID"   value={`#${user?.id}`} />
          <Row label="Account"   value="Active" green />
          <Row label="Member since" value={new Date(user?.created_at).toLocaleDateString()} />
        </div>

        <button style={styles.btn} onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
}

function Row({ label, value, green }) {
  return (
    <div style={styles.row}>
      <span style={styles.rowLabel}>{label}</span>
      <span style={{ ...styles.rowValue, color: green ? '#34d399' : '#e5e7eb' }}>{value}</span>
    </div>
  );
}

const styles = {
  page:      { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f1117' },
  center:    { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f1117' },
  card:      { background: '#1a1d27', borderRadius: 16, padding: '2.5rem', width: '100%', maxWidth: 420, boxShadow: '0 8px 32px rgba(0,0,0,0.4)', textAlign: 'center' },
  avatar:    { width: 72, height: 72, borderRadius: '50%', background: '#6366f1', color: '#fff', fontSize: '1.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' },
  name:      { color: '#fff', fontSize: '1.4rem', fontWeight: 700, margin: 0 },
  email:     { color: '#6b7280', marginTop: 4, marginBottom: 24 },
  infoBox:   { background: '#252836', borderRadius: 10, padding: '1rem 1.25rem', marginBottom: 24, textAlign: 'left' },
  row:       { display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #2d3748' },
  rowLabel:  { color: '#6b7280', fontSize: 14 },
  rowValue:  { fontSize: 14, fontWeight: 500 },
  btn:       { background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', borderRadius: 8, padding: '0.75rem 2rem', fontSize: 15, fontWeight: 600, cursor: 'pointer', width: '100%' },
  spinner:   { width: 36, height: 36, border: '3px solid #2d3748', borderTop: '3px solid #6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },
};