import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const COLORS = {
  blush: '#E8C4B8',
  cream: '#F2EDE4',
  mauve: '#9E7B7B',
  sand: '#D4C9A8',
  taupe: '#B0A89A',
  dark: '#5C4A4A',
  light: '#FAF7F2',
};

function ClientDashboard({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <div>
      <button style={styles.profileBtn} onClick={() => navigate('/profile')}>
        👤 Mon profil
      </button>

      <div style={{ ...styles.header, background: COLORS.cream }}>
        <div style={{ ...styles.avatar, background: COLORS.blush, color: COLORS.dark }}>
          {user?.fullName?.charAt(0).toUpperCase()}
        </div>
        <div>
          <div style={{ ...styles.dashTitle, color: COLORS.dark }}>Bienvenue, {user?.fullName}</div>
          <div style={{ ...styles.dashSub, color: COLORS.mauve }}>{user?.email}</div>
          <span style={{ ...styles.badge, background: COLORS.blush, color: COLORS.dark }}>CLIENT</span>
        </div>
      </div>

      <div style={styles.statsGrid}>
        <div style={{ ...styles.statCard, background: COLORS.cream }}>
          <div style={{ ...styles.statLabel, color: COLORS.mauve }}>Demandes envoyées</div>
          <div style={{ ...styles.statVal, color: COLORS.dark }}>3</div>
        </div>
        <div style={{ ...styles.statCard, background: COLORS.blush }}>
          <div style={{ ...styles.statLabel, color: COLORS.mauve }}>Confirmées</div>
          <div style={{ ...styles.statVal, color: COLORS.dark }}>1</div>
        </div>
        <div style={{ ...styles.statCard, background: COLORS.sand }}>
          <div style={{ ...styles.statLabel, color: COLORS.dark }}>Chambres sauvées</div>
          <div style={{ ...styles.statVal, color: COLORS.dark }}>5</div>
        </div>
      </div>

      <div style={styles.sectionTitle}>Actions rapides</div>
      <div style={styles.actionsGrid}>
        <div style={styles.actionCard}><div style={{ ...styles.actionIcon, background: COLORS.blush }}>🔍</div>Chercher une chambre</div>
        <div style={styles.actionCard}><div style={{ ...styles.actionIcon, background: COLORS.sand }}>❤️</div>Mes favoris</div>
        <div style={styles.actionCard}><div style={{ ...styles.actionIcon, background: COLORS.cream }}>📅</div>Mes demandes</div>
      </div>

      <div style={styles.sectionTitle}>Mes dernières demandes</div>
      <div style={styles.listItem}>
        <span>Chambre Guéliz — 2500 MAD/mois</span>
        <span style={{ ...styles.pill, background: COLORS.cream, color: COLORS.mauve }}>En attente</span>
      </div>
      <div style={styles.listItem}>
        <span>Studio Hivernage — 3200 MAD/mois</span>
        <span style={{ ...styles.pill, background: COLORS.blush, color: COLORS.dark }}>Confirmée</span>
      </div>

      <button style={styles.logoutBtn} onClick={onLogout}>Se déconnecter</button>
    </div>
  );
}

function OwnerDashboard({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <div>
      <button style={styles.profileBtn} onClick={() => navigate('/profile')}>
        👤 Mon profil
      </button>

      <div style={{ ...styles.header, background: COLORS.cream }}>
        <div style={{ ...styles.avatar, background: COLORS.sand, color: COLORS.dark }}>
          {user?.fullName?.charAt(0).toUpperCase()}
        </div>
        <div>
          <div style={{ ...styles.dashTitle, color: COLORS.dark }}>Bienvenue, {user?.fullName}</div>
          <div style={{ ...styles.dashSub, color: COLORS.mauve }}>{user?.email}</div>
          <span style={{ ...styles.badge, background: COLORS.sand, color: COLORS.dark }}>PROPRIÉTAIRE</span>
        </div>
      </div>

      <div style={styles.statsGrid}>
        <div style={{ ...styles.statCard, background: COLORS.sand }}>
          <div style={{ ...styles.statLabel, color: COLORS.dark }}>Mes chambres</div>
          <div style={{ ...styles.statVal, color: COLORS.dark }}>4</div>
        </div>
        <div style={{ ...styles.statCard, background: COLORS.blush }}>
          <div style={{ ...styles.statLabel, color: COLORS.mauve }}>Demandes reçues</div>
          <div style={{ ...styles.statVal, color: COLORS.dark }}>7</div>
        </div>
        <div style={{ ...styles.statCard, background: COLORS.cream }}>
          <div style={{ ...styles.statLabel, color: COLORS.mauve }}>Revenus ce mois</div>
          <div style={{ ...styles.statVal, color: COLORS.dark }}>9 600 MAD</div>
        </div>
      </div>

      <button style={styles.logoutBtn} onClick={onLogout}>Se déconnecter</button>
    </div>
  );
}

function AdminDashboard({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <div>
      <button style={styles.profileBtn} onClick={() => navigate('/profile')}>
        👤 Mon profil
      </button>

      <div style={{ ...styles.header, background: COLORS.mauve }}>
        <div style={{ ...styles.avatar, background: COLORS.dark, color: COLORS.light }}>
          {user?.fullName?.charAt(0).toUpperCase()}
        </div>
        <div>
          <div style={{ ...styles.dashTitle, color: COLORS.light }}>Panneau Admin</div>
          <div style={{ ...styles.dashSub, color: COLORS.blush }}>{user?.email}</div>
          <span style={{ ...styles.badge, background: COLORS.dark, color: COLORS.light }}>ADMIN</span>
        </div>
      </div>

      <button style={{ ...styles.logoutBtn, borderColor: COLORS.light, color: COLORS.light }} onClick={onLogout}>
        Se déconnecter
      </button>
    </div>
  );
}

export default function Dashboard() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const renderDashboard = () => {
    switch (user?.role) {
      case 'OWNER': return <OwnerDashboard user={user} onLogout={handleLogout} />;
      case 'ADMIN': return <AdminDashboard user={user} onLogout={handleLogout} />;
      default: return <ClientDashboard user={user} onLogout={handleLogout} />;
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.brand}>🏠 KotbiHousing</div>
        {renderDashboard()}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#FAF7F2', padding: '20px' },
  container: { maxWidth: '600px', margin: '0 auto', background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 20px rgba(92,74,74,0.08)' },
  brand: { fontSize: '20px', fontWeight: '500', color: '#9E7B7B', marginBottom: '20px', textAlign: 'center' },
  header: { display: 'flex', alignItems: 'center', gap: '14px', padding: '16px', borderRadius: '12px', marginBottom: '20px' },
  avatar: { width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: '500' },
  dashTitle: { fontSize: '18px', fontWeight: '500' },
  dashSub: { fontSize: '13px' },
  badge: { display: 'inline-block', padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px', marginBottom: '20px' },
  statCard: { padding: '14px', borderRadius: '10px' },
  statLabel: { fontSize: '12px' },
  statVal: { fontSize: '22px', fontWeight: '500' },
  sectionTitle: { fontSize: '12px', fontWeight: '500', color: '#9E7B7B', marginBottom: '10px' },
  actionsGrid: { display: 'grid', gap: '10px', marginBottom: '20px' },
  actionCard: { padding: '12px', borderRadius: '10px', border: '0.5px solid #E8C4B8', display: 'flex', alignItems: 'center', gap: '10px' },
  actionIcon: { width: '30px', height: '30px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  listItem: { display: 'flex', justifyContent: 'space-between', padding: '10px', borderRadius: '10px', border: '0.5px solid #E8C4B8' },
  pill: { padding: '3px 10px', borderRadius: '20px', fontSize: '11px' },
  logoutBtn: { width: '100%', padding: '10px', borderRadius: '10px', border: '0.5px solid #9E7B7B', background: 'transparent', cursor: 'pointer' },
  profileBtn: { width: '100%', padding: '11px', background: '#F2EDE4', border: '0.5px solid #E8C4B8', borderRadius: '10px', color: '#9E7B7B', cursor: 'pointer', marginBottom: '8px' },
};