import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { changePassword } from '../services/passwordService';

export default function ResetPasswordPage() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.newPassword !== form.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }
    if (form.newPassword.length < 6) {
      setError('Le nouveau mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setLoading(true);
    try {
      await changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword
      });
      setSuccess('Mot de passe modifié avec succès !');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => navigate('/profile'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Mot de passe actuel incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.page}>
      <div style={s.container}>
        <div style={s.header}>
          <button style={s.backBtn} onClick={() => navigate('/profile')}>← Retour</button>
          <h1 style={s.title}>Changer le mot de passe</h1>
        </div>

        <div style={s.iconBox}>🔒</div>

        {success && <div style={s.success}>{success}</div>}
        {error && <div style={s.error}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={s.label}>Mot de passe actuel</label>
          <input style={s.input} type="password" placeholder="••••••••"
            value={form.currentPassword}
            onChange={e => setForm({...form, currentPassword: e.target.value})} required />

          <div style={s.divider} />

          <label style={s.label}>Nouveau mot de passe</label>
          <input style={s.input} type="password" placeholder="Minimum 6 caractères"
            value={form.newPassword}
            onChange={e => setForm({...form, newPassword: e.target.value})} required />

          <label style={s.label}>Confirmer le nouveau mot de passe</label>
          <input style={{
            ...s.input,
            borderColor: form.confirmPassword && form.newPassword !== form.confirmPassword ? '#dc2626' : '#E8C4B8'
          }}
            type="password" placeholder="Répétez le nouveau mot de passe"
            value={form.confirmPassword}
            onChange={e => setForm({...form, confirmPassword: e.target.value})} required />

          {form.confirmPassword && form.newPassword !== form.confirmPassword && (
            <p style={{ color: '#dc2626', fontSize: '12px', marginTop: '-12px', marginBottom: '12px' }}>
              Les mots de passe ne correspondent pas
            </p>
          )}

          <button style={{ ...s.btn, opacity: loading ? 0.7 : 1 }} type="submit" disabled={loading}>
            {loading ? 'Modification...' : 'Modifier le mot de passe'}
          </button>
        </form>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: '#FAF7F2', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  container: { background: 'white', borderRadius: '20px', padding: '32px', width: '100%', maxWidth: '420px', boxShadow: '0 8px 40px rgba(92,74,74,0.10)', border: '0.5px solid #E8C4B8' },
  header: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' },
  backBtn: { background: '#F2EDE4', border: 'none', color: '#9E7B7B', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' },
  title: { fontSize: '18px', fontWeight: '500', color: '#5C4A4A', margin: 0 },
  iconBox: { fontSize: '40px', textAlign: 'center', marginBottom: '24px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '500', color: '#5C4A4A', marginBottom: '6px' },
  input: { width: '100%', padding: '11px 14px', borderRadius: '10px', border: '1px solid #E8C4B8', fontSize: '14px', color: '#5C4A4A', background: '#FAF7F2', marginBottom: '16px', boxSizing: 'border-box', outline: 'none' },
  divider: { height: '1px', background: '#F2EDE4', margin: '8px 0 20px' },
  btn: { width: '100%', padding: '13px', background: '#9E7B7B', color: 'white', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: '500', cursor: 'pointer', marginTop: '4px' },
  success: { background: '#D4C9A8', color: '#5C4A4A', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' },
  error: { background: '#F2EDE4', color: '#9E7B7B', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' },
};