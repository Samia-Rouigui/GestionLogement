import React, { useState, useRef, useEffect } from 'react';
import { createRoom, updateRoom } from '../services/roomService';
import { useNavigate, useParams } from 'react-router-dom';
import { COLORS } from '../theme';
import axios from 'axios';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .ar-root {
    min-height: 100vh;
    background: ${COLORS.light};
    font-family: 'DM Sans', sans-serif;
    color: ${COLORS.dark};
  }

  .ar-header {
    background: ${COLORS.cream};
    padding: 0.8rem 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    border-bottom: 0.5px solid ${COLORS.blush};
  }

  .ar-header-left {
    display: flex;
    align-items: center;
  }

  .ar-back-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: ${COLORS.mauve};
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    padding: 11px 22px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    letter-spacing: .04em;
    transition: background .18s, transform .12s;
  }

  .ar-back-btn:hover {
    background: ${COLORS.dark};
    transform: translateY(-1px);
  }

  .ar-page {
    padding: 2.5rem 3rem;
    max-width: 1400px;
    margin: 0 auto;
  }

  .ar-layout {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 2rem;
    align-items: start;
  }

  .ar-main {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .ar-section {
    background: #fff;
    border: 0.5px solid ${COLORS.blush};
    border-radius: 16px;
    overflow: hidden;
    animation: fadeUp .35s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .ar-section-header {
    padding: 1rem 1.5rem;
    border-bottom: 0.5px solid ${COLORS.blush};
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .ar-section-num {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: ${COLORS.mauve};
    color: #fff;
    font-size: 11px;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .ar-section-title {
    font-size: 13px;
    font-weight: 500;
    letter-spacing: .05em;
    text-transform: uppercase;
    color: ${COLORS.dark};
  }

  .ar-section-body {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .ar-row2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .ar-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .ar-label {
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: .07em;
    color: ${COLORS.taupe};
  }

  .ar-label span { color: ${COLORS.mauve}; }

  .ar-input,
  .ar-select,
  .ar-textarea {
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: ${COLORS.dark};
    background: #fff;
    border: 0.5px solid ${COLORS.sand};
    border-radius: 10px;
    padding: 12px 14px;
    outline: none;
    transition: all .15s;
    width: 100%;
  }

  .ar-input:focus,
  .ar-select:focus,
  .ar-textarea:focus { border-color: ${COLORS.mauve}; }

  .ar-input.error,
  .ar-select.error,
  .ar-textarea.error { border-color: #C0503A; }

  .ar-textarea {
    resize: vertical;
    min-height: 110px;
    line-height: 1.6;
  }

  .ar-error-msg {
    font-size: 11px;
    color: #C0503A;
  }

  .ar-toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: ${COLORS.cream};
    border: 0.5px solid ${COLORS.blush};
    border-radius: 10px;
    padding: 12px 14px;
  }

  .ar-toggle-label { font-size: 14px; color: ${COLORS.dark}; }
  .ar-toggle-sub { font-size: 12px; color: ${COLORS.taupe}; margin-top: 2px; }

  .ar-toggle {
    position: relative;
    width: 44px;
    height: 24px;
  }

  .ar-toggle input { opacity: 0; width: 0; height: 0; }

  .ar-toggle-slider {
    position: absolute;
    inset: 0;
    background: ${COLORS.sand};
    border-radius: 24px;
    cursor: pointer;
    transition: .2s;
  }

  .ar-toggle-slider::after {
    content: '';
    position: absolute;
    width: 18px;
    height: 18px;
    left: 3px;
    top: 3px;
    background: #fff;
    border-radius: 50%;
    transition: .2s;
  }

  .ar-toggle input:checked + .ar-toggle-slider { background: ${COLORS.mauve}; }
  .ar-toggle input:checked + .ar-toggle-slider::after { transform: translateX(20px); }

  .ar-upload-zone {
    border: 1.5px dashed ${COLORS.sand};
    border-radius: 12px;
    padding: 2rem;
    background: ${COLORS.cream};
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    transition: .15s;
    text-align: center;
  }

  .ar-upload-zone:hover { border-color: ${COLORS.mauve}; }

  .ar-photo-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }

  .ar-photo-thumb {
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
    border-radius: 10px;
  }

  .ar-photo-thumb img { width: 100%; height: 100%; object-fit: cover; }

  .ar-remove {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 24px;
    height: 24px;
    border: none;
    border-radius: 50%;
    background: rgba(0,0,0,.6);
    color: #fff;
    cursor: pointer;
  }

  .ar-cover-badge {
    position: absolute;
    bottom: 6px;
    left: 6px;
    font-size: 10px;
    padding: 4px 8px;
    border-radius: 20px;
    background: ${COLORS.mauve};
    color: #fff;
  }

  .ar-amenity-grid {
    display: grid;
    grid-template-columns: repeat(2,1fr);
    gap: 10px;
  }

  .ar-amenity-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px;
    border: 0.5px solid ${COLORS.blush};
    border-radius: 10px;
    cursor: pointer;
    transition: .15s;
    background: #fff;
  }

  .ar-amenity-item.selected {
    background: ${COLORS.cream};
    border-color: ${COLORS.mauve};
  }

  .ar-sidebar {
    position: sticky;
    top: 1.5rem;
  }

  .ar-preview-card,
  .ar-submit-area {
    background: #fff;
    border: 0.5px solid ${COLORS.blush};
    border-radius: 16px;
    overflow: hidden;
  }

  .ar-preview-img {
    height: 200px;
    background: ${COLORS.cream};
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .ar-preview-img img { width: 100%; height: 100%; object-fit: cover; }

  .ar-preview-body { padding: 1.5rem; }
  .ar-preview-type { font-size: 10px; text-transform: uppercase; color: ${COLORS.mauve}; margin-bottom: 5px; }
  .ar-preview-title { font-size: 1.4rem; color: ${COLORS.dark}; margin-bottom: .75rem; }
  .ar-preview-location { font-size: 13px; color: ${COLORS.taupe}; margin-bottom: 1rem; }
  .ar-preview-price { font-size: 1.5rem; color: ${COLORS.mauve}; font-weight: 600; }

  .ar-preview-status {
    margin-top: 1rem;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 500;
  }

  .ar-preview-status.avail { background: #EAF4EE; color: #2A6B3F; }
  .ar-preview-status.unavail { background: #F5E0E0; color: #8B3A3A; }

  .ar-submit-area {
    margin-top: 1rem;
    padding: 1.25rem;
  }

  .ar-btn-submit {
    width: 100%;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    padding: 13px;
    background: ${COLORS.mauve};
    color: #fff;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    transition: .15s;
  }

  .ar-btn-submit:hover { background: ${COLORS.dark}; }
  .ar-btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }

  .ar-btn-cancel {
    width: 100%;
    margin-top: 10px;
    padding: 12px;
    border-radius: 10px;
    border: 0.5px solid ${COLORS.blush};
    background: ${COLORS.cream};
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: ${COLORS.dark};
    transition: .15s;
  }

  .ar-btn-cancel:hover { background: ${COLORS.blush}; }

  .ar-toast {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    padding: 12px 20px;
    border-radius: 10px;
    color: #fff;
    z-index: 100;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
  }

  .ar-toast.success { background: #2A6B3F; }
  .ar-toast.error   { background: #8B3A3A; }

  .ar-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 40vh;
    font-size: 15px;
    color: ${COLORS.taupe};
  }

  @media (max-width: 900px) {
    .ar-layout { grid-template-columns: 1fr; }
    .ar-page { padding: 1.5rem; }
    .ar-header { padding: 1.5rem; }
    .ar-row2 { grid-template-columns: 1fr; }
    .ar-amenity-grid { grid-template-columns: 1fr; }
  }
`;

const TYPES = ['Simple', 'Double', 'Suite', 'Familiale', 'Deluxe'];

const AMENITIES = [
  { key: 'wifi',      label: 'Wi-Fi',           icon: '📶' },
  { key: 'clim',      label: 'Climatisation',   icon: '❄️' },
  { key: 'tv',        label: 'Télévision',       icon: '📺' },
  { key: 'parking',   label: 'Parking',          icon: '🅿️' },
  { key: 'breakfast', label: 'Petit-déjeuner',   icon: '☕' },
  { key: 'pool',      label: 'Piscine',          icon: '🏊' },
  { key: 'gym',       label: 'Salle de sport',   icon: '🏋️' },
  { key: 'spa',       label: 'Spa',              icon: '🧖' },
];

const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    // Compresser l'image avant de la convertir en base64
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      const MAX = 800; // max 800px
      let { width, height } = img;
      if (width > MAX || height > MAX) {
        if (width > height) { height = Math.round(height * MAX / width); width = MAX; }
        else { width = Math.round(width * MAX / height); height = MAX; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      URL.revokeObjectURL(objectUrl);
      resolve(canvas.toDataURL('image/jpeg', 0.75)); // qualité 75%
    };
    img.onerror = reject;
    img.src = objectUrl;
  });

function AddRoom() {
  const navigate  = useNavigate();
  const { id }    = useParams();          // ← présent uniquement en mode édition
  const isEdit    = Boolean(id);
  const fileRef   = useRef();
  const token     = localStorage.getItem('token');

  const [loadingRoom, setLoadingRoom] = useState(isEdit);
  const [submitting,  setSubmitting]  = useState(false);
  const [toast,       setToast]       = useState(null);
  const [photos,      setPhotos]      = useState([]);   // { file?, url }
  const [errors,      setErrors]      = useState({});

  const [form, setForm] = useState({
    title:       '',
    type:        '',
    description: '',
    price:       '',
    location:    '',
    capacity:    '',
    surface:     '',
    available:   true,
    amenities:   [],
  });

  // ── En mode édition : charger les données existantes ──────────────────────
  useEffect(() => {
    if (!isEdit) return;

    const fetchRoom = async () => {
      try {
        const { data } = await axios.get(`http://localhost:8080/api/rooms/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Parser les amenities si c'est une string JSON
        let amenities = data.amenities ?? [];
        if (typeof amenities === 'string') {
          try { amenities = JSON.parse(amenities); } catch { amenities = []; }
        }

        setForm({
          title:       data.title       ?? '',
          type:        data.type        ?? '',
          description: data.description ?? '',
          price:       data.price       ?? '',
          location:    data.location    ?? '',
          capacity:    data.capacity    ?? '',
          surface:     data.surface     ?? '',
          available:   data.available   ?? true,
          amenities,
        });

        // Photo existante — on la garde comme URL string (pas de File)
        if (data.imageUrl) {
          setPhotos([{ url: data.imageUrl, file: null }]);
        }
      } catch (err) {
        console.error('Erreur chargement chambre:', err);
        showToast('Impossible de charger la chambre', 'error');
      } finally {
        setLoadingRoom(false);
      }
    };

    fetchRoom();
  }, [id]);

  // ── Helpers ───────────────────────────────────────────────────────────────
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const toggleAmenity = (key) =>
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(key)
        ? f.amenities.filter((a) => a !== key)
        : [...f.amenities, key],
    }));

  const addPhotos = (files) => {
    const valid = Array.from(files).filter((f) => f.type.startsWith('image/'));
    const newPhotos = valid.map((f) => ({ file: f, url: URL.createObjectURL(f) }));
    setPhotos((p) => [...p, ...newPhotos].slice(0, 8));
  };

  const removePhoto = (index) => setPhotos((p) => p.filter((_, i) => i !== index));

  const validate = () => {
    const e = {};
    if (!form.title.trim())               e.title    = 'Champ obligatoire';
    if (!form.type)                       e.type     = 'Champ obligatoire';
    if (!form.location.trim())            e.location = 'Champ obligatoire';
    if (!form.price || Number(form.price) <= 0) e.price = 'Prix invalide';
    return e;
  };

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Soumission ────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    setSubmitting(true);
    try {
      // Calculer imageUrl :
      // - si nouvelle photo sélectionnée → base64
      // - si photo existante (pas de File) → garder l'URL actuelle
      // - si aucune photo → null
      let imageUrl = null;
      if (photos.length > 0) {
        if (photos[0].file) {
          imageUrl = await fileToBase64(photos[0].file);
        } else {
          imageUrl = photos[0].url;   // URL déjà stockée côté serveur
        }
      }

      const payload = {
        title:       form.title,
        type:        form.type,
        description: form.description,
        price:       Number(form.price),
        location:    form.location,
        capacity:    form.capacity  ? Number(form.capacity)  : null,
        surface:     form.surface   ? Number(form.surface)   : null,
        available:   form.available,
        amenities:   JSON.stringify(form.amenities),
        imageUrl,
      };

      if (isEdit) {
        await updateRoom(id, payload);           // ← PUT /api/rooms/:id
        showToast('Chambre modifiée avec succès');
      } else {
        await createRoom(payload);               // ← POST /api/rooms
        showToast('Chambre ajoutée avec succès');
      }

      setTimeout(() => navigate('/rooms'), 1200);
    } catch (err) {
      console.error(err);
      showToast(
        isEdit ? 'Erreur lors de la modification' : 'Erreur lors de la création',
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ── Rendu ─────────────────────────────────────────────────────────────────
  if (loadingRoom) {
    return (
      <>
        <style>{styles}</style>
        <div className="ar-root">
          <div className="ar-loading">Chargement de la chambre…</div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>

      <div className="ar-root">

        <header className="ar-header">
          <div className="ar-header-left">
            <img src="/logo.png" alt="KotbiHousing"
              style={{ height: '100px', width: 'auto', objectFit: 'contain' }} />
          </div>
          <button className="ar-back-btn" onClick={() => navigate('/rooms')}>
            Retour
          </button>
        </header>

        <div className="ar-page">
          <div className="ar-layout">

            {/* ── COLONNE PRINCIPALE ─────────────────────────────────── */}
            <div className="ar-main">

              {/* Section 1 — Infos générales */}
              <div className="ar-section">
                <div className="ar-section-header">
                  <div className="ar-section-num">1</div>
                  <span className="ar-section-title">Informations générales</span>
                </div>

                <div className="ar-section-body">

                  <div className="ar-field">
                    <label className="ar-label">Nom <span>*</span></label>
                    <input
                      className={`ar-input ${errors.title ? 'error' : ''}`}
                      value={form.title}
                      onChange={(e) => set('title', e.target.value)}
                    />
                    {errors.title && <span className="ar-error-msg">{errors.title}</span>}
                  </div>

                  <div className="ar-row2">
                    <div className="ar-field">
                      <label className="ar-label">Type <span>*</span></label>
                      <select
                        className={`ar-select ${errors.type ? 'error' : ''}`}
                        value={form.type}
                        onChange={(e) => set('type', e.target.value)}
                      >
                        <option value="">Choisir</option>
                        {TYPES.map((t) => <option key={t}>{t}</option>)}
                      </select>
                      {errors.type && <span className="ar-error-msg">{errors.type}</span>}
                    </div>

                    <div className="ar-field">
                      <label className="ar-label">Lieu <span>*</span></label>
                      <input
                        className={`ar-input ${errors.location ? 'error' : ''}`}
                        value={form.location}
                        onChange={(e) => set('location', e.target.value)}
                      />
                      {errors.location && <span className="ar-error-msg">{errors.location}</span>}
                    </div>
                  </div>

                  <div className="ar-row2">
                    <div className="ar-field">
                      <label className="ar-label">Prix / mois (MAD) <span>*</span></label>
                      <input
                        type="number"
                        className={`ar-input ${errors.price ? 'error' : ''}`}
                        value={form.price}
                        onChange={(e) => set('price', e.target.value)}
                      />
                      {errors.price && <span className="ar-error-msg">{errors.price}</span>}
                    </div>

                    <div className="ar-field">
                      <label className="ar-label">Capacité</label>
                      <input
                        type="number"
                        className="ar-input"
                        value={form.capacity}
                        onChange={(e) => set('capacity', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="ar-field">
                    <label className="ar-label">Description</label>
                    <textarea
                      className="ar-textarea"
                      value={form.description}
                      onChange={(e) => set('description', e.target.value)}
                    />
                  </div>

                  <div className="ar-toggle-row">
                    <div>
                      <div className="ar-toggle-label">Disponible</div>
                      <div className="ar-toggle-sub">Chambre visible dans les résultats</div>
                    </div>
                    <label className="ar-toggle">
                      <input
                        type="checkbox"
                        checked={form.available}
                        onChange={(e) => set('available', e.target.checked)}
                      />
                      <span className="ar-toggle-slider"></span>
                    </label>
                  </div>

                </div>
              </div>

              {/* Section 2 — Photos */}
              <div className="ar-section">
                <div className="ar-section-header">
                  <div className="ar-section-num">2</div>
                  <span className="ar-section-title">Photos</span>
                </div>

                <div className="ar-section-body">
                  <div className="ar-upload-zone" onClick={() => fileRef.current.click()}>
                    <strong>Ajouter des photos</strong>
                    <span>JPG, PNG, WEBP</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      ref={fileRef}
                      style={{ display: 'none' }}
                      onChange={(e) => addPhotos(e.target.files)}
                    />
                  </div>

                  {photos.length > 0 && (
                    <div className="ar-photo-grid">
                      {photos.map((p, i) => (
                        <div className="ar-photo-thumb" key={i}>
                          <img src={p.url} alt="" />
                          {i === 0 && <span className="ar-cover-badge">Couverture</span>}
                          <button className="ar-remove" onClick={() => removePhoto(i)}>×</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Section 3 — Équipements */}
              <div className="ar-section">
                <div className="ar-section-header">
                  <div className="ar-section-num">3</div>
                  <span className="ar-section-title">Équipements</span>
                </div>

                <div className="ar-section-body">
                  <div className="ar-amenity-grid">
                    {AMENITIES.map((a) => (
                      <div
                        key={a.key}
                        className={`ar-amenity-item ${form.amenities.includes(a.key) ? 'selected' : ''}`}
                        onClick={() => toggleAmenity(a.key)}
                      >
                        <span>{a.icon}</span>
                        <span>{a.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* ── SIDEBAR ────────────────────────────────────────────── */}
            <div className="ar-sidebar">

              <div className="ar-preview-card">
                <div className="ar-preview-img">
                  {photos[0]
                    ? <img src={photos[0].url} alt="" />
                    : <span style={{ color: COLORS.taupe, fontSize: 13 }}>Aucune photo</span>
                  }
                </div>
                <div className="ar-preview-body">
                  <div className="ar-preview-type">{form.type || 'Type'}</div>
                  <div className="ar-preview-title">{form.title || 'Nom de chambre'}</div>
                  <div className="ar-preview-location">{form.location || 'Lieu'}</div>
                  <div className="ar-preview-price">{form.price || 0} MAD</div>
                  <div className={`ar-preview-status ${form.available ? 'avail' : 'unavail'}`}>
                    {form.available ? 'Disponible' : 'Indisponible'}
                  </div>
                </div>
              </div>

              <div className="ar-submit-area">
                <button
                  className="ar-btn-submit"
                  onClick={handleSubmit}
                  disabled={submitting}
                >
                  {submitting
                    ? 'Enregistrement…'
                    : isEdit
                      ? 'Enregistrer les modifications'
                      : 'Enregistrer la chambre'
                  }
                </button>
                <button className="ar-btn-cancel" onClick={() => navigate('/rooms')}>
                  Annuler
                </button>
              </div>

            </div>

          </div>
        </div>

        {toast && (
          <div className={`ar-toast ${toast.type}`}>{toast.msg}</div>
        )}

      </div>
    </>
  );
}

export default AddRoom;