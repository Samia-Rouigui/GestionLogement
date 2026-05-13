import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logoImg from '../assets/m.png';
import bgImg from '../assets/img1.png'; // ← TON IMAGE DE FOND (à placer dans assets/)

const C = {
  blush: '#E8C4B8', cream: '#F2EDE4', mauve: '#9E7B7B',
  sand: '#D4C9A8', dark: '#5C4A4A', light: '#FAF7F2',
  white: '#FFFFFF', muted: '#B0A89A', border: '#EDE8E0',
  success: '#388E3C', danger: '#C62828', warning: '#F59E0B',
};

const TABS = ['Profil', 'Mes demandes', 'Historique', 'Messagerie'];

const MOCK_REQUESTS = [
  { id: 1, room: 'Chambre Jasmin', location: 'Guéliz', price: 2200, status: 'pending', date: '2025-05-10' },
  { id: 2, room: 'Studio Atlas', location: 'Hivernage', price: 3500, status: 'accepted', date: '2025-04-22' },
  { id: 3, room: 'Chambre Rose', location: 'Médina', price: 1800, status: 'rejected', date: '2025-03-15' },
];

const MOCK_MESSAGES = [
  { id: 1, from: 'Owner', text: 'Bonjour ! Votre demande a été reçue.', time: '10:32', isOwner: true },
  { id: 2, from: 'Moi', text: 'Merci ! Quand est-ce que je peux visiter ?', time: '10:45', isOwner: false },
  { id: 3, from: 'Owner', text: 'Disponible samedi matin à 10h ?', time: '11:00', isOwner: true },
];

const STATUS_CONFIG = {
  pending:  { label: 'En attente',  bg: '#FFF8E1', color: '#F59E0B' },
  accepted: { label: 'Acceptée',    bg: '#E8F5E9', color: '#388E3C' },
  rejected: { label: 'Refusée',     bg: '#FEECEC', color: '#C62828' },
};

export default function StudentProfile() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Profil');
  const [msgInput, setMsgInput] = useState('');

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div style={s.page}>
      {/* ── BACKGROUND IMAGE ── */}
      <div style={s.bgLayer}>
        <div style={{ ...s.bgImage, backgroundImage: `url(${bgImg})` }} />
        <div style={s.bgOverlay} />
      </div>

      {/* ── NAVBAR ── */}
      <nav style={s.navbar}>
        <img src={logoImg} alt="GlamRoom" style={s.navLogo} onClick={() => navigate('/')} />
        <div style={s.navRight}>
          <button style={s.navBtnBack} onClick={() => navigate('/')}>← Retour au dashboard</button>
          <button style={s.navBtnLogout} onClick={() => { logoutUser(); navigate('/'); }}>
            Déconnexion
          </button>
        </div>
      </nav>

      <div style={s.layout}>
        {/* SIDEBAR */}
        <aside style={s.sidebar}>
          <div style={s.avatarWrap}>
            <div style={s.avatar}>
              {(user.fullName || user.email || 'U')[0].toUpperCase()}
            </div>
            <h2 style={s.sidebarName}>{user.fullName || 'Étudiant'}</h2>
            <p style={s.sidebarEmail}>{user.email}</p>
            <span style={s.roleBadge}>🎓 Étudiant</span>
          </div>

          <nav style={s.sideNav}>
            {TABS.map(tab => (
              <button
                key={tab}
                style={{ ...s.sideNavItem, ...(activeTab === tab ? s.sideNavActive : {}) }}
                onClick={() => setActiveTab(tab)}
              >
                <span style={s.sideNavIcon}>
                  {tab === 'Profil' ? '👤' : tab === 'Mes demandes' ? '📋' : tab === 'Historique' ? '📅' : '💬'}
                </span>
                {tab}
              </button>
            ))}
          </nav>
        </aside>

        {/* MAIN CONTENT */}
        <main style={s.main}>
          {activeTab === 'Profil' && <ProfileTab user={user} />}
          {activeTab === 'Mes demandes' && <RequestsTab />}
          {activeTab === 'Historique' && <HistoryTab />}
          {activeTab === 'Messagerie' && <MessagingTab messages={MOCK_MESSAGES} msgInput={msgInput} setMsgInput={setMsgInput} />}
        </main>
      </div>
    </div>
  );
}

/* ── TAB: PROFIL ── */
function ProfileTab({ user }) {
  const [profileData, setProfileData] = useState({
    fullName: user.fullName || '',
    email: user.email || '',
    phone: user.phone || '',
    city: user.city || '',
  });

  const [editingField, setEditingField] = useState(null);
  const [tempValue, setTempValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const startEdit = (field) => {
    setEditingField(field);
    setTempValue(profileData[field]);
    setMessage({ text: '', type: '' });
  };

  const cancelEdit = () => {
    setEditingField(null);
    setTempValue('');
    setMessage({ text: '', type: '' });
  };

  const saveField = async (field) => {
    if (!tempValue.trim()) {
      setMessage({ text: 'Ce champ ne peut pas être vide.', type: 'error' });
      return;
    }
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 600));
      setProfileData(prev => ({ ...prev, [field]: tempValue }));
      setMessage({ text: '✅ Modification enregistrée avec succès !', type: 'success' });
      setEditingField(null);
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    } catch (err) {
      setMessage({ text: '❌ Erreur lors de la sauvegarde.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: 'fullName', label: 'Nom complet', type: 'text', placeholder: 'Votre nom complet' },
    { key: 'email', label: 'Email', type: 'email', placeholder: 'votre@email.com' },
    { key: 'phone', label: 'Téléphone', type: 'tel', placeholder: '+212 6XX XXX XXX' },
    { key: 'city', label: 'Ville', type: 'text', placeholder: 'Ex: Marrakech' },
  ];

  return (
    <div style={s.section}>
      <h2 style={s.sectionTitle}>Mon profil</h2>

      {message.text && (
        <div style={{
          ...s.alert,
          background: message.type === 'success' ? '#E8F5E9' : '#FEECEC',
          color: message.type === 'success' ? C.success : C.danger,
          borderColor: message.type === 'success' ? '#A5D6A7' : '#EF9A9A',
        }}>
          {message.text}
        </div>
      )}

      <div style={s.profileCard}>
        {fields.map(f => (
          <div key={f.key} style={s.profileRow}>
            <div style={s.fieldHeader}>
              <label style={s.fieldLabel}>{f.label}</label>
              {editingField !== f.key && (
                <button style={s.editBtn} onClick={() => startEdit(f.key)}>
                  ✏️ Modifier
                </button>
              )}
            </div>

            {editingField === f.key ? (
              <div style={s.editRow}>
                <input
                  style={{ ...s.fieldInput, borderColor: C.mauve }}
                  type={f.type}
                  placeholder={f.placeholder}
                  value={tempValue}
                  onChange={e => setTempValue(e.target.value)}
                  autoFocus
                  disabled={loading}
                />
                <div style={s.editActions}>
                  <button style={s.btnSave} onClick={() => saveField(f.key)} disabled={loading}>
                    {loading ? '⏳ ...' : '💾 Enregistrer'}
                  </button>
                  <button style={s.btnCancel} onClick={cancelEdit} disabled={loading}>
                    ❌ Annuler
                  </button>
                </div>
              </div>
            ) : (
              <input
                style={s.fieldInput}
                value={profileData[f.key] || ''}
                readOnly
              />
            )}
          </div>
        ))}

        <div style={s.passwordSection}>
          <div style={s.passwordHeader}>
            <span style={s.passwordIcon}>🔒</span>
            <div>
              <p style={s.passwordTitle}>Sécurité du compte</p>
              <p style={s.passwordSub}>Changez votre mot de passe pour plus de sécurité</p>
            </div>
          </div>
          <button style={s.btnPassword} onClick={() => setShowPasswordModal(true)}>
            Changer le mot de passe
          </button>
        </div>
      </div>

      {showPasswordModal && (
        <PasswordModal onClose={() => setShowPasswordModal(false)} />
      )}
    </div>
  );
}

/* ── MODAL: CHANGEMENT DE MOT DE PASSE ── */
function PasswordModal({ onClose }) {
  const [form, setForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const validate = () => {
    const errs = {};
    if (!form.currentPassword) errs.currentPassword = 'Veuillez entrer votre mot de passe actuel.';
    if (!form.newPassword) errs.newPassword = 'Veuillez entrer un nouveau mot de passe.';
    else if (form.newPassword.length < 6) errs.newPassword = 'Minimum 6 caractères.';
    if (form.newPassword !== form.confirmPassword) errs.confirmPassword = 'Les mots de passe ne correspondent pas.';
    if (form.newPassword === form.currentPassword) errs.newPassword = 'Le nouveau mot de passe doit être différent.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1000));
      setStep(2);
      setTimeout(() => onClose(), 2500);
    } catch (err) {
      setErrors({ submit: 'Mot de passe actuel incorrect ou erreur serveur.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={s.modalOverlay} onClick={onClose}>
      <div style={s.modal} onClick={e => e.stopPropagation()}>
        {step === 1 ? (
          <>
            <div style={s.modalHeader}>
              <h3 style={s.modalTitle}>🔐 Changer le mot de passe</h3>
              <button style={s.modalClose} onClick={onClose}>✕</button>
            </div>

            {errors.submit && (
              <div style={{ ...s.alert, background: '#FEECEC', color: C.danger, borderColor: '#EF9A9A' }}>
                {errors.submit}
              </div>
            )}

            <form onSubmit={handleSubmit} style={s.passwordForm}>
              <div style={s.formGroup}>
                <label style={s.formLabel}>Mot de passe actuel *</label>
                <input
                  style={{ ...s.formInput, ...(errors.currentPassword ? s.inputError : {}) }}
                  type="password"
                  placeholder="••••••••"
                  value={form.currentPassword}
                  onChange={e => setForm({ ...form, currentPassword: e.target.value })}
                />
                {errors.currentPassword && <span style={s.errorText}>{errors.currentPassword}</span>}
              </div>

              <div style={s.formGroup}>
                <label style={s.formLabel}>Nouveau mot de passe *</label>
                <input
                  style={{ ...s.formInput, ...(errors.newPassword ? s.inputError : {}) }}
                  type="password"
                  placeholder="Minimum 6 caractères"
                  value={form.newPassword}
                  onChange={e => setForm({ ...form, newPassword: e.target.value })}
                />
                {errors.newPassword && <span style={s.errorText}>{errors.newPassword}</span>}
                <PasswordStrength password={form.newPassword} />
              </div>

              <div style={s.formGroup}>
                <label style={s.formLabel}>Confirmer le nouveau mot de passe *</label>
                <input
                  style={{ ...s.formInput, ...(errors.confirmPassword ? s.inputError : {}) }}
                  type="password"
                  placeholder="••••••••"
                  value={form.confirmPassword}
                  onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                />
                {errors.confirmPassword && <span style={s.errorText}>{errors.confirmPassword}</span>}
              </div>

              <div style={s.modalActions}>
                <button type="button" style={s.btnCancel} onClick={onClose} disabled={loading}>
                  Annuler
                </button>
                <button type="submit" style={s.btnPrimary} disabled={loading}>
                  {loading ? '⏳ Vérification...' : '✅ Confirmer le changement'}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div style={s.successScreen}>
            <div style={s.successIcon}>🎉</div>
            <h3 style={s.successTitle}>Mot de passe modifié !</h3>
            <p style={s.successText}>Votre mot de passe a été changé avec succès.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── INDICATEUR DE FORCE DU MOT DE PASSE ── */
function PasswordStrength({ password }) {
  const getStrength = () => {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const strength = getStrength();
  const levels = [
    { label: 'Très faible', color: '#C62828' },
    { label: 'Faible', color: '#F59E0B' },
    { label: 'Moyen', color: '#F59E0B' },
    { label: 'Fort', color: '#388E3C' },
    { label: 'Très fort', color: '#2E7D32' },
  ];

  if (!password) return null;

  return (
    <div style={s.strengthBar}>
      <div style={s.strengthTrack}>
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{
            ...s.strengthSegment,
            background: i <= strength ? levels[strength - 1].color : C.border,
          }} />
        ))}
      </div>
      <span style={{ ...s.strengthLabel, color: levels[strength - 1].color }}>
        {levels[strength - 1].label}
      </span>
    </div>
  );
}

/* ── TAB: MES DEMANDES ── */
function RequestsTab() {
  return (
    <div style={s.section}>
      <h2 style={s.sectionTitle}>Mes demandes en cours</h2>
      <div style={s.requestsList}>
        {MOCK_REQUESTS.filter(r => r.status === 'pending').map(req => (
          <RequestCard key={req.id} req={req} />
        ))}
        {MOCK_REQUESTS.filter(r => r.status === 'pending').length === 0 && (
          <div style={s.emptyState}>
            <p style={s.emptyIcon}>📭</p>
            <p style={s.emptyText}>Aucune demande en cours.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── TAB: HISTORIQUE ── */
function HistoryTab() {
  return (
    <div style={s.section}>
      <h2 style={s.sectionTitle}>Historique des demandes</h2>
      <div style={s.requestsList}>
        {MOCK_REQUESTS.map(req => (
          <RequestCard key={req.id} req={req} showAll />
        ))}
      </div>
    </div>
  );
}

function RequestCard({ req }) {
  const cfg = STATUS_CONFIG[req.status];
  return (
    <div style={s.reqCard}>
      <div style={s.reqLeft}>
        <h3 style={s.reqRoom}>{req.room}</h3>
        <p style={s.reqMeta}>📍 {req.location} · {req.price} DH/mois</p>
        <p style={s.reqDate}>Demande le {req.date}</p>
      </div>
      <span style={{ ...s.statusBadge, background: cfg.bg, color: cfg.color }}>
        {cfg.label}
      </span>
    </div>
  );
}

/* ── TAB: MESSAGERIE ── */
function MessagingTab({ messages, msgInput, setMsgInput }) {
  return (
    <div style={s.section}>
      <h2 style={s.sectionTitle}>Messagerie</h2>
      <div style={s.chatNotice}>
        <span style={s.chatNoticeIcon}>🚧</span>
        <div>
          <p style={s.chatNoticeTitle}>Fonctionnalité en développement</p>
          <p style={s.chatNoticeSub}>La messagerie en temps réel sera disponible prochainement.</p>
        </div>
      </div>

      <div style={s.chatBox}>
        <div style={s.chatHeader}>
          <div style={s.chatAvatar}>O</div>
          <div>
            <p style={s.chatOwnerName}>Propriétaire</p>
            <p style={s.chatRoomName}>Studio Atlas — Hivernage</p>
          </div>
        </div>

        <div style={s.chatMessages}>
          {messages.map(msg => (
            <div
              key={msg.id}
              style={{ ...s.msgBubbleWrap, justifyContent: msg.isOwner ? 'flex-start' : 'flex-end' }}
            >
              <div style={{ ...s.msgBubble, ...(msg.isOwner ? s.msgBubbleOwner : s.msgBubbleMe) }}>
                <p style={s.msgText}>{msg.text}</p>
                <span style={s.msgTime}>{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={s.chatInputRow}>
          <input
            style={s.chatInput}
            placeholder="Écrire un message... (désactivé)"
            value={msgInput}
            onChange={e => setMsgInput(e.target.value)}
            disabled
          />
          <button style={s.chatSendBtn} disabled>Envoyer</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   STYLES - AVEC BACKGROUND IMAGE
   ═══════════════════════════════════════ */
const s = {
  /* PAGE AVEC FOND D'ÉCRAN */
  page: {
    minHeight: '100vh',
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    position: 'relative',
  },

  /* COUCHE BACKGROUND */
  bgLayer: {
    position: 'fixed',
    inset: 0,
    zIndex: 0,
    overflow: 'hidden',
  },
  bgImage: {
    position: 'absolute',
    inset: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    filter: 'brightness(0.92) saturate(0.85)',
    transform: 'scale(1.05)', // léger zoom pour éviter les bords blancs
  },
  bgOverlay: {
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(135deg, rgba(250,247,242,0.88) 0%, rgba(242,237,228,0.85) 50%, rgba(250,247,242,0.9) 100%)`,
    backdropFilter: 'blur(2px)',
  },

  /* NAVBAR - par-dessus le fond */
  navbar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 40px', height: '70px', background: 'rgba(255,255,255,0.85)',
    borderBottom: `1px solid ${C.border}`,
    boxShadow: '0 2px 12px rgba(92,74,74,0.07)',
    position: 'sticky', top: 0, zIndex: 100,
    backdropFilter: 'blur(12px)',
  },
  navLogo: { height: '100px', marginTop:'20px', objectFit: 'contain', cursor: 'pointer' },
  navRight: { display: 'flex', gap: '12px' },
  navBtnBack: {
    padding: '8px 18px', background: 'transparent', border: `1px solid ${C.border}`,
    borderRadius: '20px', fontSize: '13px', color: C.mauve, cursor: 'pointer',
  },
  navBtnLogout: {
    padding: '8px 18px', background: C.mauve, color: C.white,
    border: 'none', borderRadius: '20px', fontSize: '13px', cursor: 'pointer',
  },

  /* LAYOUT */
  layout: {
    display: 'flex',
    minHeight: 'calc(100vh - 70px)',
    position: 'relative',
    zIndex: 1,
  },

  /* SIDEBAR - effet glassmorphism */
  sidebar: {
    width: '260px', minWidth: '260px',
    background: 'rgba(255,255,255,0.72)',
    borderRight: `1px solid ${C.border}`,
    padding: '32px 20px',
    display: 'flex', flexDirection: 'column', gap: '24px',
    backdropFilter: 'blur(16px)',
  },
  avatarWrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
  avatar: {
    width: '72px', height: '72px', borderRadius: '50%',
    background: `linear-gradient(135deg, ${C.blush}, ${C.mauve})`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '28px', fontWeight: '700', color: C.white,
    boxShadow: '0 4px 12px rgba(158,123,123,0.3)',
  },
  sidebarName: { fontSize: '16px', fontWeight: '600', color: C.dark, margin: 0 },
  sidebarEmail: { fontSize: '12px', color: C.muted, margin: 0 },
  roleBadge: {
    background: 'rgba(242,237,228,0.8)', color: C.mauve, fontSize: '11px',
    padding: '4px 12px', borderRadius: '20px', fontWeight: '500',
  },
  sideNav: { display: 'flex', flexDirection: 'column', gap: '4px' },
  sideNavItem: {
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '11px 14px', borderRadius: '10px', border: 'none',
    background: 'transparent', fontSize: '14px', color: C.dark,
    cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
    transition: 'all 0.2s',
  },
  sideNavActive: {
    background: 'rgba(242,237,228,0.9)',
    color: C.mauve,
    fontWeight: '600',
    boxShadow: '0 2px 8px rgba(158,123,123,0.1)',
  },
  sideNavIcon: { fontSize: '16px' },

  /* MAIN */
  main: { flex: 1, padding: '36px 40px', overflowY: 'auto', position: 'relative', zIndex: 1 },
  section: { maxWidth: '700px' },
  sectionTitle: { fontSize: '22px', fontWeight: '700', color: C.dark, marginBottom: '24px' },

  /* ALERT */
  alert: {
    padding: '12px 16px', borderRadius: '10px', fontSize: '13px',
    marginBottom: '16px', border: '1px solid', fontWeight: '500',
  },

  /* PROFILE - carte avec transparence */
  profileCard: {
    background: 'rgba(255,255,255,0.82)',
    borderRadius: '16px', padding: '28px',
    border: `1px solid ${C.border}`,
    display: 'flex', flexDirection: 'column', gap: '20px',
    boxShadow: '0 8px 32px rgba(92,74,74,0.08)',
    backdropFilter: 'blur(12px)',
  },
  profileRow: { display: 'flex', flexDirection: 'column', gap: '6px' },
  fieldHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  fieldLabel: { fontSize: '11px', fontWeight: '600', color: C.dark, textTransform: 'uppercase', letterSpacing: '0.6px' },
  editBtn: {
    padding: '4px 10px', background: 'rgba(255,255,255,0.6)', border: `1px solid ${C.border}`,
    borderRadius: '6px', fontSize: '11px', color: C.mauve, cursor: 'pointer',
  },
  editRow: { display: 'flex', flexDirection: 'column', gap: '8px' },
  editActions: { display: 'flex', gap: '8px' },
  btnSave: {
    padding: '8px 16px', background: C.success, color: C.white,
    border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '500',
    cursor: 'pointer',
  },
  btnCancel: {
    padding: '8px 16px', background: 'rgba(255,255,255,0.6)', color: C.muted,
    border: `1px solid ${C.border}`, borderRadius: '8px', fontSize: '13px',
    cursor: 'pointer',
  },
  fieldInput: {
    padding: '11px 14px', borderRadius: '10px', border: `1px solid ${C.border}`,
    fontSize: '14px', color: C.dark, background: 'rgba(250,247,242,0.8)', outline: 'none',
    width: '100%', boxSizing: 'border-box',
  },

  /* PASSWORD SECTION */
  passwordSection: {
    marginTop: '8px', padding: '20px',
    background: 'rgba(242,237,228,0.6)',
    borderRadius: '12px', border: `1px dashed ${C.border}`,
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  passwordHeader: { display: 'flex', gap: '12px', alignItems: 'center' },
  passwordIcon: { fontSize: '24px' },
  passwordTitle: { fontSize: '14px', fontWeight: '600', color: C.dark, margin: '0 0 2px' },
  passwordSub: { fontSize: '12px', color: C.muted, margin: 0 },
  btnPassword: {
    padding: '10px 20px', background: C.mauve, color: C.white,
    border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: '500',
    cursor: 'pointer',
  },

  /* MODAL */
  modalOverlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, backdropFilter: 'blur(4px)',
  },
  modal: {
    background: C.white, borderRadius: '20px', padding: '28px',
    width: '100%', maxWidth: '440px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
  },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  modalTitle: { fontSize: '18px', fontWeight: '700', color: C.dark, margin: 0 },
  modalClose: {
    background: 'none', border: 'none', fontSize: '20px', color: C.muted,
    cursor: 'pointer', padding: '4px',
  },
  passwordForm: { display: 'flex', flexDirection: 'column', gap: '16px' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  formLabel: { fontSize: '12px', fontWeight: '600', color: C.dark },
  formInput: {
    padding: '11px 14px', borderRadius: '10px', border: `1px solid ${C.border}`,
    fontSize: '14px', color: C.dark, background: C.light, outline: 'none',
  },
  inputError: { borderColor: C.danger, background: '#FEECEC' },
  errorText: { fontSize: '11px', color: C.danger, marginTop: '2px' },
  modalActions: { display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' },
  btnPrimary: {
    padding: '10px 20px', background: C.mauve, color: C.white,
    border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: '500',
    cursor: 'pointer',
  },

  /* SUCCESS SCREEN */
  successScreen: { textAlign: 'center', padding: '20px' },
  successIcon: { fontSize: '48px', marginBottom: '12px' },
  successTitle: { fontSize: '18px', fontWeight: '700', color: C.dark, marginBottom: '8px' },
  successText: { fontSize: '14px', color: C.muted },

  /* PASSWORD STRENGTH */
  strengthBar: { marginTop: '6px' },
  strengthTrack: { display: 'flex', gap: '4px', marginBottom: '4px' },
  strengthSegment: { flex: 1, height: '4px', borderRadius: '2px', transition: 'background 0.3s' },
  strengthLabel: { fontSize: '11px', fontWeight: '500' },

  /* REQUESTS - cartes avec transparence */
  requestsList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  reqCard: {
    background: 'rgba(255,255,255,0.8)',
    borderRadius: '12px', padding: '16px 20px',
    border: `1px solid ${C.border}`,
    display: 'flex',
    justifyContent: 'space-between', alignItems: 'center',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 2px 8px rgba(92,74,74,0.04)',
  },
  reqLeft: {},
  reqRoom: { fontSize: '15px', fontWeight: '600', color: C.dark, margin: '0 0 4px' },
  reqMeta: { fontSize: '13px', color: C.muted, margin: '0 0 4px' },
  reqDate: { fontSize: '12px', color: C.muted, margin: 0 },
  statusBadge: {
    padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600',
  },
  emptyState: { textAlign: 'center', padding: '60px 20px' },
  emptyIcon: { fontSize: '40px', marginBottom: '12px' },
  emptyText: { fontSize: '14px', color: C.muted },

  /* CHAT */
  chatNotice: {
    display: 'flex', gap: '12px', alignItems: 'flex-start',
    background: 'rgba(255,248,225,0.8)', border: '1px solid #FFE082',
    borderRadius: '12px', padding: '14px 18px', marginBottom: '20px',
    backdropFilter: 'blur(8px)',
  },
  chatNoticeIcon: { fontSize: '20px' },
  chatNoticeTitle: { fontSize: '13px', fontWeight: '600', color: '#92690A', margin: '0 0 4px' },
  chatNoticeSub: { fontSize: '12px', color: '#B8860B', margin: 0 },
  chatBox: {
    background: 'rgba(255,255,255,0.8)',
    borderRadius: '16px', border: `1px solid ${C.border}`,
    overflow: 'hidden',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 4px 16px rgba(92,74,74,0.06)',
  },
  chatHeader: {
    display: 'flex', alignItems: 'center', gap: '12px',
    padding: '14px 20px', borderBottom: `1px solid ${C.border}`,
    background: 'rgba(242,237,228,0.6)',
  },
  chatAvatar: {
    width: '38px', height: '38px', borderRadius: '50%',
    background: C.mauve, color: C.white, display: 'flex',
    alignItems: 'center', justifyContent: 'center', fontWeight: '700',
  },
  chatOwnerName: { fontSize: '14px', fontWeight: '600', color: C.dark, margin: 0 },
  chatRoomName: { fontSize: '12px', color: C.muted, margin: 0 },
  chatMessages: {
    padding: '20px', display: 'flex', flexDirection: 'column',
    gap: '12px', minHeight: '240px', maxHeight: '320px', overflowY: 'auto',
  },
  msgBubbleWrap: { display: 'flex' },
  msgBubble: { maxWidth: '75%', padding: '10px 14px', borderRadius: '14px' },
  msgBubbleOwner: { background: 'rgba(242,237,228,0.9)', borderTopLeftRadius: '4px' },
  msgBubbleMe: { background: C.mauve, borderTopRightRadius: '4px' },
  msgText: { fontSize: '14px', margin: '0 0 4px', color: C.dark },
  msgTime: { fontSize: '10px', color: C.muted },
  chatInputRow: {
    display: 'flex', gap: '10px', padding: '14px 20px',
    borderTop: `1px solid ${C.border}`,
  },
  chatInput: {
    flex: 1, padding: '10px 14px', borderRadius: '10px',
    border: `1px solid ${C.border}`, fontSize: '13px',
    background: C.light, color: C.muted, outline: 'none',
  },
  chatSendBtn: {
    padding: '10px 20px', background: C.border, color: C.muted,
    border: 'none', borderRadius: '10px', fontSize: '13px', cursor: 'not-allowed',
  },
};