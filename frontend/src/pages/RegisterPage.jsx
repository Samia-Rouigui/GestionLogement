import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'CLIENT' });
  const [error, setError] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await register(form);
      loginUser(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🏠 KotbiHousing</h2>
        <h3 style={styles.sub}>Inscription</h3>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input style={styles.input} type="text" placeholder="Nom complet"
            value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} required />
          <input style={styles.input} type="email" placeholder="Email"
            value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          <input style={styles.input} type="password" placeholder="Mot de passe (min 6 caractères)"
            value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          <select style={styles.input} value={form.role}
            onChange={e => setForm({...form, role: e.target.value})}>
            <option value="CLIENT">👤 Client</option>
            <option value="OWNER">🏠 Propriétaire</option>
          </select>
          <button style={{...styles.button, background:'#16a34a'}} type="submit">S'inscrire</button>
        </form>
        <p style={styles.link}>Déjà un compte ? <Link to="/login">Se connecter</Link></p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', background:'#f0f4f8' },
  card: { background:'white', padding:'40px', borderRadius:'16px', width:'400px', boxShadow:'0 8px 30px rgba(0,0,0,0.1)' },
  title: { textAlign:'center', color:'#2563eb', marginBottom:'4px' },
  sub: { textAlign:'center', color:'#555', marginBottom:'24px', fontWeight:'normal' },
  input: { width:'100%', padding:'12px', marginBottom:'16px', borderRadius:'8px', border:'1px solid #ddd', fontSize:'14px', boxSizing:'border-box' },
  button: { width:'100%', padding:'13px', color:'white', border:'none', borderRadius:'8px', fontSize:'16px', cursor:'pointer', fontWeight:'bold' },
  error: { color:'#dc2626', textAlign:'center', marginBottom:'16px', background:'#fef2f2', padding:'8px', borderRadius:'6px' },
  link: { textAlign:'center', marginTop:'16px', fontSize:'14px', color:'#666' }
};