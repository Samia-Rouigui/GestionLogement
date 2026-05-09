import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/authService';
import { useAuth } from '../context/AuthContext';

const C = {
  blush: '#E8C4B8', cream: '#F2EDE4', mauve: '#9E7B7B',
  sand: '#D4C9A8', dark: '#5C4A4A', light: '#FAF7F2',
};

export default function RegisterPage() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'CLIENT' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await register(form);
      loginUser(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.logo}>🏠</div>
        <h1 style={s.brand}>KotbiHousing</h1>
        <p style={s.sub}>Créez votre compte</p>

        {error && <div style={s.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={s.label}>Nom complet</label>
          <input style={s.input} type="text" placeholder="Votre nom complet"
            value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} required />

          <label style={s.label}>Email</label>
          <input style={s.input} type="email" placeholder="votre@email.com"
            value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />

          <label style={s.label}>Mot de passe</label>
          <input style={s.input} type="password" placeholder="Minimum 6 caractères"
            value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />

          <label style={s.label}>Je suis</label>
          <div style={s.roleGroup}>
            {[
              { val: 'CLIENT', label: '👤 Client', desc: 'Je cherche une chambre' },
              { val: 'OWNER', label: '🏠 Propriétaire', desc: 'Je loue des chambres' },
            ].map(r => (
              <div key={r.val}
                style={{ ...s.roleCard, ...(form.role === r.val ? s.roleActive : {}) }}
                onClick={() => setForm({...form, role: r.val})}>
                <div style={s.roleLabel}>{r.label}</div>
                <div style={s.roleDesc}>{r.desc}</div>
              </div>
            ))}
          </div>

          <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
            {loading ? 'Inscription...' : 'S\'inscrire'}
          </button>
        </form>

        <p style={s.foot}>
          Déjà un compte ?{' '}
          <Link to="/login" style={{ color: C.mauve, textDecoration: 'none', fontWeight: '500' }}>
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#FAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' },
  card: { background: 'white', borderRadius: '20px', padding: '40px 36px', width: '100%', maxWidth: '420px', boxShadow: '0 8px 40px rgba(92,74,74,0.10)', border: '0.5px solid #E8C4B8' },
  logo: { fontSize: '40px', textAlign: 'center', marginBottom: '8px' },
  brand: { fontSize: '24px', fontWeight: '500', color: '#5C4A4A', textAlign: 'center', margin: '0 0 6px' },
  sub: { fontSize: '14px', color: '#9E7B7B', textAlign: 'center', margin: '0 0 28px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '500', color: '#5C4A4A', marginBottom: '6px' },
  input: { width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #E8C4B8', fontSize: '14px', color: '#5C4A4A', background: '#FAF7F2', marginBottom: '16px', boxSizing: 'border-box', outline: 'none' },
  roleGroup: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' },
  roleCard: { padding: '12px', borderRadius: '10px', border: '1.5px solid #E8C4B8', cursor: 'pointer', background: '#FAF7F2' },
  roleActive: { border: '1.5px solid #9E7B7B', background: '#F2EDE4' },
  roleLabel: { fontSize: '14px', fontWeight: '500', color: '#5C4A4A', marginBottom: '3px' },
  roleDesc: { fontSize: '11px', color: '#9E7B7B' },
  btn: { width: '100%', padding: '13px', background: '#9E7B7B', color: 'white', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: '500', cursor: 'pointer', marginTop: '4px' },
  error: { background: '#F2EDE4', color: '#9E7B7B', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px', border: '0.5px solid #E8C4B8' },
  foot: { textAlign: 'center', fontSize: '13px', color: '#B0A89A', marginTop: '20px', marginBottom: 0 },
};