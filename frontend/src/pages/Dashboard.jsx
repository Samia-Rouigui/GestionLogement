import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🏠 KotbiHousing</h1>
        <p style={styles.welcome}>Bienvenue, <strong>{user?.fullName}</strong> 👋</p>
        <div style={styles.badge}>{user?.role}</div>
        <p style={styles.email}>📧 {user?.email}</p>
        <button style={styles.button} onClick={handleLogout}>Se déconnecter</button>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', background:'#f0f4f8' },
  card: { background:'white', padding:'50px', borderRadius:'16px', textAlign:'center', boxShadow:'0 8px 30px rgba(0,0,0,0.1)', minWidth:'350px' },
  title: { color:'#2563eb', marginBottom:'20px' },
  welcome: { fontSize:'20px', color:'#333', marginBottom:'12px' },
  badge: { display:'inline-block', background:'#dbeafe', color:'#1d4ed8', padding:'4px 16px', borderRadius:'20px', fontWeight:'bold', marginBottom:'12px' },
  email: { color:'#666', marginBottom:'30px' },
  button: { padding:'12px 30px', background:'#dc2626', color:'white', border:'none', borderRadius:'8px', fontSize:'15px', cursor:'pointer', fontWeight:'bold' }
};