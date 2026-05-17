import React, { useEffect, useState } from 'react';
import { deleteRoom, getMyRooms } from '../services/roomService';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../theme';
import { UserIcon, MapPinIcon, AppIcon } from '../icons';

const cssStyles = `
  .rl-root {
    min-height: 100vh;
    background: ${COLORS.light};
    font-family: 'DM Sans', sans-serif;
    color: ${COLORS.dark};
  }

  .rl-header {
    background: ${COLORS.cream};
    padding: 0.8rem 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    border-bottom: 0.5px solid ${COLORS.blush};
  }

  .rl-header-left h1 {
    font-size: 2.8rem;
    color: ${COLORS.dark};
    line-height: 1.1;
    margin: 0 0 .25rem;
  }

  .rl-header-left p {
    font-size: 13px;
    color: ${COLORS.mauve};
    font-weight: 300;
    margin: 0;
    letter-spacing: .04em;
  }

  .rl-btn-add {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: ${COLORS.mauve};
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    padding: 11px 22px;
    margin: 0;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    letter-spacing: .04em;
    white-space: nowrap;
    transition: background .18s, transform .12s;
    flex-shrink: 0;
  }

  .rl-btn-add:hover { background: ${COLORS.dark}; transform: translateY(-1px); }
  .rl-btn-add:active { transform: translateY(0); }

  .rl-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.25rem 3rem;
    background: ${COLORS.cream};
    border-bottom: 0.5px solid ${COLORS.blush};
    gap: 1rem;
    flex-wrap: wrap;
  }

  .rl-filters {
    display: flex;
    gap: 6px;
  }

  .rl-filter-btn {
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 400;
    padding: 6px 16px;
    border: 0.5px solid ${COLORS.blush};
    background: transparent;
    border-radius: 20px;
    cursor: pointer;
    color: ${COLORS.mauve};
    letter-spacing: .03em;
    transition: all .15s;
  }

  .rl-filter-btn.active,
  .rl-filter-btn:hover {
    background: ${COLORS.mauve};
    color: #fff;
    border-color: ${COLORS.mauve};
  }

  .rl-search {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #fff;
    border: 0.5px solid ${COLORS.sand};
    border-radius: 10px;
    padding: 0 14px;
    height: 36px;
  }

  .rl-search svg { color: ${COLORS.taupe}; flex-shrink: 0; }

  .rl-search input {
    border: none;
    background: transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: ${COLORS.dark};
    outline: none;
    width: 200px;
  }

  .rl-search input::placeholder { color: ${COLORS.taupe}; }

  .rl-body {
    padding: 2.5rem 3rem;
  }

  .rl-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .rl-card {
    background: #fff;
    border: 0.5px solid ${COLORS.blush};
    border-radius: 16px;
    overflow: hidden;
    transition: box-shadow .2s, transform .2s;
    animation: fadeUp .35s ease both;
    cursor: pointer;
  }

  .rl-card:hover {
    box-shadow: 0 8px 32px rgba(92,74,74,.10);
    transform: translateY(-2px);
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .rl-card-img {
    height: 200px;
    background: ${COLORS.cream};
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
  }

  .rl-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  .rl-card:hover .rl-card-img img {
    transform: scale(1.04);
  }

  .rl-card-img-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    color: ${COLORS.taupe};
    font-size: 12px;
    letter-spacing: .04em;
  }

  .rl-status-badge {
    position: absolute;
    top: 12px;
    right: 12px;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: .04em;
    padding: 4px 10px;
    border-radius: 20px;
  }

  .rl-status-badge.available   { background: #EAF4EE; color: #2A6B3F; }
  .rl-status-badge.unavailable { background: #F5E0E0; color: #8B3A3A; }

  .rl-card-body {
    padding: 1.25rem 1.25rem .875rem;
  }

  .rl-card-title {
    font-size: 1.1rem;
    font-weight: 500;
    color: ${COLORS.dark};
    margin: 0 0 .4rem;
    line-height: 1.3;
  }

  .rl-card-desc {
    font-size: 13px;
    color: ${COLORS.mauve};
    font-weight: 400;
    line-height: 1.6;
    margin: 0 0 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .rl-card-meta {
    display: flex;
    gap: 1.25rem;
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 0.5px solid ${COLORS.blush};
  }

  .rl-meta-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .rl-meta-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: .08em;
    color: ${COLORS.taupe};
    font-weight: 500;
  }

  .rl-meta-value {
    font-size: 14px;
    font-weight: 500;
    color: ${COLORS.dark};
  }

  .rl-meta-value.price {
    font-size: 16px;
    color: ${COLORS.mauve};
  }

  .rl-card-actions {
    display: flex;
    gap: 8px;
  }

  .rl-btn-edit {
    flex: 1;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: .04em;
    padding: 9px 0;
    background: ${COLORS.cream};
    border: 0.5px solid ${COLORS.blush};
    color: ${COLORS.dark};
    border-radius: 10px;
    cursor: pointer;
    transition: all .15s;
  }

  .rl-btn-edit:hover { background: ${COLORS.blush}; }

  .rl-btn-delete {
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: .04em;
    padding: 9px 18px;
    background: transparent;
    border: 0.5px solid ${COLORS.blush};
    color: #8B3A3A;
    border-radius: 10px;
    cursor: pointer;
    transition: all .15s;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .rl-btn-delete:hover { background: #F5E0E0; border-color: #8B3A3A; }

  .rl-empty {
    text-align: center;
    padding: 5rem 2rem;
    color: ${COLORS.taupe};
  }

  .rl-empty svg { margin-bottom: 1rem; opacity: .4; }
  .rl-empty p { font-size: 15px; margin: .25rem 0 0; font-weight: 300; }
  .rl-empty strong {
    display: block;
    font-size: 1.4rem;
    font-weight: 500;
    color: ${COLORS.mauve};
    margin-bottom: .5rem;
  }

  .rl-count {
    font-size: 12px;
    color: ${COLORS.mauve};
    letter-spacing: .04em;
  }

  .rl-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(92,74,74,.45);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    padding: 1rem;
    animation: fadeIn .15s ease;
  }

  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }

  .rl-modal {
    background: #fff;
    border-radius: 16px;
    padding: 2rem;
    max-width: 380px;
    width: 100%;
    border: 0.5px solid ${COLORS.blush};
    box-shadow: 0 20px 60px rgba(92,74,74,.15);
  }

  .rl-modal h3 {
    font-size: 1.3rem;
    font-weight: 500;
    margin: 0 0 .5rem;
    color: ${COLORS.dark};
  }

  .rl-modal p {
    font-size: 14px;
    color: ${COLORS.mauve};
    margin: 0 0 1.5rem;
    line-height: 1.6;
    font-weight: 400;
  }

  .rl-modal-actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }

  .rl-modal-cancel {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    padding: 9px 20px;
    background: ${COLORS.cream};
    border: 0.5px solid ${COLORS.blush};
    border-radius: 10px;
    cursor: pointer;
    color: ${COLORS.dark};
    transition: all .15s;
  }

  .rl-modal-cancel:hover { background: ${COLORS.blush}; }

  .rl-modal-confirm {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    padding: 9px 20px;
    background: #8B3A3A;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    color: #fff;
    transition: background .15s;
  }

  .rl-modal-confirm:hover { background: #6B2A2A; }

  @media (max-width: 640px) {
    .rl-header { padding: 1.5rem; flex-direction: column; align-items: flex-start; }
    .rl-toolbar { padding: 1rem 1.5rem; }
    .rl-body { padding: 1.5rem; }
    .rl-grid { grid-template-columns: 1fr; }
    .rl-search input { width: 140px; }
  }

  .rl-brand {
    font-size: 20px;
    font-weight: 500;
    color: ${COLORS.mauve};
  }
`;

const FILTERS = ['Toutes', 'Disponibles', 'Indisponibles'];

function RoomList() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Toutes');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const response = await getMyRooms();
      setRooms(response.data);
      console.log('Chambres chargées:', response.data.length);
    } catch (err) {
      console.error('Erreur chargement chambres:', err.response?.status, err.response?.data);
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteRoom(deleteTarget.id);
      setDeleteTarget(null);
      fetchRooms();
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
    }
  };

  const filtered = rooms.filter((r) => {
    const matchFilter =
      filter === 'Toutes' ||
      (filter === 'Disponibles' && r.available) ||
      (filter === 'Indisponibles' && !r.available);
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      r.title?.toLowerCase().includes(q) ||
      r.location?.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  return (
    <>
      <style>{cssStyles}</style>
      <div className="rl-root">
        <header className="rl-header">
          <div className="rl-header-left">
            <img src="/logo.png" alt="KotbiHousing" style={{ height: '100px', width: 'auto', objectFit: 'contain' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              className="rl-btn-add"
              onClick={() => navigate('/owner-profile')}
              style={{ borderRadius: '100px 100 100 100px', borderRight: '1px solid rgba(255,255,255,0.3)' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <AppIcon icon={UserIcon} size={14} color="currentColor" />
                Mon profil
              </span>
            </button>
            <button
              className="rl-btn-add"
              onClick={() => navigate('/add-room')}
              style={{ borderRadius: '100 100px 100px 100' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Ajouter une chambre
            </button>
          </div>
        </header>

        <div className="rl-toolbar">
          <div className="rl-filters">
            {FILTERS.map((f) => (
              <button
                key={f}
                className={`rl-filter-btn${filter === f ? ' active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className="rl-search">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Rechercher…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            {filtered.length > 0 && (
              <span className="rl-count">{filtered.length} résultat{filtered.length !== 1 ? 's' : ''}</span>
            )}
          </div>
        </div>

        <main className="rl-body">
          {loading ? (
            <div className="rl-empty">
              <p><strong>Chargement…</strong></p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rl-empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M9 9h6M9 12h6M9 15h4" />
              </svg>
              <strong>Aucune chambre trouvée</strong>
              <p>Essayez d'ajuster vos filtres ou votre recherche.</p>
            </div>
          ) : (
            <div className="rl-grid">
              {filtered.map((room, i) => (
                <div
                  className="rl-card"
                  key={room.id}
                  style={{ animationDelay: `${i * 0.06}s` }}
                  onClick={() => navigate(`/rooms/${room.id}`)}
                >
                  <div className="rl-card-img">
                    {room.imageUrl ? (
                      <img
                        src={room.imageUrl.startsWith('data:') ? room.imageUrl : room.imageUrl.split(',')[0].trim()}
                        alt={room.title}
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <div className="rl-card-img-placeholder" style={{ display: room.imageUrl ? 'none' : 'flex' }}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                      </svg>
                      <span>Aucune photo</span>
                    </div>
                    <span className={`rl-status-badge ${room.available ? 'available' : 'unavailable'}`}>
                      {room.available ? 'Disponible' : 'Indisponible'}
                    </span>
                  </div>

                  <div className="rl-card-body">
                    <h3 className="rl-card-title">{room.title}</h3>
                    {room.location && (
                      <p style={{ fontSize: '12px', color: COLORS.taupe, margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 5 }}>
                        <AppIcon icon={MapPinIcon} size={12} color={COLORS.taupe} />
                        {room.location}
                      </p>
                    )}
                    {room.description && (
                      <p className="rl-card-desc">{room.description}</p>
                    )}
                    <div className="rl-card-meta">
                      <div className="rl-meta-item">
                        <span className="rl-meta-label">Prix / mois</span>
                        <span className="rl-meta-value price">{room.price} MAD</span>
                      </div>
                      {room.surface && (
                        <div className="rl-meta-item">
                          <span className="rl-meta-label">Surface</span>
                          <span className="rl-meta-value">{room.surface} m²</span>
                        </div>
                      )}
                      {room.type && (
                        <div className="rl-meta-item">
                          <span className="rl-meta-label">Type</span>
                          <span className="rl-meta-value">{room.type}</span>
                        </div>
                      )}
                    </div>
                    <div className="rl-card-actions">
                      <button
                        className="rl-btn-edit"
                        onClick={(e) => { e.stopPropagation(); navigate(`/edit-room/${room.id}`); }}
                      >
                        Modifier
                      </button>
                      <button
                        className="rl-btn-delete"
                        onClick={(e) => { e.stopPropagation(); setDeleteTarget(room); }}
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          <path d="M10 11v6M14 11v6" />
                          <path d="M9 6V4h6v2" />
                        </svg>
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        {deleteTarget && (
          <div className="rl-modal-overlay" onClick={() => setDeleteTarget(null)}>
            <div className="rl-modal" onClick={(e) => e.stopPropagation()}>
              <h3>Supprimer la chambre</h3>
              <p>
                Voulez-vous vraiment supprimer{' '}
                <strong style={{ color: COLORS.dark }}>"{deleteTarget.title}"</strong> ?
                Cette action est irréversible.
              </p>
              <div className="rl-modal-actions">
                <button className="rl-modal-cancel" onClick={() => setDeleteTarget(null)}>Annuler</button>
                <button className="rl-modal-confirm" onClick={confirmDelete}>Supprimer</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default RoomList;