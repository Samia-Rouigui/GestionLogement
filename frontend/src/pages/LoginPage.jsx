import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import logoImg from '../assets/logo.png';
import heroImg from '../assets/img1.png';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await login(form);
      loginUser(data);
      if (data.role === 'OWNER') {
        navigate('/rooms');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError('Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>

        {/* ── LEFT PANEL ── */}
        <div style={s.left}>
          <img src={heroImg} alt="" style={s.heroBg} />
          <div style={s.leftOverlay} />
          <div style={s.leftContent}>
            <img src={logoImg} alt="GlamRoom" style={s.logo} />
            <div style={s.leftDeco}>
              <div style={s.decoLine} />
              <div style={s.decoDot} />
              <div style={s.decoLine} />
            </div>
            <p style={s.tagline}>Trouvez votre espace idéal,{'\n'}avec style et confort.</p>
          </div>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div style={s.right}>
          <div style={s.formHeader}>
            <h1 style={s.formTitle}>Bon retour parmi nous</h1>
            <p style={s.formSub}>Connectez-vous à votre compte</p>
          </div>

          {error && <div style={s.error}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <label style={s.label}>Email</label>
            <div style={s.fieldWrap}>
              <input
                style={s.input}
                type="email"
                placeholder="votre@email.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <label style={s.label}>Mot de passe</label>
            <div style={s.fieldWrap}>
              <input
                style={s.input}
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
              <div style={s.forgotWrap}>
                <Link to="/forgot-password" style={s.forgot}>Mot de passe oublié ?</Link>
              </div>
            </div>

            <button
              style={{ ...s.btn, opacity: loading ? 0.7 : 1 }}
              type="submit"
              disabled={loading}
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <p style={s.foot}>
            Pas encore de compte ?{' '}
            <Link to="/register" style={s.footLink}>S'inscrire</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: '100vh',
    background: '#FAF7F2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  card: {
    display: 'flex',
    width: '100%',
    maxWidth: '860px',
    minHeight: '520px',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 12px 48px rgba(92,74,74,0.13)',
    border: '0.5px solid #E8C4B8',
  },
  left: {
    flex: '0 0 300px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',      /* ✅ centré verticalement */
    justifyContent: 'center',  /* ✅ centré horizontalement */
  },
  heroBg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  leftOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(150deg, rgba(92,74,74,0.42) 0%, rgba(158,123,123,0.35) 100%)',
  },
  leftContent: {
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',      /* ✅ centré */
    textAlign: 'center',       /* ✅ texte centré */
    padding: '32px 24px',
  },
  logo: {
    width: '160px',
    maxWidth: '80%',
    height: 'auto',
    objectFit: 'contain',
    marginBottom: '18px',
  },
  leftDeco: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
    marginBottom: '14px',
  },
  decoLine: { width: '28px', height: '1px', background: 'rgba(255,255,255,0.65)' },
  decoDot: { width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(255,255,255,0.8)' },
  tagline: {
    fontSize: '13px',
    color: '#ffffff',
    lineHeight: 1.8,
    whiteSpace: 'pre-line',
    fontWeight: '500',
    textShadow: '0 1px 6px rgba(0,0,0,0.35)',
    margin: 0,
    textAlign: 'center',
  },
  right: {
    flex: 1,
    background: 'white',
    padding: '48px 44px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  formHeader: { marginBottom: '28px' },
  formTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#5C4A4A',
    margin: '0 0 6px',
  },
  formSub: { fontSize: '13px', color: '#9E7B7B', margin: 0 },
  label: {
    display: 'block',
    fontSize: '11px',
    fontWeight: '600',
    color: '#5C4A4A',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    marginBottom: '7px',
  },
  fieldWrap: { position: 'relative', marginBottom: '18px' },
  input: {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '10px',
    border: '1px solid #E8C4B8',
    fontSize: '14px',
    color: '#5C4A4A',
    background: '#FAF7F2',
    boxSizing: 'border-box',
    outline: 'none',
  },
  forgotWrap: {
    textAlign: 'right',
    marginTop: '8px',
  },
  forgot: {
    fontSize: '12px',
    color: '#9E7B7B',
    textDecoration: 'none',
  },
  btn: {
    width: '100%',
    padding: '14px',
    background: '#9E7B7B',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    marginTop: '4px',
  },
  error: {
    background: '#F2EDE4',
    color: '#9E7B7B',
    padding: '10px 14px',
    borderRadius: '10px',
    fontSize: '13px',
    marginBottom: '16px',
    border: '0.5px solid #E8C4B8',
  },
  foot: {
    textAlign: 'center',
    fontSize: '13px',
    color: '#B0A89A',
    marginTop: '20px',
    marginBottom: 0,
  },
  footLink: { color: '#9E7B7B', textDecoration: 'none', fontWeight: '500' },
};