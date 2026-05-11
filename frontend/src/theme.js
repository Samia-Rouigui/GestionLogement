// ─── KotbiHousing — Design System ───────────────────────────────────────────
// Importer dans chaque page : import { COLORS, styles } from './theme';

export const COLORS = {
  blush:  '#E8C4B8', // rose pâle  — badges CLIENT, icônes
  cream:  '#F2EDE4', // fond doux  — headers, bouton profil
  mauve:  '#9E7B7B', // accent     — labels, sous-titres, brand
  sand:   '#D4C9A8', // sable      — badges PROPRIO, stat cards
  taupe:  '#B0A89A', // neutre     — séparateurs, placeholders
  dark:   '#5C4A4A', // texte fort — titres, valeurs
  light:  '#FAF7F2', // fond page  — background général
};

// ─── Styles réutilisables ────────────────────────────────────────────────────

export const styles = {

  // Layout
  page: {
    minHeight: '100vh',
    background: COLORS.light,
    padding: '20px',
  },
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    background: '#fff',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 20px rgba(92,74,74,0.08)',
  },

  // Marque
  brand: {
    fontSize: '20px',
    fontWeight: '500',
    color: COLORS.mauve,
    marginBottom: '20px',
    textAlign: 'center',
  },

  // Header utilisateur (avec avatar)
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '16px',
    borderRadius: '12px',
    marginBottom: '20px',
    // background: à surcharger selon le rôle (cream / mauve)
  },
  avatar: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: '500',
    // background + color : surcharger selon le rôle
  },
  dashTitle: {
    fontSize: '18px',
    fontWeight: '500',
    // color: COLORS.dark ou COLORS.light selon le fond
  },
  dashSub: {
    fontSize: '13px',
    // color: COLORS.mauve ou COLORS.blush selon le fond
  },

  // Badge rôle (CLIENT / PROPRIÉTAIRE / ADMIN)
  badge: {
    display: 'inline-block',
    padding: '3px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
    // background + color : à surcharger selon le rôle
  },

  // Grille de statistiques (3 colonnes auto)
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
    gap: '10px',
    marginBottom: '20px',
  },
  statCard: {
    padding: '14px',
    borderRadius: '10px',
    // background: à surcharger (cream / blush / sand)
  },
  statLabel: {
    fontSize: '12px',
    // color: COLORS.mauve ou COLORS.dark
  },
  statVal: {
    fontSize: '22px',
    fontWeight: '500',
    color: COLORS.dark,
  },

  // Titre de section
  sectionTitle: {
    fontSize: '12px',
    fontWeight: '500',
    color: COLORS.mauve,
    marginBottom: '10px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },

  // Grille d'actions rapides
  actionsGrid: {
    display: 'grid',
    gap: '10px',
    marginBottom: '20px',
  },
  actionCard: {
    padding: '12px',
    borderRadius: '10px',
    border: `0.5px solid ${COLORS.blush}`,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '13px',
    color: COLORS.dark,
    cursor: 'pointer',
  },
  actionIcon: {
    width: '30px',
    height: '30px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    // background: à surcharger (blush / sand / cream)
  },

  // Éléments de liste (demandes, chambres…)
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px',
    borderRadius: '10px',
    border: `0.5px solid ${COLORS.blush}`,
    marginBottom: '6px',
    fontSize: '13px',
    color: COLORS.dark,
  },
  pill: {
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: '500',
    // background + color : à surcharger selon le statut
  },

  // Statuts de pill prédéfinis
  pillPending:   { background: COLORS.cream, color: COLORS.mauve },
  pillConfirmed: { background: COLORS.blush, color: COLORS.dark  },
  pillAvailable: { background: COLORS.sand,  color: COLORS.dark  },
  pillRejected:  { background: '#F5E0E0',    color: '#8B3A3A'    },

  // Champ de saisie
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '10px',
    border: `0.5px solid ${COLORS.sand}`,
    background: COLORS.light,
    color: COLORS.dark,
    fontSize: '14px',
    outline: 'none',
    marginBottom: '10px',
  },

  // Boutons
  logoutBtn: {
    width: '100%',
    padding: '10px',
    borderRadius: '10px',
    border: `0.5px solid ${COLORS.mauve}`,
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '14px',
    color: COLORS.mauve,
  },
  profileBtn: {
    width: '100%',
    padding: '11px',
    background: COLORS.cream,
    border: `0.5px solid ${COLORS.blush}`,
    borderRadius: '10px',
    color: COLORS.mauve,
    cursor: 'pointer',
    marginBottom: '8px',
    fontSize: '14px',
  },
  primaryBtn: {
    width: '100%',
    padding: '12px',
    borderRadius: '10px',
    background: COLORS.mauve,
    border: 'none',
    color: '#fff',
    fontWeight: '500',
    fontSize: '14px',
    cursor: 'pointer',
  },

  // Carte générique (ex : chambre, fiche)
  card: {
    background: COLORS.light,
    borderRadius: '12px',
    padding: '14px',
    border: `0.5px solid ${COLORS.blush}`,
    marginBottom: '10px',
  },
  cardWhite: {
    background: '#fff',
    borderRadius: '12px',
    padding: '16px',
    border: `0.5px solid ${COLORS.blush}`,
    marginBottom: '10px',
  },

  // Séparateur
  divider: {
    border: 'none',
    borderTop: `0.5px solid ${COLORS.blush}`,
    margin: '16px 0',
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Retourne les couleurs du header selon le rôle.
 * Usage : const h = roleHeader('CLIENT');
 *         <div style={{ ...styles.header, background: h.bg }}>
 */
export function roleHeader(role) {
  switch (role) {
    case 'OWNER': return { bg: COLORS.cream,  avatarBg: COLORS.sand,  avatarColor: COLORS.dark,  textColor: COLORS.dark,  subColor: COLORS.mauve, badgeBg: COLORS.sand,  badgeColor: COLORS.dark  };
    case 'ADMIN': return { bg: COLORS.mauve,  avatarBg: COLORS.dark,  avatarColor: COLORS.light, textColor: COLORS.light, subColor: COLORS.blush, badgeBg: COLORS.dark,  badgeColor: COLORS.light };
    default:      return { bg: COLORS.cream,  avatarBg: COLORS.blush, avatarColor: COLORS.dark,  textColor: COLORS.dark,  subColor: COLORS.mauve, badgeBg: COLORS.blush, badgeColor: COLORS.dark  };
  }
}