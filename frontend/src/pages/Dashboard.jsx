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
  return (
    <div>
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
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.blush }}>🔍</div>
          Chercher une chambre
        </div>
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.sand }}>❤️</div>
          Mes favoris
        </div>
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.cream }}>📅</div>
          Mes demandes
        </div>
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
  return (
    <div>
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

      <div style={styles.sectionTitle}>Actions rapides</div>
      <div style={styles.actionsGrid}>
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.sand }}>➕</div>
          Ajouter une chambre
        </div>
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.blush }}>📋</div>
          Mes annonces
        </div>
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.cream }}>🔔</div>
          Demandes reçues
        </div>
      </div>

      <div style={styles.sectionTitle}>Demandes en attente</div>
      <div style={styles.listItem}>
        <span>Chambre 1 — Karim M.</span>
        <span style={{ ...styles.pill, background: COLORS.cream, color: COLORS.mauve }}>En attente</span>
      </div>
      <div style={styles.listItem}>
        <span>Chambre 3 — Sara B.</span>
        <span style={{ ...styles.pill, background: COLORS.cream, color: COLORS.mauve }}>En attente</span>
      </div>

      <button style={styles.logoutBtn} onClick={onLogout}>Se déconnecter</button>
    </div>
  );
}

function AdminDashboard({ user, onLogout }) {
  return (
    <div>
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

      <div style={styles.statsGrid}>
        <div style={{ ...styles.statCard, background: COLORS.cream }}>
          <div style={{ ...styles.statLabel, color: COLORS.mauve }}>Utilisateurs</div>
          <div style={{ ...styles.statVal, color: COLORS.dark }}>124</div>
        </div>
        <div style={{ ...styles.statCard, background: COLORS.blush }}>
          <div style={{ ...styles.statLabel, color: COLORS.mauve }}>Chambres actives</div>
          <div style={{ ...styles.statVal, color: COLORS.dark }}>38</div>
        </div>
        <div style={{ ...styles.statCard, background: COLORS.sand }}>
          <div style={{ ...styles.statLabel, color: COLORS.dark }}>Bookings</div>
          <div style={{ ...styles.statVal, color: COLORS.dark }}>21</div>
        </div>
        <div style={{ ...styles.statCard, background: COLORS.taupe }}>
          <div style={{ ...styles.statLabel, color: COLORS.light }}>Signalements</div>
          <div style={{ ...styles.statVal, color: COLORS.light }}>2</div>
        </div>
      </div>

      <div style={styles.sectionTitle}>Actions rapides</div>
      <div style={styles.actionsGrid}>
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.cream }}>👥</div>
          Gérer utilisateurs
        </div>
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.blush }}>🏠</div>
          Gérer chambres
        </div>
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.sand }}>📊</div>
          Statistiques
        </div>
        <div style={styles.actionCard}>
          <div style={{ ...styles.actionIcon, background: COLORS.taupe }}>⚠️</div>
          Signalements
        </div>
      </div>

      <div style={styles.sectionTitle}>Derniers utilisateurs inscrits</div>
      <div style={styles.listItem}>
        <span>Hanane ELFADIL — CLIENT</span>
        <span style={{ ...styles.pill, background: COLORS.blush, color: COLORS.dark }}>Actif</span>
      </div>
      <div style={styles.listItem}>
        <span>Mohamed K. — OWNER</span>
        <span style={{ ...styles.pill, background: COLORS.sand, color: COLORS.dark }}>Actif</span>
      </div>
      <div style={styles.listItem}>
        <span>Sara B. — CLIENT</span>
        <span style={{ ...styles.pill, background: COLORS.taupe, color: COLORS.light }}>Bloqué</span>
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
  avatar: { width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: '500', flexShrink: 0 },
  dashTitle: { fontSize: '18px', fontWeight: '500' },
  dashSub: { fontSize: '13px', marginTop: '2px' },
  badge: { display: 'inline-block', padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500', marginTop: '4px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px', marginBottom: '20px' },
  statCard: { padding: '14px', borderRadius: '10px' },
  statLabel: { fontSize: '12px', marginBottom: '6px' },
  statVal: { fontSize: '22px', fontWeight: '500' },
  sectionTitle: { fontSize: '12px', fontWeight: '500', color: '#9E7B7B', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' },
  actionsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px', marginBottom: '20px' },
  actionCard: { padding: '12px 14px', borderRadius: '10px', background: 'white', border: '0.5px solid #E8C4B8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#5C4A4A' },
  actionIcon: { width: '30px', height: '30px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', flexShrink: 0 },
  listItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: '10px', background: 'white', border: '0.5px solid #E8C4B8', marginBottom: '8px', fontSize: '13px', color: '#5C4A4A' },
  pill: { padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '500' },
  logoutBtn: { width: '100%', padding: '10px', borderRadius: '10px', border: '0.5px solid #9E7B7B', background: 'transparent', color: '#9E7B7B', cursor: 'pointer', fontSize: '14px', marginTop: '8px' },
};