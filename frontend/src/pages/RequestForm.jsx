import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getRoomById } from '../services/roomService';
import { createRequest } from '../services/requestService';
import {
  CheckCircleIcon, MapPinIcon, TagIcon, RulerIcon,
  AppIcon, IconText,
} from '../icons';
import logoImg from '../assets/logo.png';

const C = {
  blush: '#E8C4B8', cream: '#F2EDE4', mauve: '#9E7B7B',
  dark: '#5C4A4A', light: '#FAF7F2', white: '#FFFFFF',
  muted: '#B0A89A', border: '#EDE8E0',
};

export default function RequestForm() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: '',
    moveInDate: '',
    duration: '',
    message: '',
  });

  useEffect(() => {
    if (id) {
      getRoomById(id)
        .then(res => setRoom(res.data))
        .catch(() => {});
    }
  }, [id]);

  if (!user) { navigate('/login'); return null; }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      await createRequest({
        roomId: Number(id),
        studentName: form.fullName,
        studentEmail: form.email,
        studentPhone: form.phone,
        moveInDate: form.moveInDate,
        duration: form.duration,
        message: form.message,
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError('❌ Erreur lors de l\'envoi de la demande. Veuillez réessayer.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div style={s.page}>
        <nav style={s.navbar}>
          <img src={logoImg} alt="GlamRoom" style={s.navLogo} onClick={() => navigate('/')} />
        </nav>
        <div style={s.successWrap}>
          <div style={s.successCard}>
            <div style={s.successIcon}><AppIcon icon={CheckCircleIcon} size={48} color="#388E3C" /></div>
            <h2 style={s.successTitle}>Demande envoyée !</h2>
            <p style={s.successSub}>
              Votre demande pour <strong>{room?.title || 'la chambre'}</strong> a été soumise.
              Vous recevrez une réponse prochainement.
            </p>
            <div style={s.successBtns}>
              <button style={s.btnPrimary} onClick={() => navigate('/profile')}>
                Voir mes demandes
              </button>
              <button style={s.btnOutline} onClick={() => navigate('/')}>
                Retour au dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={s.page}>
      <nav style={s.navbar}>
        <img src={logoImg} alt="GlamRoom" style={s.navLogo} onClick={() => navigate('/')} />
        <button style={s.navBack} onClick={() => navigate(-1)}>← Retour</button>
      </nav>

      <div style={s.container}>
        <div style={s.layout}>

          {/* FORM */}
          <div style={s.formCard}>
            <h1 style={s.formTitle}>Faire une demande</h1>
            <p style={s.formSub}>Remplissez le formulaire ci-dessous. Le propriétaire vous contactera rapidement.</p>

            <form onSubmit={handleSubmit} style={s.form}>
              <div style={s.fieldRow}>
                <div style={s.fieldGroup}>
                  <label style={s.label}>Nom complet *</label>
                  <input
                    style={s.input}
                    value={form.fullName}
                    onChange={e => setForm({ ...form, fullName: e.target.value })}
                    required
                  />
                </div>
                <div style={s.fieldGroup}>
                  <label style={s.label}>Email *</label>
                  <input
                    style={s.input}
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div style={s.fieldRow}>
                <div style={s.fieldGroup}>
                  <label style={s.label}>Téléphone *</label>
                  <input
                    style={s.input}
                    placeholder="+212 6XX XXX XXX"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    required
                  />
                </div>
                <div style={s.fieldGroup}>
                  <label style={s.label}>Date d'emménagement souhaitée *</label>
                  <input
                    style={s.input}
                    type="date"
                    value={form.moveInDate}
                    onChange={e => setForm({ ...form, moveInDate: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div style={s.fieldGroup}>
                <label style={s.label}>Durée de séjour prévue</label>
                <select
                  style={s.input}
                  value={form.duration}
                  onChange={e => setForm({ ...form, duration: e.target.value })}
                >
                  <option value="">Sélectionner...</option>
                  <option value="1 mois">1 mois</option>
                  <option value="3 mois">3 mois</option>
                  <option value="6 mois">6 mois</option>
                  <option value="1 an">1 an</option>
                  <option value="Plus d'un an">Plus d'un an</option>
                </select>
              </div>

              <div style={s.fieldGroup}>
                <label style={s.label}>Message au propriétaire</label>
                <textarea
                  style={{ ...s.input, minHeight: '100px', resize: 'vertical' }}
                  placeholder="Présentez-vous brièvement, précisez vos besoins..."
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                />
              </div>

              {submitError && (
                <div style={{ ...s.noticeBox, background: '#FFEBEE', border: '1px solid #EF9A9A', color: '#C62828' }}>
                  {submitError}
                </div>
              )}

              <button style={{ ...s.btnSubmit, opacity: submitting ? 0.7 : 1 }} type="submit" disabled={submitting}>
                {submitting ? 'Envoi en cours...' : 'Envoyer la demande'}
              </button>
            </form>
          </div>

          {/* ROOM SUMMARY */}
          {room && (
            <div style={s.roomSummary}>
              <h3 style={s.summaryTitle}>Chambre sélectionnée</h3>
              {room.imageUrl && (
                <img src={room.imageUrl.split(',')[0]} alt={room.title} style={s.summaryImg} />
              )}
              <div style={s.summaryBody}>
                <h4 style={s.summaryRoomTitle}>{room.title}</h4>
                {room.location && (
                  <p style={s.summaryMeta}>
                    <IconText icon={MapPinIcon} size="xs" color={C.muted}>{room.location}</IconText>
                  </p>
                )}
                {room.price && <p style={s.summaryPrice}>{room.price} DH / mois</p>}
                {room.type && (
                  <p style={s.summaryMeta}>
                    <IconText icon={TagIcon} size="xs" color={C.muted}>{room.type}</IconText>
                  </p>
                )}
                {room.surface && (
                  <p style={s.summaryMeta}>
                    <IconText icon={RulerIcon} size="xs" color={C.muted}>{room.surface} m²</IconText>
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: '100vh', background: C.light, fontFamily: "'Georgia', serif" },
  navbar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 40px', height: '70px', background: C.white,
    borderBottom: `1px solid ${C.border}`,
    boxShadow: '0 2px 12px rgba(92,74,74,0.07)',
  },
  navLogo: { height: '38px', objectFit: 'contain', cursor: 'pointer' },
  navBack: {
    padding: '8px 18px', background: 'transparent', border: `1px solid ${C.border}`,
    borderRadius: '20px', fontSize: '13px', color: C.mauve, cursor: 'pointer',
  },
  container: { padding: '40px' },
  layout: { display: 'flex', gap: '28px', maxWidth: '900px', margin: '0 auto' },
  formCard: {
    flex: 1, background: C.white, borderRadius: '20px',
    padding: '36px', border: `1px solid ${C.border}`,
    boxShadow: '0 4px 20px rgba(92,74,74,0.07)',
  },
  formTitle: { fontSize: '22px', fontWeight: '700', color: C.dark, marginBottom: '8px' },
  formSub: { fontSize: '13px', color: C.muted, marginBottom: '28px', lineHeight: 1.6 },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  fieldRow: { display: 'flex', gap: '16px' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 },
  label: { fontSize: '11px', fontWeight: '600', color: C.dark, textTransform: 'uppercase', letterSpacing: '0.6px' },
  input: {
    padding: '11px 14px', borderRadius: '10px', border: `1px solid ${C.border}`,
    fontSize: '14px', color: C.dark, background: C.light,
    outline: 'none', fontFamily: 'inherit',
  },
  noticeBox: {
    background: '#FFF8E1', border: '1px solid #FFE082', borderRadius: '10px',
    padding: '12px 16px', fontSize: '13px', color: '#92690A',
  },
  btnSubmit: {
    padding: '13px', background: C.mauve, color: C.white, border: 'none',
    borderRadius: '12px', fontSize: '15px', fontWeight: '500',
    cursor: 'pointer', marginTop: '8px',
  },

  /* ROOM SUMMARY */
  roomSummary: {
    width: '240px', minWidth: '240px', background: C.white,
    borderRadius: '16px', border: `1px solid ${C.border}`,
    overflow: 'hidden', alignSelf: 'flex-start',
    boxShadow: '0 4px 20px rgba(92,74,74,0.07)',
  },
  summaryTitle: {
    fontSize: '12px', fontWeight: '600', color: C.muted,
    textTransform: 'uppercase', letterSpacing: '0.6px',
    padding: '16px 16px 0',
  },
  summaryImg: { width: '100%', height: '150px', objectFit: 'cover', marginTop: '12px' },
  summaryBody: { padding: '16px' },
  summaryRoomTitle: { fontSize: '15px', fontWeight: '600', color: C.dark, marginBottom: '8px' },
  summaryMeta: { fontSize: '12px', color: C.muted, marginBottom: '4px' },
  summaryPrice: { fontSize: '16px', fontWeight: '700', color: C.mauve, marginBottom: '6px' },

  /* SUCCESS */
  successWrap: {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    minHeight: 'calc(100vh - 70px)', padding: '40px',
  },
  successCard: {
    background: C.white, borderRadius: '20px', padding: '48px 40px',
    border: `1px solid ${C.border}`, textAlign: 'center', maxWidth: '460px',
    boxShadow: '0 8px 32px rgba(92,74,74,0.1)',
  },
  successIcon: { fontSize: '56px', marginBottom: '20px' },
  successTitle: { fontSize: '24px', fontWeight: '700', color: C.dark, marginBottom: '12px' },
  successSub: { fontSize: '14px', color: C.muted, lineHeight: 1.7, marginBottom: '28px' },
  successBtns: { display: 'flex', flexDirection: 'column', gap: '10px' },
  btnPrimary: {
    padding: '13px', background: C.mauve, color: C.white, border: 'none',
    borderRadius: '12px', fontSize: '14px', cursor: 'pointer',
  },
  btnOutline: {
    padding: '13px', background: 'transparent', border: `1px solid ${C.border}`,
    borderRadius: '12px', fontSize: '14px', color: C.mauve, cursor: 'pointer',
  },
};