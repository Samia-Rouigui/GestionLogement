import React, { useEffect, useState } from 'react';
import ChatBox from '../components/ChatBox';
import { getRoomById, deleteRoom } from '../services/roomService';
import { getStudentRequests } from '../services/requestService';
import { useNavigate, useParams } from 'react-router-dom';
import { getAmenity, AmenityIcon } from '../constants/amenities';
import {
  KeyRoundIcon, TagIcon, MapPinIcon, UsersIcon, RulerIcon, CalendarIcon,
  CheckCircleIcon, MessageSquareIcon, AppIcon, IconText,
} from '../icons';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .rd-root {
    min-height: 100vh;
    background: #F7F4EF;
    font-family: 'DM Sans', sans-serif;
    color: #1A1714;
  }

  .rd-hero {
    position: relative;
    height: 420px;
    background: #2C2824;
    overflow: hidden;
  }

  .rd-hero-img {
    width: 100%; height: 100%;
    object-fit: cover;
    display: block;
    transition: transform .6s ease;
  }

  .rd-hero:hover .rd-hero-img { transform: scale(1.03); }

  .rd-hero-placeholder {
    width: 100%; height: 100%;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 12px;
    color: #4A4540;
    background: #1A1714;
  }

  .rd-hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(26,23,20,.45) 0%, transparent 40%, transparent 60%, rgba(26,23,20,.75) 100%);
    pointer-events: none;
  }

  .rd-hero-topbar {
    position: absolute;
    top: 0; left: 0; right: 0;
    padding: 1.5rem 2.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 10;
  }

  .rd-back-btn {
    display: flex; align-items: center; gap: 8px;
    background: rgba(26,23,20,.55);
    border: 1px solid rgba(247,244,239,.2);
    border-radius: 2px;
    color: #F7F4EF;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    padding: 8px 16px;
    cursor: pointer;
    backdrop-filter: blur(6px);
    transition: background .15s;
  }
  .rd-back-btn:hover { background: rgba(26,23,20,.8); }

  .rd-hero-actions { display: flex; gap: 8px; }

  .rd-hero-btn {
    display: flex; align-items: center; gap: 6px;
    background: rgba(26,23,20,.55);
    border: 1px solid rgba(247,244,239,.2);
    border-radius: 2px;
    color: #F7F4EF;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    padding: 8px 16px;
    cursor: pointer;
    backdrop-filter: blur(6px);
    transition: background .15s;
  }
  .rd-hero-btn:hover { background: rgba(26,23,20,.8); }
  .rd-hero-btn.danger { color: #E8845C; border-color: rgba(232,132,92,.3); }
  .rd-hero-btn.danger:hover { background: rgba(176,98,58,.4); }

  .rd-hero-bottom {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 1.5rem 2.5rem;
    z-index: 10;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
  }

  .rd-hero-type {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: .1em;
    color: #C8A96E;
    font-weight: 500;
    margin-bottom: 6px;
  }

  .rd-hero-title {
    font-family: 'DM Serif Display', serif;
    font-size: 2.4rem;
    color: #F7F4EF;
    line-height: 1.1;
    text-shadow: 0 2px 12px rgba(26,23,20,.4);
  }

  .rd-hero-location {
    display: flex; align-items: center; gap: 6px;
    font-size: 13px;
    color: rgba(247,244,239,.7);
    font-weight: 300;
    margin-top: 6px;
  }

  .rd-status-badge {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: .06em;
    text-transform: uppercase;
    padding: 6px 14px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .rd-status-badge .dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
  .rd-status-badge.avail   { background: rgba(42,107,63,.35);  color: #6DBF8A; border: 1px solid rgba(109,191,138,.25); }
  .rd-status-badge.unavail { background: rgba(176,98,58,.35);  color: #E8845C; border: 1px solid rgba(232,132,92,.25); }

  .rd-layout {
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 2rem;
    padding: 2.5rem;
    max-width: 1100px;
    margin: 0 auto;
  }

  .rd-card {
    background: #fff;
    border: 1px solid #E8E3DC;
    border-radius: 3px;
    margin-bottom: 1.5rem;
    overflow: hidden;
    animation: fadeUp .3s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .rd-card-header {
    padding: .9rem 1.5rem;
    border-bottom: 1px solid #F0EBE3;
    display: flex; align-items: center; gap: 10px;
  }

  .rd-card-title {
    font-size: 12px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: .07em;
    color: #8A8580;
  }

  .rd-card-body { padding: 1.5rem; }

  .rd-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    background: #E8E3DC;
    border: 1px solid #E8E3DC;
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 1.5rem;
    animation: fadeUp .3s ease .05s both;
  }

  .rd-stat {
    background: #fff;
    padding: 1.25rem 1rem;
    text-align: center;
  }

  .rd-stat-value {
    font-family: 'DM Serif Display', serif;
    font-size: 1.6rem;
    color: #1A1714;
    line-height: 1.1;
    margin-bottom: 4px;
  }
  .rd-stat-value.gold { color: #C8A96E; }

  .rd-stat-label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: .07em;
    color: #ADA8A2;
    font-weight: 500;
  }

  .rd-desc {
    font-size: 14px;
    color: #5A5450;
    line-height: 1.75;
    font-weight: 300;
  }

  .rd-amenity-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 8px;
  }

  .rd-amenity {
    display: flex; align-items: center; gap: 9px;
    padding: 10px 12px;
    background: #FAFAF8;
    border: 1px solid #F0EBE3;
    border-radius: 2px;
    font-size: 13px;
    color: #4A4540;
  }

  .rd-amenity-icon { font-size: 16px; flex-shrink: 0; }

  .rd-sidebar { position: sticky; top: 1.5rem; }

  .rd-booking-card {
    background: #1A1714;
    border-radius: 3px;
    overflow: hidden;
    margin-bottom: 1rem;
  }

  .rd-booking-top {
    padding: 1.5rem;
    border-bottom: 1px solid #2C2824;
  }

  .rd-booking-label {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: .08em;
    color: #6B6660;
    font-weight: 500;
    margin-bottom: 6px;
  }

  .rd-booking-price {
    font-family: 'DM Serif Display', serif;
    font-size: 2rem;
    color: #C8A96E;
    line-height: 1;
  }
  .rd-booking-price span {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: #6B6660;
    font-weight: 300;
  }

  .rd-booking-body { padding: 1.25rem; }

  .rd-date-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-bottom: 1rem;
  }

  .rd-date-field { display: flex; flex-direction: column; gap: 5px; }

  .rd-date-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: .08em;
    color: #6B6660;
    font-weight: 500;
  }

  .rd-date-input {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    color: #F7F4EF;
    background: #2C2824;
    border: 1px solid #3A3530;
    border-radius: 2px;
    padding: 9px 12px;
    outline: none;
    width: 100%;
    transition: border-color .15s;
    color-scheme: dark;
  }
  .rd-date-input:focus { border-color: #C8A96E; }

  .rd-nights-info {
    font-size: 12px;
    color: #6B6660;
    text-align: center;
    margin-bottom: 1rem;
    font-weight: 300;
  }
  .rd-nights-info strong { color: #C8A96E; font-weight: 500; }

  .rd-btn-book {
    width: 100%;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: .04em;
    padding: 13px;
    background: #C8A96E;
    border: none;
    border-radius: 2px;
    color: #1A1714;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    transition: background .15s, transform .12s;
    margin-bottom: 8px;
  }
  .rd-btn-book:hover { background: #d9bb82; transform: translateY(-1px); }
  .rd-btn-book:active { transform: translateY(0); }
  .rd-btn-book:disabled { opacity: .5; cursor: not-allowed; transform: none; }

  .rd-book-note {
    font-size: 11px;
    color: #6B6660;
    text-align: center;
    font-weight: 300;
  }

  .rd-info-card {
    background: #fff;
    border: 1px solid #E8E3DC;
    border-radius: 3px;
    overflow: hidden;
  }

  .rd-info-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 11px 1.25rem;
    border-bottom: 1px solid #F0EBE3;
    font-size: 13px;
  }
  .rd-info-row:last-child { border-bottom: none; }

  .rd-info-key {
    color: #8A8580;
    font-weight: 300;
    display: flex; align-items: center; gap: 8px;
  }

  .rd-info-val { color: #1A1714; font-weight: 500; }

  .rd-center {
    min-height: 60vh;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 12px;
    color: #8A8580;
  }

  .rd-spinner {
    width: 32px; height: 32px;
    border: 2px solid #E8E3DC;
    border-top-color: #C8A96E;
    border-radius: 50%;
    animation: spin .8s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .rd-modal-overlay {
    position: fixed; inset: 0;
    background: rgba(26,23,20,.6);
    display: flex; align-items: center; justify-content: center;
    z-index: 100;
    padding: 1rem;
    animation: fadeIn .15s ease;
  }

  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }

  .rd-modal {
    background: #fff;
    border-radius: 3px;
    padding: 2rem;
    max-width: 380px;
    width: 100%;
    box-shadow: 0 20px 60px rgba(26,23,20,.2);
  }

  .rd-modal h3 {
    font-family: 'DM Serif Display', serif;
    font-size: 1.4rem;
    color: #1A1714;
    margin-bottom: .5rem;
  }

  .rd-modal p {
    font-size: 14px;
    color: #7A7470;
    margin-bottom: 1.5rem;
    line-height: 1.6;
    font-weight: 300;
  }

  .rd-modal-actions { display: flex; gap: 10px; justify-content: flex-end; }

  .rd-modal-cancel {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    padding: 9px 20px;
    background: transparent;
    border: 1px solid #DDD8D0;
    border-radius: 2px;
    cursor: pointer;
    color: #6B6660;
    transition: background .15s;
  }
  .rd-modal-cancel:hover { background: #F7F4EF; }

  .rd-modal-confirm {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    padding: 9px 20px;
    background: #B0623A;
    border: none;
    border-radius: 2px;
    cursor: pointer;
    color: #fff;
    transition: background .15s;
  }
  .rd-modal-confirm:hover { background: #963E1A; }

  .rd-toast {
    position: fixed;
    bottom: 2rem; right: 2rem;
    padding: 12px 20px;
    border-radius: 3px;
    font-size: 13px;
    font-weight: 500;
    display: flex; align-items: center; gap: 10px;
    z-index: 200;
    animation: toastIn .25s ease;
    box-shadow: 0 8px 24px rgba(26,23,20,.15);
  }
  @keyframes toastIn { from { opacity:0; transform:translateY(10px) } to { opacity:1; transform:translateY(0) } }
  .rd-toast.success { background: #2A6B3F; color: #fff; }
  .rd-toast.error   { background: #8B3218; color: #fff; }

  @media (max-width: 800px) {
    .rd-hero { height: 280px; }
    .rd-hero-title { font-size: 1.6rem; }
    .rd-hero-topbar { padding: 1rem 1.5rem; }
    .rd-hero-bottom { padding: 1rem 1.5rem; }
    .rd-layout { grid-template-columns: 1fr; padding: 1.5rem; }
    .rd-sidebar { position: static; }
    .rd-stats { grid-template-columns: repeat(2, 1fr); }
  }
`;

// ── Parse amenities de façon sécurisée ──────────────────────────────────────
// Gère 3 cas :
//   1. Déjà un tableau  → retourner tel quel
//   2. JSON string      → ["wifi","clim"]  → parser
//   3. Texte libre      → "WiFi, Ventilation" → tableau vide (format inconnu)
const parseAmenities = (raw) => {
  if (Array.isArray(raw)) return raw;
  if (typeof raw !== 'string' || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

function RoomDetail() {
  const { id }       = useParams();
  const navigate     = useNavigate();

  const [room,        setRoom]        = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [showDelete,  setShowDelete]  = useState(false);
  const [deleting,    setDeleting]    = useState(false);
  const [toast,       setToast]       = useState(null);
  const [checkIn,     setCheckIn]     = useState('');
  const [checkOut,    setCheckOut]    = useState('');
  const [acceptedRequest, setAcceptedRequest] = useState(null);
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const currentUserId = currentUser?.id || null;

  useEffect(() => {
    const fetchRoom = async () => {
      setLoading(true);
      try {
        const res = await getRoomById(id);
        setRoom(res.data);
      } catch {
        setError('Chambre introuvable ou erreur serveur.');
      } finally {
        setLoading(false);
      }
    };
    fetchRoom();
  }, [id]);

  useEffect(() => {
    if (!currentUserId || !room || currentUserId === room.ownerId) {
      setAcceptedRequest(null);
      return;
    }
    getStudentRequests()
      .then((res) => {
        const found = res.data.find(
          (r) => r.roomId === Number(id) && r.status === 'ACCEPTED'
        );
        setAcceptedRequest(found || null);
      })
      .catch(() => setAcceptedRequest(null));
  }, [id, room, currentUserId]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteRoom(id);
      showToast('Chambre supprimée avec succès.');
      setTimeout(() => navigate('/rooms'), 1200);
    } catch {
      showToast('Erreur lors de la suppression.', 'error');
    } finally {
      setDeleting(false);
      setShowDelete(false);
    }
  };

  const nights = (() => {
    if (!checkIn || !checkOut) return 0;
    const d = (new Date(checkOut) - new Date(checkIn)) / 86400000;
    return d > 0 ? d : 0;
  })();

  const total = nights * (room?.price || 0);

  const photos       = room?.imageUrl ? [room.imageUrl] : [];
  const currentPhoto = photos[activePhoto];

  // ── Loading ──
  if (loading) return (
    <>
      <style>{styles}</style>
      <div className="rd-root">
        <div className="rd-center">
          <div className="rd-spinner"></div>
          <span style={{ fontSize: 13 }}>Chargement de la chambre…</span>
        </div>
      </div>
    </>
  );

  // ── Error ──
  if (error) return (
    <>
      <style>{styles}</style>
      <div className="rd-root">
        <div className="rd-center">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" style={{ opacity: .4 }}>
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p style={{ fontSize: 14 }}>{error}</p>
          <button
            onClick={() => navigate('/rooms')}
            style={{ marginTop: 8, fontSize: 13, background: 'transparent', border: '1px solid #DDD8D0', borderRadius: 2, padding: '8px 20px', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', color: '#1A1714' }}
          >
            Retour à la liste
          </button>
        </div>
      </div>
    </>
  );

  // ── FIX : parsing sécurisé des amenities ──
  const amenities = parseAmenities(room.amenities);

  return (
    <>
      <style>{styles}</style>
      <div className="rd-root">

        {/* ── Hero ── */}
        <div className="rd-hero">
          {currentPhoto
            ? <img className="rd-hero-img" src={currentPhoto} alt={room.title} />
            : (
              <div className="rd-hero-placeholder">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
                <span style={{ fontSize: 12, letterSpacing: '.06em' }}>Aucune photo disponible</span>
              </div>
            )
          }
          <div className="rd-hero-overlay"></div>

          {/* Top bar */}
          <div className="rd-hero-topbar">
            <button className="rd-back-btn" onClick={() => navigate('/rooms')}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
              Retour
            </button>
            <div className="rd-hero-actions">
              <button className="rd-hero-btn" onClick={() => navigate(`/edit-room/${room.id}`)}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
                Modifier
              </button>
              <button className="rd-hero-btn danger" onClick={() => setShowDelete(true)}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                  <path d="M10 11v6M14 11v6"/>
                  <path d="M9 6V4h6v2"/>
                </svg>
                Supprimer
              </button>
            </div>
          </div>

          {/* Bottom info */}
          <div className="rd-hero-bottom">
            <div>
              {room.type && <div className="rd-hero-type">{room.type}</div>}
              <h1 className="rd-hero-title">{room.title}</h1>
              {room.location && (
                <div className="rd-hero-location">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {room.location}
                </div>
              )}
            </div>
            <div className={`rd-status-badge ${room.available ? 'avail' : 'unavail'}`}>
              <div className="dot"></div>
              {room.available ? 'Disponible' : 'Indisponible'}
            </div>
          </div>
        </div>

        {/* ── Stats ── */}
        <div style={{ padding: '2rem 2.5rem 0', maxWidth: 1100, margin: '0 auto' }}>
          <div className="rd-stats">
            <div className="rd-stat">
              <div className="rd-stat-value gold">{Number(room.price).toLocaleString('fr-FR')} DH</div>
              <div className="rd-stat-label">/ mois</div>
            </div>
            <div className="rd-stat">
              <div className="rd-stat-value">{room.capacity || '—'}</div>
              <div className="rd-stat-label">Personnes</div>
            </div>
            <div className="rd-stat">
              <div className="rd-stat-value">{room.surface ? `${room.surface} m²` : '—'}</div>
              <div className="rd-stat-label">Surface</div>
            </div>
            <div className="rd-stat">
              <div className="rd-stat-value">{amenities.length}</div>
              <div className="rd-stat-label">Équipements</div>
            </div>
          </div>
        </div>

        {/* ── Main layout ── */}
        <div className="rd-layout">

          {/* Left */}
          <div>
            {/* Description */}
            {room.description && (
              <div className="rd-card" style={{ animationDelay: '.05s' }}>
                <div className="rd-card-header">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A96E" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                  <span className="rd-card-title">Description</span>
                </div>
                <div className="rd-card-body">
                  <p className="rd-desc">{room.description}</p>
                </div>
              </div>
            )}

            {/* Amenities */}
            {amenities.length > 0 && (
              <div className="rd-card" style={{ animationDelay: '.1s' }}>
                <div className="rd-card-header">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A96E" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M19.07 4.93A10 10 0 0 0 4.93 19.07M19.07 4.93A10 10 0 0 1 4.93 19.07"/>
                  </svg>
                  <span className="rd-card-title">Équipements ({amenities.length})</span>
                </div>
                <div className="rd-card-body">
                  <div className="rd-amenity-grid">
                    {amenities.map(key => {
                      const a = getAmenity(key);
                      return (
                        <div className="rd-amenity" key={key}>
                          <span className="rd-amenity-icon">
                            <AmenityIcon amenityKey={key} size={18} color="#C8A96E" />
                          </span>
                          <span>{a.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Informations */}
            <div className="rd-card" style={{ animationDelay: '.15s' }}>
              <div className="rd-card-header">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8A96E" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <span className="rd-card-title">Informations</span>
              </div>
              <div>
                {[
                  { key: 'Référence',     val: `#${room.id}`,          Icon: KeyRoundIcon },
                  { key: 'Type',          val: room.type || '—',        Icon: TagIcon },
                  { key: 'Lieu',          val: room.location || '—',    Icon: MapPinIcon },
                  { key: 'Capacité',      val: room.capacity ? `${room.capacity} personne(s)` : '—', Icon: UsersIcon },
                  { key: 'Surface',       val: room.surface  ? `${room.surface} m²`           : '—', Icon: RulerIcon },
                  { key: 'Disponibilité', val: room.available ? 'Disponible' : 'Indisponible', Icon: CalendarIcon },
                ].map(({ key, val, Icon }) => (
                  <div className="rd-info-row" key={key}>
                    <span className="rd-info-key">
                      <span style={{ display: 'inline-flex', verticalAlign: 'middle', marginRight: 6 }}>
                        <AppIcon icon={Icon} size={14} color="#C8A96E" />
                      </span>
                      {key}
                    </span>
                    <span className="rd-info-val">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Sidebar ── */}
          <div className="rd-sidebar">
            <div className="rd-booking-card">
              <div className="rd-booking-top">
                <div className="rd-booking-label">Prix par mois</div>
                <div className="rd-booking-price">
                  {Number(room.price).toLocaleString('fr-FR')} DH <span>/ mois</span>
                </div>
              </div>
              <div className="rd-booking-body">
                <div className="rd-date-row">
                  <div className="rd-date-field">
                    <label className="rd-date-label">Arrivée</label>
                    <input
                      type="date"
                      className="rd-date-input"
                      value={checkIn}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={e => setCheckIn(e.target.value)}
                    />
                  </div>
                  <div className="rd-date-field">
                    <label className="rd-date-label">Départ</label>
                    <input
                      type="date"
                      className="rd-date-input"
                      value={checkOut}
                      min={checkIn || new Date().toISOString().split('T')[0]}
                      onChange={e => setCheckOut(e.target.value)}
                    />
                  </div>
                </div>

                {nights > 0 && (
                  <div className="rd-nights-info">
                    <strong>{nights} nuit{nights > 1 ? 's' : ''}</strong>
                    {' · '}Total : <strong>{total.toLocaleString('fr-FR')} DH</strong>
                  </div>
                )}

                <button className="rd-btn-book" disabled={!room.available}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="3" y="4" width="18" height="18" rx="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {room.available ? 'Réserver cette chambre' : 'Indisponible'}
                </button>
                <div className="rd-book-note">
                  {room.available
                    ? 'Aucun frais à la réservation'
                    : "Cette chambre n'est pas disponible actuellement"}
                </div>
              </div>
            </div>

            {/* Quick info */}
            <div className="rd-info-card">
              {[
                { label: 'Capacité max', value: room.capacity ? `${room.capacity} pers.` : '—', Icon: UsersIcon },
                { label: 'Surface',      value: room.surface  ? `${room.surface} m²`    : '—', Icon: RulerIcon },
                { label: 'Équipements',  value: `${amenities.length} inclus`,                  Icon: CheckCircleIcon },
              ].map(({ label, value, Icon }) => (
                <div className="rd-info-row" key={label}>
                  <span className="rd-info-key">
                    <span style={{ display: 'inline-flex', verticalAlign: 'middle', marginRight: 6 }}>
                      <AppIcon icon={Icon} size={14} color="#C8A96E" />
                    </span>
                    {label}
                  </span>
                  <span className="rd-info-val">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* ── Messagerie ── */}
{currentUserId && room?.ownerId && currentUserId !== room.ownerId && (
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 2.5rem 2.5rem' }}>
            <div style={{
              background: '#fff',
              border: '1px solid #E8E3DC',
              borderRadius: 3,
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '0.9rem 1.5rem',
                borderBottom: '1px solid #F0EBE3',
                display: 'flex',
                alignItems: 'center',
                gap: 10
              }}>
                <AppIcon icon={MessageSquareIcon} size={16} color="#8A8580" />
                <span style={{
                  fontSize: 12,
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '.07em',
                  color: '#8A8580'
                }}>
                  Contacter le propriétaire
                </span>
              </div>
              <div style={{ padding: '1.5rem' }}>
                {acceptedRequest ? (
                  <ChatBox
                    bookingId={acceptedRequest.id}
                    currentUserId={currentUserId}
                    otherUserId={room.ownerId}
                  />
                ) : (
                  <p style={{
                    margin: 0,
                    fontSize: 14,
                    color: '#8A8580',
                    lineHeight: 1.6,
                    textAlign: 'center',
                    padding: '1rem 0',
                  }}>
                    Faites une demande de location et attendez son acceptation pour ouvrir la messagerie avec le propriétaire.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
        {/* ── Delete modal ── */}
        {showDelete && (
          <div className="rd-modal-overlay" onClick={() => setShowDelete(false)}>
            <div className="rd-modal" onClick={e => e.stopPropagation()}>
              <h3>Supprimer la chambre</h3>
              <p>
                Voulez-vous vraiment supprimer <strong>"{room.title}"</strong> ?
                Cette action est irréversible.
              </p>
              <div className="rd-modal-actions">
                <button className="rd-modal-cancel" onClick={() => setShowDelete(false)}>Annuler</button>
                <button className="rd-modal-confirm" onClick={handleDelete} disabled={deleting}>
                  {deleting ? 'Suppression…' : 'Supprimer'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Toast ── */}
        {toast && (
          <div className={`rd-toast ${toast.type}`}>
            {toast.type === 'success'
              ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            }
            {toast.msg}
          </div>
        )}
      </div>
    </>
  );
}

export default RoomDetail;