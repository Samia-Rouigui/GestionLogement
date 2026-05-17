import { useState, useEffect } from 'react';
import ChatBox from '../components/ChatBox';
import NotifBell from '../components/NotifBell';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getStudentRequests } from '../services/requestService';
import {
  GraduationCapIcon, LockIcon, KeyRoundIcon, PencilIcon, SaveIcon,
  LoaderIcon, XIcon, HomeIcon, CalendarIcon, InboxIcon, MessageSquareIcon,
  AppIcon, IconText, TAB_ICONS, CheckCircleIcon,
} from '../icons';
import logoImg from '../assets/m.png';
import bgImg from '../assets/img1.png';

const C = {
  blush: '#E8C4B8', cream: '#F2EDE4', mauve: '#9E7B7B',
  sand: '#D4C9A8', dark: '#5C4A4A', light: '#FAF7F2',
  white: '#FFFFFF', muted: '#B0A89A', border: '#EDE8E0',
  success: '#388E3C', danger: '#C62828', warning: '#F59E0B',
};

const TABS = ['Profil', 'Mes demandes', 'Historique', 'Messagerie'];



const STATUS_CONFIG = {
  PENDING:  { label: 'En attente',  bg: '#FFF8E1', color: '#F59E0B' },
  ACCEPTED: { label: 'Acceptée',    bg: '#E8F5E9', color: '#388E3C' },
  REJECTED: { label: 'Refusée',     bg: '#FEECEC', color: '#C62828' },
};

export default function StudentProfile() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Profil');
  const [requests, setRequests] = useState([]);
  const [loadingReqs, setLoadingReqs] = useState(true);

  useEffect(() => {
    const refreshRequests = () => {
      getStudentRequests()
        .then(res => setRequests(res.data))
        .catch(() => setRequests([]))
        .finally(() => setLoadingReqs(false));
    };
    
    refreshRequests();
    const interval = setInterval(refreshRequests, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div style={s.page}>
      <div style={s.bgLayer}>
        <div style={{ ...s.bgImage, backgroundImage: `url(${bgImg})` }} />
        <div style={s.bgOverlay} />
      </div>

      <nav style={s.navbar}>
        <img src={logoImg} alt="GlamRoom" style={s.navLogo} onClick={() => navigate('/')} />
        <div style={s.navRight}>
          <NotifBell userId={user?.id} />
          <button style={s.navBtnBack} onClick={() => navigate('/')}>← Retour au dashboard</button>
          <button style={s.navBtnLogout} onClick={() => { logoutUser(); navigate('/'); }}>
            Déconnexion
          </button>
        </div>
      </nav>

      <div style={s.layout}>
        <aside style={s.sidebar}>
          <div style={s.avatarWrap}>
            <div style={s.avatar}>
              {(user.fullName || user.email || 'U')[0].toUpperCase()}
            </div>
            <h2 style={s.sidebarName}>{user.fullName || 'Étudiant'}</h2>
            <p style={s.sidebarEmail}>{user.email}</p>
            <span style={s.roleBadge}>
              <IconText icon={GraduationCapIcon} size={12} color={C.mauve} gap={5}>Étudiant</IconText>
            </span>
          </div>

          <nav style={s.sideNav}>
            {TABS.map(tab => (
              <button
                key={tab}
                style={{ ...s.sideNavItem, ...(activeTab === tab ? s.sideNavActive : {}) }}
                onClick={() => setActiveTab(tab)}
              >
                <span style={s.sideNavIcon}>
                  <AppIcon icon={TAB_ICONS[tab]} size="sm" color={activeTab === tab ? C.mauve : C.muted} />
                </span>
                {tab}
              </button>
            ))}
          </nav>
        </aside>

        <main style={s.main}>
          {activeTab === 'Profil'       && <ProfileTab user={user} />}
          {activeTab === 'Mes demandes' && <RequestsTab requests={requests} loading={loadingReqs} />}
          {activeTab === 'Historique'   && <HistoryTab  requests={requests} loading={loadingReqs} />}
          {activeTab === 'Messagerie' && (
            <MessagingTab user={user} requests={requests} />
          )}
        </main>
      </div>
    </div>
  );
}

/* ── TAB: PROFIL ── */
function ProfileTab({ user }) {
  const [profileData, setProfileData] = useState({
    fullName: user.fullName || '',
    email:    user.email    || '',
    phone:    user.phone    || '',
    city:     user.city     || '',
  });
  const [editingField, setEditingField] = useState(null);
  const [tempValue,    setTempValue]    = useState('');
  const [loading,      setLoading]      = useState(false);
  const [message,      setMessage]      = useState({ text: '', type: '' });
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const startEdit  = (field) => { setEditingField(field); setTempValue(profileData[field]); setMessage({ text: '', type: '' }); };
  const cancelEdit = ()      => { setEditingField(null);  setTempValue(''); setMessage({ text: '', type: '' }); };

  const saveField = async (field) => {
    if (!tempValue.trim()) { setMessage({ text: 'Ce champ ne peut pas être vide.', type: 'error' }); return; }
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 600));
      setProfileData(prev => ({ ...prev, [field]: tempValue }));
      setMessage({ text: '✅ Modification enregistrée avec succès !', type: 'success' });
      setEditingField(null);
      setTimeout(() => setMessage({ text: '', type: '' }), 3000);
    } catch {
      setMessage({ text: '❌ Erreur lors de la sauvegarde.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: 'fullName', label: 'Nom complet', type: 'text',  placeholder: 'Votre nom complet'  },
    { key: 'email',    label: 'Email',        type: 'email', placeholder: 'votre@email.com'    },
    { key: 'phone',    label: 'Téléphone',    type: 'tel',   placeholder: '+212 6XX XXX XXX'   },
    { key: 'city',     label: 'Ville',        type: 'text',  placeholder: 'Ex: Marrakech'      },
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
                  <IconText icon={PencilIcon} size={12} gap={4}>Modifier</IconText>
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
                    {loading ? (
                      <IconText icon={LoaderIcon} size={12} gap={4}>Enregistrement…</IconText>
                    ) : (
                      <IconText icon={SaveIcon} size={12} gap={4}>Enregistrer</IconText>
                    )}
                  </button>
                  <button style={s.btnCancel} onClick={cancelEdit} disabled={loading}>Annuler</button>
                </div>
              </div>
            ) : (
              <input style={s.fieldInput} value={profileData[f.key] || ''} readOnly />
            )}
          </div>
        ))}

        <div style={s.passwordSection}>
          <div style={s.passwordHeader}>
            <span style={s.passwordIcon}><AppIcon icon={LockIcon} size="md" color={C.mauve} /></span>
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

      {showPasswordModal && <PasswordModal onClose={() => setShowPasswordModal(false)} />}
    </div>
  );
}

/* ── MODAL MOT DE PASSE ── */
function PasswordModal({ onClose }) {
  const { changePassword } = useAuth();
  const [form,    setForm]    = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [step,    setStep]    = useState(1);

  const validate = () => {
    const errs = {};
    if (!form.currentPassword)                          errs.currentPassword = 'Veuillez entrer votre mot de passe actuel.';
    if (!form.newPassword)                              errs.newPassword     = 'Veuillez entrer un nouveau mot de passe.';
    else if (form.newPassword.length < 6)               errs.newPassword     = 'Minimum 6 caractères.';
    if (form.newPassword !== form.confirmPassword)      errs.confirmPassword = 'Les mots de passe ne correspondent pas.';
    if (form.newPassword === form.currentPassword && form.currentPassword) errs.newPassword = 'Le nouveau mot de passe doit être différent.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await changePassword({ currentPassword: form.currentPassword, newPassword: form.newPassword });
      setStep(2);
      setTimeout(() => onClose(), 2500);
    } catch (err) {
      const msg = err.message || '';
      setErrors({ submit: msg.includes('401') ? 'Mot de passe actuel incorrect.' : 'Erreur serveur. Réessayez plus tard.' });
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
              <h3 style={s.modalTitle}>
                <IconText icon={KeyRoundIcon} size="sm" gap={8}>Changer le mot de passe</IconText>
              </h3>
              <button style={s.modalClose} onClick={onClose} aria-label="Fermer">
                <AppIcon icon={XIcon} size="sm" color={C.dark} />
              </button>
            </div>

            {errors.submit && (
              <div style={{ ...s.alert, background: '#FEECEC', color: C.danger, borderColor: '#EF9A9A' }}>
                {errors.submit}
              </div>
            )}

            <form onSubmit={handleSubmit} style={s.passwordForm}>
              {[
                { key: 'currentPassword', label: 'Mot de passe actuel *',          placeholder: '••••••••' },
                { key: 'newPassword',     label: 'Nouveau mot de passe *',          placeholder: 'Minimum 6 caractères' },
                { key: 'confirmPassword', label: 'Confirmer le nouveau mot de passe *', placeholder: '••••••••' },
              ].map(f => (
                <div key={f.key} style={s.formGroup}>
                  <label style={s.formLabel}>{f.label}</label>
                  <input
                    style={{ ...s.formInput, ...(errors[f.key] ? s.inputError : {}) }}
                    type="password"
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  />
                  {errors[f.key] && <span style={s.errorText}>{errors[f.key]}</span>}
                  {f.key === 'newPassword' && <PasswordStrength password={form.newPassword} />}
                </div>
              ))}

              <div style={s.modalActions}>
                <button type="button" style={s.btnCancel} onClick={onClose} disabled={loading}>Annuler</button>
                <button type="submit"  style={s.btnPrimary} disabled={loading}>
                  {loading ? (
                    <IconText icon={LoaderIcon} size={12} gap={4}>Vérification…</IconText>
                  ) : (
                    'Confirmer le changement'
                  )}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div style={s.successScreen}>
            <div style={s.successIcon}><AppIcon icon={CheckCircleIcon} size={48} color={C.success} /></div>
            <h3 style={s.successTitle}>Mot de passe modifié !</h3>
            <p style={s.successText}>Votre mot de passe a été changé avec succès.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── PASSWORD STRENGTH ── */
function PasswordStrength({ password }) {
  if (!password) return null;
  let score = 0;
  if (password.length >= 6)           score++;
  if (password.length >= 10)          score++;
  if (/[A-Z]/.test(password))         score++;
  if (/[0-9]/.test(password))         score++;
  if (/[^A-Za-z0-9]/.test(password))  score++;
  const levels = [
    { label: 'Très faible', color: '#C62828' },
    { label: 'Faible',      color: '#F59E0B' },
    { label: 'Moyen',       color: '#F59E0B' },
    { label: 'Fort',        color: '#388E3C' },
    { label: 'Très fort',   color: '#2E7D32' },
  ];
  return (
    <div style={s.strengthBar}>
      <div style={s.strengthTrack}>
        {[1,2,3,4,5].map(i => (
          <div key={i} style={{ ...s.strengthSegment, background: i <= score ? levels[score-1].color : C.border }} />
        ))}
      </div>
      <span style={{ ...s.strengthLabel, color: levels[score-1].color }}>{levels[score-1].label}</span>
    </div>
  );
}

/* ── TAB: MES DEMANDES ── */
function RequestsTab({ requests, loading }) {
  const pending = requests.filter(r => r.status === 'PENDING');
  return (
    <div style={s.section}>
      <h2 style={s.sectionTitle}>Mes demandes en cours</h2>
      <div style={s.requestsList}>
        {loading ? (
          <p style={{ color: C.muted, fontSize: '14px' }}>Chargement...</p>
        ) : pending.length === 0 ? (
          <div style={s.emptyState}>
            <p style={s.emptyIcon}><AppIcon icon={InboxIcon} size={40} color={C.muted} /></p>
            <p style={s.emptyText}>Aucune demande en cours.</p>
          </div>
        ) : (
          pending.map(req => <RequestCard key={req.id} req={req} />)
        )}
      </div>
    </div>
  );
}

/* ── TAB: HISTORIQUE ── */
function HistoryTab({ requests, loading }) {
  const history = requests.filter(r => r.status !== 'PENDING');
  return (
    <div style={s.section}>
      <h2 style={s.sectionTitle}>Historique des demandes</h2>
      <div style={s.requestsList}>
        {loading ? (
          <p style={{ color: C.muted, fontSize: '14px' }}>Chargement...</p>
        ) : history.length === 0 ? (
          <div style={s.emptyState}>
            <p style={s.emptyIcon}><AppIcon icon={InboxIcon} size={40} color={C.muted} /></p>
            <p style={s.emptyText}>Aucune demande pour l'instant.</p>
          </div>
        ) : (
          history.map(req => <RequestCard key={req.id} req={req} />)
        )}
      </div>
    </div>
  );
}

/* ── REQUEST CARD ── */
function RequestCard({ req }) {
  const cfg = STATUS_CONFIG[req.status] || STATUS_CONFIG.PENDING;
  const date = req.createdAt ? req.createdAt.split('T')[0] : '—';
  return (
    <div style={s.reqCard}>
      <div style={s.reqLeft}>
        <h3 style={s.reqRoom}>{req.roomTitle}</h3>
        <p style={s.reqMeta}>
          <IconText icon={CalendarIcon} size={12} color={C.muted} gap={5}>
            Emménagement : {req.moveInDate || '—'} · {req.duration || '—'}
          </IconText>
        </p>
        <p style={s.reqDate}>Demande le {date}</p>
      </div>
      <span style={{ ...s.statusBadge, background: cfg.bg, color: cfg.color }}>
        {cfg.label}
      </span>
    </div>
  );
}

/* ── TAB: MESSAGERIE ── */
/* ── TAB: MESSAGERIE ── */
function MessagingTab({ user, requests }) {
  const [selectedRequest, setSelectedRequest] = useState(null);

  const accepted = requests.filter(r => r.status === 'ACCEPTED');

  return (
    <div style={s.section}>
      <h2 style={s.sectionTitle}>Messagerie</h2>

      {accepted.length === 0 ? (
        <div style={s.emptyState}>
          <p style={s.emptyIcon}><AppIcon icon={MessageSquareIcon} size={40} color={C.muted} /></p>
          <p style={s.emptyText}>
            Aucune demande acceptée pour l'instant.
            La messagerie sera disponible après acceptation d'une demande.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Liste des conversations */}
          {!selectedRequest && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <p style={{ fontSize: '13px', color: '#B0A89A', marginBottom: '8px' }}>
                Sélectionnez une demande pour ouvrir la conversation :
              </p>
              {accepted.map(req => (
                <div
                  key={req.id}
                  onClick={() => setSelectedRequest(req)}
                  style={{
                    background: 'rgba(255,255,255,0.8)',
                    borderRadius: '12px',
                    padding: '16px 20px',
                    border: '1px solid #EDE8E0',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 0.2s'
                  }}
                >
                  <div>
                    <p style={{ fontSize: '15px', fontWeight: '600', color: '#5C4A4A', margin: '0 0 4px' }}>
                      <IconText icon={HomeIcon} size={14} color="#5C4A4A" gap={6}>{req.roomTitle}</IconText>
                    </p>
                    <p style={{ fontSize: '12px', color: '#B0A89A', margin: 0 }}>
                      Cliquez pour ouvrir la conversation
                    </p>
                  </div>
                  <span style={{
                    background: '#E8F5E9',
                    color: '#388E3C',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    Acceptée ✓
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Chat ouvert */}
          {selectedRequest && (
            <div>
              <button
                onClick={() => setSelectedRequest(null)}
                style={{
                  background: 'transparent',
                  border: '1px solid #EDE8E0',
                  borderRadius: '8px',
                  padding: '6px 14px',
                  fontSize: '13px',
                  color: '#9E7B7B',
                  cursor: 'pointer',
                  marginBottom: '16px'
                }}
              >
                ← Retour aux conversations
              </button>

              <p style={{ fontSize: '13px', color: '#B0A89A', marginBottom: '12px' }}>
                <IconText icon={HomeIcon} size={12} color="#B0A89A" gap={6}>
                  Conversation pour : <strong>{selectedRequest.roomTitle}</strong>
                </IconText>
              </p>

              <ChatBox
                rentalRequestId={selectedRequest.id}
                currentUserId={user?.id}
                otherUserId={selectedRequest.ownerId}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
/* ── STYLES ── */
const s = {
  page:         { minHeight: '100vh', fontFamily: "'Inter', 'Segoe UI', sans-serif", position: 'relative' },
  bgLayer:      { position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden' },
  bgImage:      { position: 'absolute', inset: 0, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', filter: 'brightness(0.92) saturate(0.85)', transform: 'scale(1.05)' },
  bgOverlay:    { position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(250,247,242,0.88) 0%, rgba(242,237,228,0.85) 50%, rgba(250,247,242,0.9) 100%)', backdropFilter: 'blur(2px)' },
  navbar:       { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', height: '70px', background: 'rgba(255,255,255,0.85)', borderBottom: `1px solid ${C.border}`, boxShadow: '0 2px 12px rgba(92,74,74,0.07)', position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(12px)' },
  navLogo:      { height: '100px', marginTop: '20px', objectFit: 'contain', cursor: 'pointer' },
  navRight:     { display: 'flex', gap: '12px' },
  navBtnBack:   { padding: '8px 18px', background: 'transparent', border: `1px solid ${C.border}`, borderRadius: '20px', fontSize: '13px', color: C.mauve, cursor: 'pointer' },
  navBtnLogout: { padding: '8px 18px', background: C.mauve, color: C.white, border: 'none', borderRadius: '20px', fontSize: '13px', cursor: 'pointer' },
  layout:       { display: 'flex', minHeight: 'calc(100vh - 70px)', position: 'relative', zIndex: 1 },
  sidebar:      { width: '260px', minWidth: '260px', background: 'rgba(255,255,255,0.72)', borderRight: `1px solid ${C.border}`, padding: '32px 20px', display: 'flex', flexDirection: 'column', gap: '24px', backdropFilter: 'blur(16px)' },
  avatarWrap:   { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
  avatar:       { width: '72px', height: '72px', borderRadius: '50%', background: `linear-gradient(135deg, ${C.blush}, ${C.mauve})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: '700', color: C.white, boxShadow: '0 4px 12px rgba(158,123,123,0.3)' },
  sidebarName:  { fontSize: '16px', fontWeight: '600', color: C.dark, margin: 0 },
  sidebarEmail: { fontSize: '12px', color: C.muted, margin: 0 },
  roleBadge:    { background: 'rgba(242,237,228,0.8)', color: C.mauve, fontSize: '11px', padding: '4px 12px', borderRadius: '20px', fontWeight: '500' },
  sideNav:      { display: 'flex', flexDirection: 'column', gap: '4px' },
  sideNavItem:  { display: 'flex', alignItems: 'center', gap: '10px', padding: '11px 14px', borderRadius: '10px', border: 'none', background: 'transparent', fontSize: '14px', color: C.dark, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', transition: 'all 0.2s' },
  sideNavActive:{ background: 'rgba(242,237,228,0.9)', color: C.mauve, fontWeight: '600', boxShadow: '0 2px 8px rgba(158,123,123,0.1)' },
  sideNavIcon:  { fontSize: '16px' },
  main:         { flex: 1, padding: '36px 40px', overflowY: 'auto', position: 'relative', zIndex: 1 },
  section:      { maxWidth: '700px' },
  sectionTitle: { fontSize: '22px', fontWeight: '700', color: C.dark, marginBottom: '24px' },
  alert:        { padding: '12px 16px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px', border: '1px solid', fontWeight: '500' },
  profileCard:  { background: 'rgba(255,255,255,0.82)', borderRadius: '16px', padding: '28px', border: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', gap: '20px', boxShadow: '0 8px 32px rgba(92,74,74,0.08)', backdropFilter: 'blur(12px)' },
  profileRow:   { display: 'flex', flexDirection: 'column', gap: '6px' },
  fieldHeader:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  fieldLabel:   { fontSize: '11px', fontWeight: '600', color: C.dark, textTransform: 'uppercase', letterSpacing: '0.6px' },
  editBtn:      { padding: '4px 10px', background: 'rgba(255,255,255,0.6)', border: `1px solid ${C.border}`, borderRadius: '6px', fontSize: '11px', color: C.mauve, cursor: 'pointer' },
  editRow:      { display: 'flex', flexDirection: 'column', gap: '8px' },
  editActions:  { display: 'flex', gap: '8px' },
  btnSave:      { padding: '8px 16px', background: C.success, color: C.white, border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '500', cursor: 'pointer' },
  btnCancel:    { padding: '8px 16px', background: 'rgba(255,255,255,0.6)', color: C.muted, border: `1px solid ${C.border}`, borderRadius: '8px', fontSize: '13px', cursor: 'pointer' },
  fieldInput:   { padding: '11px 14px', borderRadius: '10px', border: `1px solid ${C.border}`, fontSize: '14px', color: C.dark, background: 'rgba(250,247,242,0.8)', outline: 'none', width: '100%', boxSizing: 'border-box' },
  passwordSection: { marginTop: '8px', padding: '20px', background: 'rgba(242,237,228,0.6)', borderRadius: '12px', border: `1px dashed ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  passwordHeader:  { display: 'flex', gap: '12px', alignItems: 'center' },
  passwordIcon:    { fontSize: '24px' },
  passwordTitle:   { fontSize: '14px', fontWeight: '600', color: C.dark, margin: '0 0 2px' },
  passwordSub:     { fontSize: '12px', color: C.muted, margin: 0 },
  btnPassword:     { padding: '10px 20px', background: C.mauve, color: C.white, border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: '500', cursor: 'pointer' },
  modalOverlay:    { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' },
  modal:           { background: C.white, borderRadius: '20px', padding: '28px', width: '100%', maxWidth: '440px', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' },
  modalHeader:     { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  modalTitle:      { fontSize: '18px', fontWeight: '700', color: C.dark, margin: 0 },
  modalClose:      { background: 'none', border: 'none', fontSize: '20px', color: C.muted, cursor: 'pointer', padding: '4px' },
  passwordForm:    { display: 'flex', flexDirection: 'column', gap: '16px' },
  formGroup:       { display: 'flex', flexDirection: 'column', gap: '6px' },
  formLabel:       { fontSize: '12px', fontWeight: '600', color: C.dark },
  formInput:       { padding: '11px 14px', borderRadius: '10px', border: `1px solid ${C.border}`, fontSize: '14px', color: C.dark, background: C.light, outline: 'none' },
  inputError:      { borderColor: C.danger, background: '#FEECEC' },
  errorText:       { fontSize: '11px', color: C.danger, marginTop: '2px' },
  modalActions:    { display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' },
  btnPrimary:      { padding: '10px 20px', background: C.mauve, color: C.white, border: 'none', borderRadius: '10px', fontSize: '13px', fontWeight: '500', cursor: 'pointer' },
  successScreen:   { textAlign: 'center', padding: '20px' },
  successIcon:     { fontSize: '48px', marginBottom: '12px' },
  successTitle:    { fontSize: '18px', fontWeight: '700', color: C.dark, marginBottom: '8px' },
  successText:     { fontSize: '14px', color: C.muted },
  strengthBar:     { marginTop: '6px' },
  strengthTrack:   { display: 'flex', gap: '4px', marginBottom: '4px' },
  strengthSegment: { flex: 1, height: '4px', borderRadius: '2px', transition: 'background 0.3s' },
  strengthLabel:   { fontSize: '11px', fontWeight: '500' },
  requestsList:    { display: 'flex', flexDirection: 'column', gap: '12px' },
  reqCard:         { background: 'rgba(255,255,255,0.8)', borderRadius: '12px', padding: '16px 20px', border: `1px solid ${C.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', backdropFilter: 'blur(8px)', boxShadow: '0 2px 8px rgba(92,74,74,0.04)' },
  reqLeft:         {},
  reqRoom:         { fontSize: '15px', fontWeight: '600', color: C.dark, margin: '0 0 4px' },
  reqMeta:         { fontSize: '13px', color: C.muted, margin: '0 0 4px' },
  reqDate:         { fontSize: '12px', color: C.muted, margin: 0 },
  statusBadge:     { padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' },
  emptyState:      { textAlign: 'center', padding: '60px 20px' },
  emptyIcon:       { fontSize: '40px', marginBottom: '12px' },
  emptyText:       { fontSize: '14px', color: C.muted },
  chatNotice:      { display: 'flex', gap: '12px', alignItems: 'flex-start', background: 'rgba(255,248,225,0.8)', border: '1px solid #FFE082', borderRadius: '12px', padding: '14px 18px', marginBottom: '20px', backdropFilter: 'blur(8px)' },
  chatNoticeIcon:  { fontSize: '20px' },
  chatNoticeTitle: { fontSize: '13px', fontWeight: '600', color: '#92690A', margin: '0 0 4px' },
  chatNoticeSub:   { fontSize: '12px', color: '#B8860B', margin: 0 },
  chatBox:         { background: 'rgba(255,255,255,0.8)', borderRadius: '16px', border: `1px solid ${C.border}`, overflow: 'hidden', backdropFilter: 'blur(8px)', boxShadow: '0 4px 16px rgba(92,74,74,0.06)' },
  chatHeader:      { display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 20px', borderBottom: `1px solid ${C.border}`, background: 'rgba(242,237,228,0.6)' },
  chatAvatar:      { width: '38px', height: '38px', borderRadius: '50%', background: C.mauve, color: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' },
  chatOwnerName:   { fontSize: '14px', fontWeight: '600', color: C.dark, margin: 0 },
  chatRoomName:    { fontSize: '12px', color: C.muted, margin: 0 },
  chatMessages:    { padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '240px', maxHeight: '320px', overflowY: 'auto' },
  msgBubbleWrap:   { display: 'flex' },
  msgBubble:       { maxWidth: '75%', padding: '10px 14px', borderRadius: '14px' },
  msgBubbleOwner:  { background: 'rgba(242,237,228,0.9)', borderTopLeftRadius: '4px' },
  msgBubbleMe:     { background: C.mauve, borderTopRightRadius: '4px' },
  msgText:         { fontSize: '14px', margin: '0 0 4px', color: C.dark },
  msgTime:         { fontSize: '10px', color: C.muted },
  chatInputRow:    { display: 'flex', gap: '10px', padding: '14px 20px', borderTop: `1px solid ${C.border}` },
  chatInput:       { flex: 1, padding: '10px 14px', borderRadius: '10px', border: `1px solid ${C.border}`, fontSize: '13px', background: C.light, color: C.muted, outline: 'none' },
  chatSendBtn:     { padding: '10px 20px', background: C.border, color: C.muted, border: 'none', borderRadius: '10px', fontSize: '13px', cursor: 'not-allowed' },
};