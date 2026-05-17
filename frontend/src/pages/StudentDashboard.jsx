import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getAllRooms } from '../services/roomService';
import NotifBell from '../components/NotifBell';
import {
  SearchIcon, MapPinIcon, BanknoteIcon, XIcon, HomeIcon, UserIcon,
  RulerIcon, TagIcon, LockIcon, StarIcon, SparklesIcon,
  AppIcon, IconText, ICON_COLOR_MUTED,
} from '../icons';
import logoImg from '../assets/m.png';
import heroBg from '../assets/q.png';

const C = {
  blush: '#E8C4B8', cream: '#F2EDE4', mauve: '#9E7B7B',
  sand: '#D4C9A8', dark: '#5C4A4A', light: '#FAF7F2',
  white: '#FFFFFF', muted: '#B0A89A', border: '#EDE8E0',
};

export default function StudentDashboard() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [availFilter, setAvailFilter] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState(null);

  useEffect(() => {
    getAllRooms()
      .then(res => setRooms(res.data))
      .catch(() => setRooms([]))
      .finally(() => setLoading(false));
  }, []);

  const locations = [...new Set(rooms.map(r => r.location).filter(Boolean))];

  const filtered = rooms.filter(r => {
    const matchSearch = !search ||
      r.title?.toLowerCase().includes(search.toLowerCase()) ||
      r.location?.toLowerCase().includes(search.toLowerCase());
    const matchLoc = !locationFilter || r.location === locationFilter;
    const matchMin = !priceMin || r.price >= parseFloat(priceMin);
    const matchMax = !priceMax || r.price <= parseFloat(priceMax);
    const matchAvail =
      availFilter === 'all' ||
      (availFilter === 'available' && r.available) ||
      (availFilter === 'unavailable' && !r.available);
    return matchSearch && matchLoc && matchMin && matchMax && matchAvail;
  });

  const handleRequestRoom = (room) => {
    if (!user) {
      navigate('/login');
    } else {
      navigate(`/request/${room.id}`);
    }
  };

  return (
    <div style={s.page}>
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
      {/* ── NAVBAR ── */}
      <nav style={s.navbar}>
        <img src={logoImg} alt="GlamRoom" style={s.navLogo} />
        <div style={s.navRight}>
          {user ? (
            <>
              <NotifBell userId={user.id} />
              <span style={s.navGreet}>
                Bonjour, {user.fullName || user.email}
              </span>
              <button style={s.navBtn} onClick={() => navigate('/profile')}>
                Mon profil
              </button>
              <button style={{ ...s.navBtn, ...s.navBtnOutline }} onClick={() => { logoutUser(); navigate('/'); }}>
                Déconnexion
              </button>
            </>
          ) : (
            <button style={s.navBtn} onClick={() => navigate('/login')}>
              Se connecter
            </button>
          )}
        </div>
      </nav>

      {/* ── HERO AVEC IMAGE LOCALE ── */}
      <div style={s.hero}>
        <div style={{ ...s.heroBg, backgroundImage: `url(${heroBg})` }} />
        <div style={s.heroOverlay} />
        
        <div style={s.heroContent}>
          <div style={s.heroBadge}>
            <IconText icon={SparklesIcon} size={12} color="rgba(255,255,255,0.9)" gap={6}>
              Logements étudiants
            </IconText>
          </div>
          <h1 style={s.heroTitle}>Trouvez votre chambre idéale</h1>
          <p style={s.heroSub}>
            Des espaces soigneusement sélectionnés pour votre confort et votre style de vie.
          </p>
          <div style={s.heroStats}>
            <div style={s.statItem}>
              <span style={s.statNumber}>500+</span>
              <span style={s.statLabel}>Chambres</span>
            </div>
            <div style={s.statDivider} />
            <div style={s.statItem}>
              <span style={s.statNumber}>12</span>
              <span style={s.statLabel}>Villes</span>
            </div>
            <div style={s.statDivider} />
            <div style={s.statItem}>
              <span style={{ ...s.statNumber, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                4.8 <AppIcon icon={StarIcon} size={14} color="#fff" />
              </span>
              <span style={s.statLabel}>Satisfaction</span>
            </div>
          </div>
        </div>
        
        <div style={s.heroDecor1} />
        <div style={s.heroDecor2} />
      </div>

      {/* ── FILTERS ── */}
      <div style={s.filtersBar}>
        <div style={s.filtersInner}>
          {/* Search */}
          <div style={s.filterGroup}>
            <span style={s.filterIcon}><AppIcon icon={SearchIcon} size="sm" color={ICON_COLOR_MUTED} /></span>
            <input
              style={s.filterInput}
              placeholder="Rechercher..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Location */}
          <div style={s.filterGroup}>
            <span style={s.filterIcon}><AppIcon icon={MapPinIcon} size="sm" color={ICON_COLOR_MUTED} /></span>
            <select
              style={s.filterSelect}
              value={locationFilter}
              onChange={e => setLocationFilter(e.target.value)}
            >
              <option value="">Tous les quartiers</option>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Price range */}
          <div style={s.filterGroup}>
            <span style={s.filterIcon}><AppIcon icon={BanknoteIcon} size="sm" color={ICON_COLOR_MUTED} /></span>
            <input
              style={{ ...s.filterInput, width: '80px' }}
              placeholder="Min DH"
              type="number"
              value={priceMin}
              onChange={e => setPriceMin(e.target.value)}
            />
            <span style={s.filterSep}>—</span>
            <input
              style={{ ...s.filterInput, width: '80px' }}
              placeholder="Max DH"
              type="number"
              value={priceMax}
              onChange={e => setPriceMax(e.target.value)}
            />
          </div>

          {/* Availability tabs */}
          <div style={s.tabs}>
            {[['all', 'Toutes'], ['available', 'Disponibles'], ['unavailable', 'Indisponibles']].map(([val, label]) => (
              <button
                key={val}
                style={{ ...s.tab, ...(availFilter === val ? s.tabActive : {}) }}
                onClick={() => setAvailFilter(val)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Reset */}
          {(search || locationFilter || priceMin || priceMax || availFilter !== 'all') && (
            <button style={s.resetBtn} onClick={() => {
              setSearch(''); setLocationFilter(''); setPriceMin(''); setPriceMax(''); setAvailFilter('all');
            }}>
              <IconText icon={XIcon} size="xs" gap={5}>Réinitialiser</IconText>
            </button>
          )}
        </div>
      </div>

      {/* ── RESULTS COUNT ── */}
      <div style={s.resultsRow}>
        <span style={s.resultsCount}>
          {loading ? 'Chargement...' : `${filtered.length} chambre${filtered.length !== 1 ? 's' : ''} trouvée${filtered.length !== 1 ? 's' : ''}`}
        </span>
      </div>

      {/* ── GRID ── */}
      <div style={s.grid}>
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={s.skeleton} />
          ))
        ) : filtered.length === 0 ? (
          <div style={s.empty}>
            <div style={s.emptyIcon}><AppIcon icon={HomeIcon} size={48} color={C.mauve} /></div>
            <p style={s.emptyTitle}>Aucune chambre trouvée</p>
            <p style={s.emptySub}>Essayez d'ajuster vos filtres ou votre recherche.</p>
          </div>
        ) : (
          filtered.map(room => (
            <RoomCard
              key={room.id}
              room={room}
              onRequest={() => handleRequestRoom(room)}
              onDetail={() => setSelectedRoom(room)}
              isLoggedIn={!!user}
              
              
            />
          ))
        )}
      </div>

      {/* ── MODAL DÉTAIL ── */}
      {selectedRoom && (
        <RoomModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onRequest={() => { setSelectedRoom(null); handleRequestRoom(selectedRoom); }}
          isLoggedIn={!!user}
        />
      )}

      {/* ── FOOTER ── */}
      <footer style={s.footer}>
        <img src={logoImg} alt="GlamRoom" style={s.footerLogo} />
        <p style={s.footerText}>© 2025 GlamRoom Housing. Tous droits réservés.</p>
      </footer>
    </div>
  );
}

/* ── ROOM CARD ── */
function RoomCard({ room, onRequest, onDetail, isLoggedIn }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{ ...s.card, ...(hovered ? s.cardHover : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={s.cardImgWrap}>
        {room.imageUrl ? (
          <img
            src={room.imageUrl.startsWith('data:') ? room.imageUrl : room.imageUrl.split(',')[0]}
            alt={room.title}
            style={s.cardImg}
          />
        ) : (
          <div style={s.cardImgPlaceholder}><AppIcon icon={HomeIcon} size={40} color={C.mauve} /></div>
        )}
        <span style={{ ...s.badge, ...(room.available ? s.badgeGreen : s.badgeRed) }}>
          {room.available ? 'Disponible' : 'Indisponible'}
        </span>
      </div>

      {/* Content */}
      <div style={s.cardBody}>
        <div style={s.cardTopRow}>
          <h3 style={s.cardTitle}>{room.title || 'Chambre'}</h3>
          <span style={s.cardPrice}>{room.price ? `${room.price} DH/mois` : '—'}</span>
        </div>

        {room.location && (
          <p style={s.cardLocation}>
            <IconText icon={MapPinIcon} size="xs" color={C.muted}>{room.location}</IconText>
          </p>
        )}
        {room.ownerName && (
          <p style={s.cardOwner}>
            <IconText icon={UserIcon} size="xs" color={C.muted}>{room.ownerName}</IconText>
          </p>
        )}

        {room.description && (
          <p style={s.cardDesc}>
            {room.description.length > 90 ? room.description.slice(0, 90) + '…' : room.description}
          </p>
        )}

        <div style={s.cardMeta}>
          {room.surface && (
            <span style={s.metaTag}>
              <IconText icon={RulerIcon} size={12} color={C.mauve} gap={4}>{room.surface} m²</IconText>
            </span>
          )}
          {room.capacity && (
            <span style={s.metaTag}>
              <IconText icon={UserIcon} size={12} color={C.mauve} gap={4}>{room.capacity} pers.</IconText>
            </span>
          )}
          {room.type && (
            <span style={s.metaTag}>
              <IconText icon={TagIcon} size={12} color={C.mauve} gap={4}>{room.type}</IconText>
            </span>
          )}
        </div>

        <div style={s.cardActions}>
          <button style={s.btnOutline} onClick={onDetail}>Voir détails</button>
          <button
            style={{ ...s.btnPrimary, ...(!room.available ? s.btnDisabled : {}) }}
            onClick={onRequest}
            disabled={!room.available}
          >
            {!room.available ? 'Indisponible' : isLoggedIn ? (
              'Demander'
            ) : (
              <IconText icon={LockIcon} size="xs" color={C.white} gap={5}>Demander</IconText>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── ROOM MODAL ── */
function RoomModal({ room, onClose, onRequest, isLoggedIn }) {
  return (
    <div style={s.modalOverlay} onClick={onClose}>
      <div style={s.modal} onClick={e => e.stopPropagation()}>
        <button style={s.modalClose} onClick={onClose} aria-label="Fermer">
          <AppIcon icon={XIcon} size="sm" color={C.dark} />
        </button>

        {room.imageUrl ? (
          <img src={room.imageUrl.startsWith('data:') ? room.imageUrl : room.imageUrl.split(',')[0]} alt={room.title} style={s.modalImg} />
        ) : (
          <div style={s.modalImgPlaceholder}><AppIcon icon={HomeIcon} size={56} color={C.mauve} /></div>
        )}

        <div style={s.modalBody}>
          <div style={s.modalTopRow}>
            <h2 style={s.modalTitle}>{room.title}</h2>
            <span style={{ ...s.badge, ...(room.available ? s.badgeGreen : s.badgeRed) }}>
              {room.available ? 'Disponible' : 'Indisponible'}
            </span>
          </div>

          <p style={s.modalPrice}>{room.price ? `${room.price} DH / mois` : '—'}</p>

          {room.location && (
            <p style={s.modalLocation}>
              <IconText icon={MapPinIcon} size="xs" color={C.muted}>{room.location}</IconText>
            </p>
          )}

          {room.description && <p style={s.modalDesc}>{room.description}</p>}

          <div style={s.modalMeta}>
            {room.surface && <div style={s.metaItem}><span style={s.metaLabel}>Surface</span><span style={s.metaVal}>{room.surface} m²</span></div>}
            {room.capacity && <div style={s.metaItem}><span style={s.metaLabel}>Capacité</span><span style={s.metaVal}>{room.capacity} pers.</span></div>}
            {room.type && <div style={s.metaItem}><span style={s.metaLabel}>Type</span><span style={s.metaVal}>{room.type}</span></div>}
          </div>

          {room.amenities && (
            <div style={s.amenities}>
              <p style={s.amenitiesTitle}>Équipements</p>
              <p style={s.amenitiesText}>{room.amenities}</p>
            </div>
          )}

          <button
            style={{ ...s.btnPrimary, width: '100%', marginTop: '20px', ...(!room.available ? s.btnDisabled : {}) }}
            onClick={onRequest}
            disabled={!room.available}
          >
            {!room.available ? 'Chambre indisponible' : isLoggedIn ? (
              'Faire une demande'
            ) : (
              <IconText icon={LockIcon} size="xs" color={C.white} gap={5}>Se connecter pour demander</IconText>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── STYLES ── */
const s = {
  page: { minHeight: '100vh', background: C.light, fontFamily: "'Georgia', serif" },

  /* NAVBAR - DIMENSIONS EXACTES DE TON SCREENSHOT */
  navbar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 40px',
    height: '100px',           // ← 100px comme dans ton code actuel
    background: C.white,
    borderBottom: `1px solid ${C.border}`,
    position: 'sticky', top: 0, zIndex: 100,
    boxShadow: '0 2px 12px rgba(92,74,74,0.07)',
  },
  navLogo: {
    height: '140px',           // ← 140px comme dans ton code actuel
    objectFit: 'contain',
    cursor: 'pointer',
  },
  navRight: { display: 'flex', alignItems: 'center', gap: '12px' },
  navGreet: { fontSize: '13px', color: C.mauve, fontStyle: 'italic' },
  navBtn: {
    padding: '8px 20px', background: C.mauve, color: C.white,
    border: 'none', borderRadius: '20px', fontSize: '13px',
    fontWeight: '500', cursor: 'pointer',
  },
  navBtnOutline: {
    background: 'transparent', color: C.mauve,
    border: `1px solid ${C.mauve}`,
  },

  /* HERO - IMAGE LOCALE q.png */
  hero: {
    position: 'relative',
    overflow: 'hidden',
    minHeight: '420px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 40px',
    borderBottom: `1px solid ${C.border}`,
  },
  heroBg: {
    position: 'absolute',
    inset: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    filter: 'brightness(0.85) saturate(0.9)',
    // backgroundImage défini inline dans le JSX avec heroBg import
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    // background: `linear-gradient(135deg, rgba(92,74,74,0.75) 0%, rgba(158,123,123,0.65) 50%, rgba(212,201,168,0.55) 100%)`,
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    textAlign: 'center',
    maxWidth: '700px',
  },
  heroBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 20px',
    background: 'rgba(255,255,255,0.15)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.25)',
    borderRadius: '50px',
    fontSize: '13px',
    fontWeight: '500',
    color: C.cream,
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginBottom: '24px',
  },
  heroTitle: {
    fontSize: '52px',
    fontWeight: '800',
    color: C.white,
    margin: '0 0 16px',
    lineHeight: 1.1,
    textShadow: '0 2px 20px rgba(0,0,0,0.2)',
    letterSpacing: '-0.5px',
  },
  cardOwner: { fontSize: '11px', color: C.mauve, marginTop: '4px', fontWeight: '500' },
  heroSub: {
    fontSize: '18px',
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 1.6,
    margin: '0 auto 32px',
    maxWidth: '500px',
    fontWeight: '400',
  },
  heroStats: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '24px',
    marginTop: '8px',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  statNumber: {
    fontSize: '24px',
    fontWeight: '700',
    color: C.white,
  },
  statLabel: {
    fontSize: '12px',
    color: 'rgba(255,255,255,0.7)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  statDivider: {
    width: '1px',
    height: '40px',
    background: 'rgba(255,255,255,0.3)',
  },
  heroDecor1: {
    position: 'absolute',
    top: '-100px',
    right: '-100px',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(232,196,184,0.3) 0%, transparent 70%)',
    zIndex: 1,
  },
  heroDecor2: {
    position: 'absolute',
    bottom: '-80px',
    left: '-80px',
    width: '250px',
    height: '250px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(212,201,168,0.25) 0%, transparent 70%)',
    zIndex: 1,
  },

  /* FILTERS */
  filtersBar: {
    background: C.white, borderBottom: `1px solid ${C.border}`,
    padding: '16px 40px', position: 'sticky', top: '100px', zIndex: 99,
  },
  filtersInner: { display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' },
  filterGroup: {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: C.light, borderRadius: '10px',
    border: `1px solid ${C.border}`, padding: '8px 12px',
  },
  filterIcon: { display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  filterInput: {
    border: 'none', background: 'transparent', fontSize: '13px',
    color: C.dark, outline: 'none', minWidth: '140px',
  },
  filterSelect: {
    border: 'none', background: 'transparent', fontSize: '13px',
    color: C.dark, outline: 'none', cursor: 'pointer', minWidth: '150px',
  },
  filterSep: { color: C.muted, fontSize: '12px' },
  tabs: { display: 'flex', gap: '6px' },
  tab: {
    padding: '8px 16px', borderRadius: '20px', fontSize: '12px',
    border: `1px solid ${C.border}`, background: 'transparent',
    color: C.mauve, cursor: 'pointer', fontWeight: '500',
  },
  tabActive: { background: C.mauve, color: C.white, border: `1px solid ${C.mauve}` },
  resetBtn: {
    padding: '8px 14px', background: 'transparent', border: `1px solid ${C.blush}`,
    borderRadius: '20px', fontSize: '12px', color: C.mauve, cursor: 'pointer',
  },

  /* RESULTS */
  resultsRow: { padding: '20px 40px 8px', display: 'flex', alignItems: 'center' },
  resultsCount: { fontSize: '13px', color: C.muted, fontStyle: 'italic' },

  /* GRID */
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px', padding: '16px 40px 60px',
  },

  /* CARD */
  card: {
    background: C.white, borderRadius: '16px', overflow: 'hidden',
    border: `1px solid ${C.border}`,
    boxShadow: '0 2px 12px rgba(92,74,74,0.06)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  cardHover: {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 32px rgba(92,74,74,0.13)',
  },
  cardImgWrap: { position: 'relative', height: '180px', overflow: 'hidden' },
  cardImg: { width: '100%', height: '100%', objectFit: 'cover' },
  cardImgPlaceholder: {
    width: '100%', height: '100%', background: C.cream,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  badge: {
    position: 'absolute', top: '12px', right: '12px',
    padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '600',
  },
  badgeGreen: { background: '#E8F5E9', color: '#388E3C' },
  badgeRed: { background: '#FEECEC', color: '#C62828' },
  cardBody: { padding: '16px' },
  cardTopRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' },
  cardTitle: { fontSize: '15px', fontWeight: '600', color: C.dark, margin: 0, flex: 1, paddingRight: '8px' },
  cardPrice: { fontSize: '14px', fontWeight: '700', color: C.mauve, whiteSpace: 'nowrap' },
  cardLocation: { fontSize: '12px', color: C.muted, marginBottom: '8px' },
  cardDesc: { fontSize: '13px', color: '#7A6A6A', lineHeight: 1.5, marginBottom: '10px' },
  cardMeta: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' },
  metaTag: {
    background: C.cream, color: C.mauve, fontSize: '11px',
    padding: '3px 8px', borderRadius: '10px',
  },
  cardActions: { display: 'flex', gap: '8px' },
  btnOutline: {
    flex: 1, padding: '9px', background: 'transparent',
    border: `1px solid ${C.blush}`, borderRadius: '10px',
    fontSize: '13px', color: C.mauve, cursor: 'pointer', fontWeight: '500',
  },
  btnPrimary: {
    flex: 1, padding: '9px', background: C.mauve,
    border: 'none', borderRadius: '10px',
    fontSize: '13px', color: C.white, cursor: 'pointer', fontWeight: '500',
  },
  btnDisabled: { background: C.border, color: C.muted, cursor: 'not-allowed' },

  /* SKELETON */
  skeleton: {
    height: '340px', borderRadius: '16px',
    background: `linear-gradient(90deg, ${C.cream} 25%, ${C.border} 50%, ${C.cream} 75%)`,
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.5s infinite',
  },

  /* EMPTY */
  empty: {
    gridColumn: '1/-1', textAlign: 'center', padding: '80px 20px',
  },
  emptyIcon: { display: 'flex', justifyContent: 'center', marginBottom: '16px' },
  emptyTitle: { fontSize: '18px', color: C.mauve, fontWeight: '600', marginBottom: '8px' },
  emptySub: { fontSize: '14px', color: C.muted },

  /* MODAL */
  modalOverlay: {
    position: 'fixed', inset: 0, background: 'rgba(92,74,74,0.45)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, padding: '20px',
  },
  modal: {
    background: C.white, borderRadius: '20px', width: '100%', maxWidth: '540px',
    maxHeight: '90vh', overflowY: 'auto',
    boxShadow: '0 20px 60px rgba(92,74,74,0.25)',
    position: 'relative',
  },
  modalClose: {
    position: 'absolute', top: '16px', right: '16px', zIndex: 10,
    background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%',
    width: '32px', height: '32px', cursor: 'pointer', fontSize: '14px',
    color: C.dark, display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  modalImg: { width: '100%', height: '240px', objectFit: 'cover', borderRadius: '20px 20px 0 0' },
  modalImgPlaceholder: {
    width: '100%', height: '200px', background: C.cream,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    borderRadius: '20px 20px 0 0',
  },
  modalBody: { padding: '24px' },
  modalTopRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' },
  modalTitle: { fontSize: '20px', fontWeight: '700', color: C.dark, margin: 0 },
  modalPrice: { fontSize: '18px', fontWeight: '700', color: C.mauve, marginBottom: '8px' },
  modalLocation: { fontSize: '13px', color: C.muted, marginBottom: '12px' },
  modalDesc: { fontSize: '14px', color: '#7A6A6A', lineHeight: 1.7, marginBottom: '16px' },
  modalMeta: { display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '16px' },
  metaItem: { display: 'flex', flexDirection: 'column', gap: '2px' },
  metaLabel: { fontSize: '10px', color: C.muted, textTransform: 'uppercase', letterSpacing: '0.5px' },
  metaVal: { fontSize: '14px', fontWeight: '600', color: C.dark },
  amenities: { background: C.cream, borderRadius: '10px', padding: '12px 16px' },
  amenitiesTitle: { fontSize: '12px', fontWeight: '600', color: C.dark, marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' },
  amenitiesText: { fontSize: '13px', color: C.mauve, margin: 0 },

  /* FOOTER */
  footer: {
    borderTop: `1px solid ${C.border}`, padding: '30px 40px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
    background: C.white,
  },
  footerLogo: { height: '32px', objectFit: 'contain', opacity: 0.7 },
  footerText: { fontSize: '12px', color: C.muted },
};