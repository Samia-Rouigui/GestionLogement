import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, updateProfile } from '../services/userService';
import { useAuth } from '../context/AuthContext';

const C = {
  blush: '#E8C4B8', cream: '#F2EDE4', mauve: '#9E7B7B',
  sand: '#D4C9A8', dark: '#5C4A4A', light: '#FAF7F2',
};

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ fullName: '', phone: '', city: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { logoutUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getProfile().then(data => {
      setProfile(data);
      setForm({ fullName: data.fullName, phone: data.phone || '', city: data.city || '' });
    }).catch(() => {
      logoutUser();
      navigate('/login');
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const updated = await updateProfile(form);
      setProfile(updated);
      setSuccess('Profil mis à jour avec succès !');
    } catch {
      setError('Erreur lors de la mise à jour');
    } finally {
      setLoading(false);
    }
  };

  if (!profile) return (
    <div style={{ ...s.page, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: C.mauve }}>Chargement...</p>
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.container}>
        <div style={s.header}>
          <button style={s.backBtn} onClick={() => navigate('/dashboard')}>← Retour</button>
          <h1 style={s.title}>Mon Profil</h1>
        </div>

        <div style={s.avatarSection}>
          <div style={s.avatar}>{profile.fullName?.charAt(0).toUpperCase()}</div>
          <div style={s.avatarInfo}>
            <p style={s.name}>{profile.fullName}</p>
            <span style={s.badge}>{profile.role}</span>
          </div>
        </div>

        <div style={s.emailBox}>
          <span style={s.emailLabel}>Email</span>
          <span style={s.emailVal}>{profile.email}</span>
        </div>

        {success && <div style={s.success}>{success}</div>}
        {error && <div style={s.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={s.label}>Nom complet</label>
          <input style={s.input} type="text" value={form.fullName}
            onChange={e => setForm({...form, fullName: e.target.value})} required />

          <label style={s.label}>Téléphone</label>
          <input style={s.input} type="tel" placeholder="+212 6XX XXX XXX" value={form.phone}
            onChange={e => setForm({...form, phone: e.target.value})} />

          <label style={s.label}>Ville</label>
          <input style={s.input} type="text" placeholder="Marrakech, Casablanca..." value={form.city}
            onChange={e => setForm({...form, city: e.target.value})} />

          <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
            {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
          </button>
        </form>

        <button style={s.passwordBtn} onClick={() => navigate('/reset-password')}>
          🔒 Changer le mot de passe
        </button>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#FAF7F2', padding: '20px' },
  container: { maxWidth: '500px', margin: '0 auto', background: 'white', borderRadius: '20px', padding: '32px', boxShadow: '0 8px 40px rgba(92,74,74,0.10)', border: '0.5px solid #E8C4B8' },
  header: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' },
  backBtn: { background: '#F2EDE4', border: 'none', color: '#9E7B7B', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' },
  title: { fontSize: '20px', fontWeight: '500', color: '#5C4A4A', margin: 0 },
  avatarSection: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', padding: '16px', background: '#F2EDE4', borderRadius: '12px' },
  avatar: { width: '56px', height: '56px', borderRadius: '50%', background: '#E8C4B8', color: '#5C4A4A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: '500' },
  avatarInfo: {},
  name: { fontSize: '17px', fontWeight: '500', color: '#5C4A4A', margin: '0 0 4px' },
  badge: { background: '#E8C4B8', color: '#5C4A4A', padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' },
  emailBox: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', background: '#FAF7F2', border: '0.5px solid #E8C4B8', borderRadius: '10px', marginBottom: '24px' },
  emailLabel: { fontSize: '13px', color: '#9E7B7B' },
  emailVal: { fontSize: '13px', color: '#5C4A4A', fontWeight: '500' },
  label: { display: 'block', fontSize: '13px', fontWeight: '500', color: '#5C4A4A', marginBottom: '6px' },
  input: { width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #E8C4B8', fontSize: '14px', color: '#5C4A4A', background: '#FAF7F2', marginBottom: '16px', boxSizing: 'border-box', outline: 'none' },
  btn: { width: '100%', padding: '13px', background: '#9E7B7B', color: 'white', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: '500', cursor: 'pointer' },
  passwordBtn: { width: '100%', padding: '12px', background: 'transparent', border: '0.5px solid #E8C4B8', borderRadius: '10px', color: '#9E7B7B', fontSize: '14px', cursor: 'pointer', marginTop: '12px' },
  success: { background: '#D4C9A8', color: '#5C4A4A', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' },
  error: { background: '#F2EDE4', color: '#9E7B7B', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' },
};