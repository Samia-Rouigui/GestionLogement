import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getOwnerRequests, updateRequestStatus } from '../services/requestService';
import NotifBell from '../components/NotifBell';
import ChatBox from '../components/ChatBox';
import logoImg from '../assets/m.png';
import {
  BuildingIcon, UserIcon, ClipboardListIcon, MessageSquareIcon, LockIcon,
  KeyRoundIcon, PencilIcon, SaveIcon, LoaderIcon, AlertTriangleIcon,
  RotateCcwIcon, InboxIcon, HomeIcon, CalendarIcon, CheckCircleIcon, XCircleIcon,
  XIcon, AppIcon, IconText,
} from '../icons';

const C = {
  blush:  '#E8C4B8', cream:  '#F2EDE4', mauve:  '#9E7B7B',
  sand:   '#D4C9A8', dark:   '#5C4A4A', light:  '#FAF7F2',
  white:  '#FFFFFF', muted:  '#B0A89A', border: '#EDE8E0',
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
  .op-root { min-height:100vh; background:${C.light}; font-family:'DM Sans',sans-serif; color:${C.dark}; position:relative; overflow-x:hidden; }
  .op-bg-blob1 { position:fixed; top:-120px; right:-120px; width:420px; height:420px; border-radius:50%; background:radial-gradient(circle,rgba(232,196,184,0.35) 0%,transparent 70%); pointer-events:none; z-index:0; }
  .op-bg-blob2 { position:fixed; bottom:-100px; left:-100px; width:360px; height:360px; border-radius:50%; background:radial-gradient(circle,rgba(212,201,168,0.25) 0%,transparent 70%); pointer-events:none; z-index:0; }
  .op-header { background:${C.cream}; border-bottom:0.5px solid ${C.blush}; padding:0.8rem 2rem; display:flex; align-items:center; justify-content:space-between; gap:1.5rem; position:sticky; top:0; z-index:50; }
  .op-header-logo { height:100px; width:auto; object-fit:contain; cursor:pointer; }
  .op-header-actions { display:flex; gap:8px; align-items:center; }
  .op-btn-back { display:inline-flex; align-items:center; gap:8px; background:transparent; color:${C.mauve}; border:0.5px solid ${C.blush}; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; padding:11px 20px; border-radius:10px; cursor:pointer; letter-spacing:.04em; transition:all .18s; }
  .op-btn-back:hover { background:${C.blush}; border-color:${C.mauve}; }
  .op-btn-add { display:inline-flex; align-items:center; gap:8px; background:${C.mauve}; color:#fff; border:none; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; padding:11px 22px; border-radius:10px; cursor:pointer; letter-spacing:.04em; transition:background .18s,transform .12s; white-space:nowrap; }
  .op-btn-add:hover { background:${C.dark}; transform:translateY(-1px); }
  .op-layout { display:grid; grid-template-columns:280px 1fr; gap:2rem; max-width:1050px; margin:2.5rem auto; padding:0 2rem 4rem; position:relative; z-index:1; }
  .op-sidebar { position:sticky; top:130px; display:flex; flex-direction:column; gap:1.25rem; }
  .op-identity-card { background:#fff; border:0.5px solid ${C.blush}; border-radius:20px; padding:2rem 1.5rem; text-align:center; box-shadow:0 4px 24px rgba(92,74,74,0.07); }
  .op-avatar { width:76px; height:76px; border-radius:50%; background:linear-gradient(135deg,${C.blush},${C.mauve}); display:flex; align-items:center; justify-content:center; font-size:30px; font-weight:600; color:#fff; margin:0 auto 1rem; box-shadow:0 6px 20px rgba(158,123,123,0.3); }
  .op-name { font-family:'DM Serif Display',serif; font-size:1.25rem; color:${C.dark}; margin:0 0 4px; }
  .op-email { font-size:12px; color:${C.muted}; margin:0 0 12px; }
  .op-badge { display:inline-block; background:${C.cream}; color:${C.mauve}; font-size:11px; font-weight:500; padding:4px 14px; border-radius:20px; border:0.5px solid ${C.blush}; letter-spacing:.04em; }
  .op-nav-tabs { background:#fff; border:0.5px solid ${C.blush}; border-radius:16px; padding:0.5rem; box-shadow:0 4px 24px rgba(92,74,74,0.06); display:flex; flex-direction:column; gap:4px; }
  .op-nav-tab { display:flex; align-items:center; gap:10px; padding:11px 14px; border-radius:10px; border:none; background:transparent; font-family:'DM Sans',sans-serif; font-size:14px; color:${C.dark}; cursor:pointer; text-align:left; transition:all .2s; }
  .op-nav-tab:hover { background:${C.light}; }
  .op-nav-tab.active { background:${C.cream}; color:${C.mauve}; font-weight:600; box-shadow:0 2px 8px rgba(158,123,123,0.1); }
  .op-nav-tab-icon { display:inline-flex; align-items:center; justify-content:center; width:18px; height:18px; flex-shrink:0; }
  .op-empty-requests-icon { display:flex; justify-content:center; margin-bottom:12px; color:${C.muted}; }
  .op-action-card { background:#fff; border:0.5px solid ${C.blush}; border-radius:16px; padding:1.25rem; box-shadow:0 4px 24px rgba(92,74,74,0.06); display:flex; flex-direction:column; gap:8px; }
  .op-action-label { font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:.07em; color:${C.muted}; margin-bottom:4px; }
  .op-btn-pwd { width:100%; display:flex; align-items:center; gap:8px; justify-content:center; background:${C.cream}; color:${C.dark}; border:0.5px solid ${C.blush}; border-radius:10px; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; padding:11px; cursor:pointer; transition:all .18s; }
  .op-btn-pwd:hover { background:${C.blush}; }
  .op-btn-logout { width:100%; background:transparent; color:#8B3A3A; border:0.5px solid #f0c9c9; border-radius:10px; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; padding:11px; cursor:pointer; transition:all .18s; }
  .op-btn-logout:hover { background:#fdf0f0; }
  .op-main { display:flex; flex-direction:column; gap:1.5rem; }
  .op-page-title { font-family:'DM Serif Display',serif; font-size:2rem; color:${C.dark}; margin:0 0 .2rem; }
  .op-page-sub { font-size:13px; color:${C.muted}; font-weight:300; margin:0; }
  .op-alert { padding:12px 16px; border-radius:10px; font-size:13px; font-weight:500; border:0.5px solid; }
  .op-alert.success { background:#eaf4ee; color:#2A6B3F; border-color:#a5d6a7; }
  .op-alert.error   { background:#f5e0e0; color:#8B3A3A; border-color:#ef9a9a; }
  .op-fields-card { background:#fff; border:0.5px solid ${C.blush}; border-radius:20px; overflow:hidden; box-shadow:0 4px 24px rgba(92,74,74,0.06); animation:opFadeUp .4s ease both; }
  @keyframes opFadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  .op-card-header { padding:.875rem 1.5rem; border-bottom:0.5px solid ${C.blush}; background:${C.cream}; display:flex; align-items:center; gap:10px; }
  .op-card-dot { width:8px; height:8px; border-radius:50%; background:${C.mauve}; }
  .op-card-title { font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:.07em; color:${C.dark}; }
  .op-field-row { display:flex; align-items:center; gap:1rem; padding:1.125rem 1.5rem; border-bottom:0.5px solid ${C.blush}; transition:background .15s; min-height:72px; }
  .op-field-row:last-child { border-bottom:none; }
  .op-field-row:hover { background:${C.light}; }
  .op-field-left { flex:1; min-width:0; }
  .op-field-label { font-size:10px; font-weight:600; text-transform:uppercase; letter-spacing:.08em; color:${C.muted}; margin-bottom:4px; }
  .op-field-value { font-size:14px; color:${C.dark}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .op-field-value.empty { color:${C.muted}; font-style:italic; }
  .op-field-input { flex:1; font-family:'DM Sans',sans-serif; font-size:14px; color:${C.dark}; background:${C.light}; border:0.5px solid ${C.mauve}; border-radius:8px; padding:10px 14px; outline:none; min-width:0; transition:box-shadow .15s; }
  .op-field-input:focus { box-shadow:0 0 0 3px rgba(158,123,123,0.15); }
  .op-field-actions { display:flex; gap:6px; flex-shrink:0; }
  .op-btn-edit { font-family:'DM Sans',sans-serif; font-size:12px; font-weight:500; padding:7px 14px; background:${C.cream}; border:0.5px solid ${C.blush}; border-radius:8px; color:${C.mauve}; cursor:pointer; transition:all .15s; white-space:nowrap; }
  .op-btn-edit:hover { background:${C.blush}; }
  .op-btn-save { font-family:'DM Sans',sans-serif; font-size:12px; font-weight:500; padding:7px 14px; background:${C.mauve}; color:#fff; border:none; border-radius:8px; cursor:pointer; transition:background .15s; white-space:nowrap; }
  .op-btn-save:hover { background:${C.dark}; }
  .op-btn-save:disabled { background:${C.muted}; cursor:not-allowed; }
  .op-btn-cancel-inline { font-family:'DM Sans',sans-serif; font-size:12px; padding:7px 12px; background:transparent; color:${C.muted}; border:0.5px solid ${C.border}; border-radius:8px; cursor:pointer; transition:all .15s; }
  .op-btn-cancel-inline:hover { background:${C.light}; }
  .op-requests-card { background:#fff; border:0.5px solid ${C.blush}; border-radius:20px; overflow:hidden; box-shadow:0 4px 24px rgba(92,74,74,0.06); animation:opFadeUp .4s ease both; }
  .op-request-row { display:flex; align-items:center; gap:1rem; padding:1.25rem 1.5rem; border-bottom:0.5px solid ${C.blush}; transition:background .15s; }
  .op-request-row:last-child { border-bottom:none; }
  .op-request-row:hover { background:${C.light}; }
  .op-request-info { flex:1; min-width:0; }
  .op-request-room { font-size:15px; font-weight:600; color:${C.dark}; margin:0 0 4px; }
  .op-request-student { font-size:13px; color:${C.muted}; margin:0 0 4px; }
  .op-request-date { font-size:11px; color:${C.muted}; font-style:italic; }
  .op-request-status { padding:5px 14px; border-radius:20px; font-size:12px; font-weight:600; letter-spacing:.02em; flex-shrink:0; }
  .op-request-status.PENDING  { background:#FFF8E1; color:#F59E0B; }
  .op-request-status.ACCEPTED { background:#E8F5E9; color:#388E3C; }
  .op-request-status.REJECTED { background:#FEECEC; color:#C62828; }
  .op-request-actions { display:flex; gap:6px; flex-shrink:0; }
  .op-btn-accept { font-family:'DM Sans',sans-serif; font-size:12px; font-weight:500; padding:7px 14px; background:#E8F5E9; border:0.5px solid #A5D6A7; border-radius:8px; color:#388E3C; cursor:pointer; transition:all .15s; }
  .op-btn-accept:hover { background:#C8E6C9; }
  .op-btn-reject { font-family:'DM Sans',sans-serif; font-size:12px; font-weight:500; padding:7px 14px; background:#FEECEC; border:0.5px solid #EF9A9A; border-radius:8px; color:#C62828; cursor:pointer; transition:all .15s; }
  .op-btn-reject:hover { background:#FFCDD2; }
  .op-empty-requests { text-align:center; padding:3rem 2rem; color:${C.muted}; }
  .op-empty-requests-title { font-size:16px; font-weight:600; color:${C.mauve}; margin-bottom:4px; }
  .op-empty-requests-sub { font-size:13px; }
  .op-loading { text-align:center; padding:3rem; color:${C.muted}; font-size:14px; }
  .op-modal-overlay { position:fixed; inset:0; background:rgba(92,74,74,.45); display:flex; align-items:center; justify-content:center; z-index:200; padding:1rem; backdrop-filter:blur(4px); animation:opFadeIn .15s ease; }
  @keyframes opFadeIn { from{opacity:0} to{opacity:1} }
  .op-modal { background:#fff; border-radius:20px; padding:2rem; width:100%; max-width:420px; border:0.5px solid ${C.blush}; box-shadow:0 24px 60px rgba(92,74,74,.18); animation:opSlideUp .25s ease; }
  @keyframes opSlideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
  .op-modal-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem; }
  .op-modal-title { font-family:'DM Serif Display',serif; font-size:1.25rem; color:${C.dark}; }
  .op-modal-close { background:none; border:none; cursor:pointer; font-size:18px; color:${C.muted}; width:32px; height:32px; display:flex; align-items:center; justify-content:center; border-radius:8px; transition:background .15s; }
  .op-modal-close:hover { background:${C.cream}; }
  .op-modal-form { display:flex; flex-direction:column; gap:1rem; }
  .op-modal-field { display:flex; flex-direction:column; gap:6px; }
  .op-modal-label { font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:.07em; color:${C.muted}; }
  .op-modal-input { font-family:'DM Sans',sans-serif; font-size:14px; color:${C.dark}; background:${C.light}; border:0.5px solid ${C.sand}; border-radius:10px; padding:12px 14px; outline:none; transition:border-color .15s,box-shadow .15s; }
  .op-modal-input:focus { border-color:${C.mauve}; box-shadow:0 0 0 3px rgba(158,123,123,0.12); }
  .op-modal-input.error { border-color:#C0503A; background:#fdf0f0; }
  .op-modal-error { font-size:11px; color:#C0503A; }
  .op-strength { margin-top:4px; }
  .op-strength-track { display:flex; gap:3px; margin-bottom:3px; }
  .op-strength-seg { flex:1; height:3px; border-radius:2px; transition:background .3s; }
  .op-strength-label { font-size:10px; font-weight:500; }
  .op-modal-actions { display:flex; gap:8px; justify-content:flex-end; margin-top:.5rem; }
  .op-modal-btn-cancel { font-family:'DM Sans',sans-serif; font-size:13px; padding:10px 20px; border-radius:10px; background:${C.cream}; border:0.5px solid ${C.blush}; cursor:pointer; color:${C.dark}; transition:all .15s; }
  .op-modal-btn-cancel:hover { background:${C.blush}; }
  .op-modal-btn-confirm { font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; padding:10px 20px; border-radius:10px; background:${C.mauve}; color:#fff; border:none; cursor:pointer; transition:background .15s; }
  .op-modal-btn-confirm:hover { background:${C.dark}; }
  .op-modal-btn-confirm:disabled { background:${C.muted}; cursor:not-allowed; }
  .op-success-screen { text-align:center; padding:1rem 0; }
  .op-success-icon { font-size:48px; margin-bottom:12px; }
  .op-success-title { font-family:'DM Serif Display',serif; font-size:1.3rem; color:${C.dark}; margin-bottom:8px; }
  .op-success-sub { font-size:13px; color:${C.muted}; }
  @media(max-width:860px){ .op-layout{grid-template-columns:1fr;padding:0 1rem 3rem;} .op-sidebar{position:static;} .op-header{padding:0.8rem 1rem;} }
`;

const STATUS_LABELS = { PENDING: 'En attente', ACCEPTED: 'Acceptée', REJECTED: 'Refusée' };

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
  const lvl = levels[Math.max(score - 1, 0)];
  return (
    <div className="op-strength">
      <div className="op-strength-track">
        {[1,2,3,4,5].map(i => (
          <div key={i} className="op-strength-seg"
            style={{ background: i <= score ? lvl.color : C.border }} />
        ))}
      </div>
      <span className="op-strength-label" style={{ color: lvl.color }}>{lvl.label}</span>
    </div>
  );
}

/* ── PASSWORD MODAL ── */
function PasswordModal({ onClose }) {
  const { changePassword } = useAuth();
  const [form,    setForm]    = useState({ current: '', next: '', confirm: '' });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [done,    setDone]    = useState(false);

  const validate = () => {
    const e = {};
    if (!form.current)              e.current = 'Requis';
    if (!form.next)                 e.next    = 'Requis';
    else if (form.next.length < 6)  e.next    = 'Minimum 6 caractères';
    if (form.next !== form.confirm) e.confirm = 'Ne correspondent pas';
    if (form.next === form.current && form.current) e.next = 'Doit être différent';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await changePassword({ currentPassword: form.current, newPassword: form.next });
      setDone(true);
      setTimeout(onClose, 2500);
    } catch (err) {
      setErrors({ submit: err.message || 'Mot de passe actuel incorrect ou erreur serveur.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="op-modal-overlay" onClick={onClose}>
      <div className="op-modal" onClick={e => e.stopPropagation()}>
        {done ? (
          <div className="op-success-screen">
            <div className="op-success-icon"><AppIcon icon={CheckCircleIcon} size={48} color="#388E3C" /></div>
            <div className="op-success-title">Mot de passe modifié !</div>
            <div className="op-success-sub">Votre mot de passe a été changé avec succès.</div>
          </div>
        ) : (
          <>
            <div className="op-modal-header">
              <span className="op-modal-title">
                <IconText icon={KeyRoundIcon} size="sm" gap={8}>Changer le mot de passe</IconText>
              </span>
              <button className="op-modal-close" onClick={onClose} aria-label="Fermer">
                <AppIcon icon={XIcon} size="sm" color={C.dark} />
              </button>
            </div>
            {errors.submit && (
              <div className="op-alert error" style={{ marginBottom: '1rem' }}>{errors.submit}</div>
            )}
            <div className="op-modal-form">
              <div className="op-modal-field">
                <label className="op-modal-label">Mot de passe actuel *</label>
                <input type="password" placeholder="••••••••"
                  className={`op-modal-input ${errors.current ? 'error' : ''}`}
                  value={form.current}
                  onChange={e => setForm({ ...form, current: e.target.value })} />
                {errors.current && <span className="op-modal-error">{errors.current}</span>}
              </div>
              <div className="op-modal-field">
                <label className="op-modal-label">Nouveau mot de passe *</label>
                <input type="password" placeholder="Minimum 6 caractères"
                  className={`op-modal-input ${errors.next ? 'error' : ''}`}
                  value={form.next}
                  onChange={e => setForm({ ...form, next: e.target.value })} />
                {errors.next && <span className="op-modal-error">{errors.next}</span>}
                <PasswordStrength password={form.next} />
              </div>
              <div className="op-modal-field">
                <label className="op-modal-label">Confirmer *</label>
                <input type="password" placeholder="••••••••"
                  className={`op-modal-input ${errors.confirm ? 'error' : ''}`}
                  value={form.confirm}
                  onChange={e => setForm({ ...form, confirm: e.target.value })} />
                {errors.confirm && <span className="op-modal-error">{errors.confirm}</span>}
              </div>
              <div className="op-modal-actions">
                <button className="op-modal-btn-cancel" onClick={onClose} disabled={loading}>Annuler</button>
                <button className="op-modal-btn-confirm" onClick={handleSubmit} disabled={loading}>
                  {loading ? 'Vérification…' : 'Confirmer'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
/* ── OWNER MESSAGING ── */
function OwnerMessaging({ requests, ownerId }) {
  const [selectedRequest, setSelectedRequest] = useState(null);

  return (
    <div style={{ padding: '1rem' }}>
      {!selectedRequest ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p style={{ fontSize: '13px', color: '#B0A89A', marginBottom: '8px' }}>
            Sélectionnez une conversation :
          </p>
          {requests.map(req => (
            <div
              key={req.id}
              onClick={() => setSelectedRequest(req)}
              style={{
                background: '#FAF7F2',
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
                  <IconText icon={UserIcon} size={12} color="#B0A89A" gap={6}>{req.studentName} — cliquez pour ouvrir</IconText>
                </p>
              </div>
              <span style={{
                background: '#E8F5E9', color: '#388E3C',
                padding: '4px 12px', borderRadius: '20px',
                fontSize: '12px', fontWeight: '600'
              }}>
                Acceptée ✓
              </span>
            </div>
          ))}
        </div>
      ) : (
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
              <strong>{selectedRequest.roomTitle}</strong>
            </IconText>
            {' — '}
            <IconText icon={UserIcon} size={12} color="#B0A89A" gap={6}>
              <strong>{selectedRequest.studentName}</strong>
            </IconText>
          </p>
          <ChatBox
            rentalRequestId={selectedRequest.id}
            currentUserId={ownerId}
            otherUserId={selectedRequest.studentId}
          />
        </div>
      )}
    </div>
  );
}

/* ── OWNER PROFILE ── */
export default function OwnerProfile() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const [activeTab,    setActiveTab]    = useState('profil');
  const [profileData,  setProfileData]  = useState({
    fullName: user?.fullName || '',
    email:    user?.email    || '',
    phone:    user?.phone    || '',
    city:     user?.city     || '',
  });
  const [requests,     setRequests]     = useState([]);
  const [loadingReqs,  setLoadingReqs]  = useState(true);
  const [reqError,     setReqError]     = useState('');
  const [editingField, setEditingField] = useState(null);
  const [tempValue,    setTempValue]    = useState('');
  const [saving,       setSaving]       = useState(false);
  const [alert,        setAlert]        = useState({ text: '', type: '' });
  const [showPwdModal, setShowPwdModal] = useState(false);

  useEffect(() => {
    loadRequests();
    const interval = setInterval(loadRequests, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const loadRequests = () => {
    setLoadingReqs(true);
    setReqError('');
    getOwnerRequests()
      .then(res => {
        console.log('==> Demandes owner reçues:', res.data);
        setRequests(res.data);
      })
      .catch(err => {
        console.error('==> Erreur chargement demandes:', err.response?.status, err.response?.data);
        setReqError(`Erreur ${err.response?.status || ''}: ${err.response?.data?.message || err.message}`);
        setRequests([]);
      })
      .finally(() => setLoadingReqs(false));
  };

  if (!user) { navigate('/login'); return null; }

  const startEdit  = (field) => { setEditingField(field); setTempValue(profileData[field]); setAlert({ text: '', type: '' }); };
  const cancelEdit = ()      => { setEditingField(null);  setTempValue(''); };

  const saveField = async (field) => {
    if (!tempValue.trim()) { setAlert({ text: 'Ce champ ne peut pas être vide.', type: 'error' }); return; }
    setSaving(true);
    try {
      await new Promise(r => setTimeout(r, 600));
      setProfileData(prev => ({ ...prev, [field]: tempValue }));
      setAlert({ text: '✅ Modification enregistrée avec succès !', type: 'success' });
      setEditingField(null);
      setTimeout(() => setAlert({ text: '', type: '' }), 3000);
    } catch {
      setAlert({ text: 'Erreur lors de la sauvegarde.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleAccept = async (id) => {
    try {
      await updateRequestStatus(id, 'ACCEPTED');
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'ACCEPTED' } : r));
      setAlert({ text: '✅ Demande acceptée !', type: 'success' });
    } catch {
      setAlert({ text: '❌ Erreur lors de la mise à jour.', type: 'error' });
    }
    setTimeout(() => setAlert({ text: '', type: '' }), 3000);
  };

  const handleReject = async (id) => {
    try {
      await updateRequestStatus(id, 'REJECTED');
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'REJECTED' } : r));
      setAlert({ text: 'Demande refusée.', type: 'error' });
    } catch {
      setAlert({ text: '❌ Erreur lors de la mise à jour.', type: 'error' });
    }
    setTimeout(() => setAlert({ text: '', type: '' }), 3000);
  };

  const fields = [
    { key: 'fullName', label: 'Nom complet',    type: 'text',  placeholder: 'Votre nom complet'  },
    { key: 'email',    label: 'Adresse e-mail', type: 'email', placeholder: 'email@exemple.com'  },
    { key: 'phone',    label: 'Téléphone',      type: 'tel',   placeholder: '+212 6XX XXX XXX'   },
    { key: 'city',     label: 'Ville',          type: 'text',  placeholder: 'Ex : Marrakech'     },
  ];

  const initial      = (user.fullName || user.email || 'O')[0].toUpperCase();
  const pendingCount = requests.filter(r => r.status === 'PENDING').length;

  return (
    <>
      <style>{css}</style>
      <div className="op-root">
        <div className="op-bg-blob1" />
        <div className="op-bg-blob2" />

        <header className="op-header">
          <img src={logoImg} alt="GlamRoom" className="op-header-logo" onClick={() => navigate('/rooms')} />
          <div className="op-header-actions">
            <NotifBell userId={user?.id} />
            <button className="op-btn-back" onClick={() => navigate('/rooms')}>← Mes chambres</button>
            <button className="op-btn-add" onClick={() => navigate('/add-room')}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Ajouter une chambre
            </button>
          </div>
        </header>

        <div className="op-layout">
          <aside className="op-sidebar">
            <div className="op-identity-card">
              <div className="op-avatar">{initial}</div>
              <div className="op-name">{profileData.fullName || 'Propriétaire'}</div>
              <div className="op-email">{profileData.email}</div>
              <span className="op-badge">
                <IconText icon={BuildingIcon} size={11} color={C.mauve} gap={5}>Propriétaire</IconText>
              </span>
            </div>

            <div className="op-nav-tabs">
              <button className={`op-nav-tab ${activeTab === 'profil' ? 'active' : ''}`} onClick={() => setActiveTab('profil')}>
                <span className="op-nav-tab-icon">
                  <AppIcon icon={UserIcon} size={16} color={activeTab === 'profil' ? C.mauve : C.muted} />
                </span>
                Mon profil
              </button>
              <button className={`op-nav-tab ${activeTab === 'demandes' ? 'active' : ''}`} onClick={() => setActiveTab('demandes')}>
                <span className="op-nav-tab-icon">
                  <AppIcon icon={ClipboardListIcon} size={16} color={activeTab === 'demandes' ? C.mauve : C.muted} />
                </span>
                Demandes
                {pendingCount > 0 && (
                  <span style={{ marginLeft: 'auto', background: C.mauve, color: '#fff', fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '10px' }}>
                    {pendingCount}
                  </span>
                )}
              </button>
              <button className={`op-nav-tab ${activeTab === 'messagerie' ? 'active' : ''}`} onClick={() => setActiveTab('messagerie')}>
                <span className="op-nav-tab-icon">
                  <AppIcon icon={MessageSquareIcon} size={16} color={activeTab === 'messagerie' ? C.mauve : C.muted} />
                </span>
                Messagerie
              </button>
            </div>

            <div className="op-action-card">
              <div className="op-action-label">Sécurité</div>
              <button className="op-btn-pwd" onClick={() => setShowPwdModal(true)}>
                <IconText icon={LockIcon} size={13} gap={6}>Changer le mot de passe</IconText>
              </button>
              <button className="op-btn-logout" onClick={() => { logoutUser(); navigate('/'); }}>Déconnexion</button>
            </div>
          </aside>

          <main className="op-main">

            {/* ── PROFIL ── */}
            {activeTab === 'profil' && (
              <>
                <div>
                  <h1 className="op-page-title">Mon profil</h1>
                  <p className="op-page-sub">Modifiez vos informations personnelles champ par champ.</p>
                </div>

                {alert.text && <div className={`op-alert ${alert.type}`}>{alert.text}</div>}

                <div className="op-fields-card">
                  <div className="op-card-header">
                    <div className="op-card-dot" />
                    <span className="op-card-title">Informations personnelles</span>
                  </div>

                  {fields.map(f => (
                    <div className="op-field-row" key={f.key}>
                      {editingField === f.key ? (
                        <>
                          <input autoFocus type={f.type} placeholder={f.placeholder}
                            className="op-field-input"
                            value={tempValue}
                            onChange={e => setTempValue(e.target.value)}
                            onKeyDown={e => { if (e.key === 'Enter') saveField(f.key); if (e.key === 'Escape') cancelEdit(); }}
                            disabled={saving}
                          />
                          <div className="op-field-actions">
                            <button className="op-btn-save" onClick={() => saveField(f.key)} disabled={saving}>
                              {saving ? '…' : <IconText icon={SaveIcon} size={12} gap={4}>Enregistrer</IconText>}
                            </button>
                            <button className="op-btn-cancel-inline" onClick={cancelEdit} disabled={saving}>Annuler</button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="op-field-left">
                            <div className="op-field-label">{f.label}</div>
                            <div className={`op-field-value ${!profileData[f.key] ? 'empty' : ''}`}>
                              {profileData[f.key] || `— ${f.placeholder}`}
                            </div>
                          </div>
                          <div className="op-field-actions">
                            <button className="op-btn-edit" onClick={() => startEdit(f.key)}>
                              <IconText icon={PencilIcon} size={12} gap={4}>Modifier</IconText>
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* ── DEMANDES ── */}
            {activeTab === 'demandes' && (
              <>
                <div>
                  <h1 className="op-page-title">Demandes reçues</h1>
                  <p className="op-page-sub">Gérez les demandes de location pour vos chambres.</p>
                </div>

                {alert.text && <div className={`op-alert ${alert.type}`}>{alert.text}</div>}

                <div className="op-requests-card">
                  <div className="op-card-header">
                    <div className="op-card-dot" />
                    <span className="op-card-title">
                      {requests.length} demande{requests.length !== 1 ? 's' : ''} au total
                      {pendingCount > 0 && ` · ${pendingCount} en attente`}
                    </span>
                  </div>

                  {loadingReqs ? (
                    <div className="op-loading" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      <AppIcon icon={LoaderIcon} size={16} color={C.muted} />
                      Chargement des demandes…
                    </div>
                  ) : reqError ? (
                    <div className="op-empty-requests">
                      <div className="op-empty-requests-icon"><AppIcon icon={AlertTriangleIcon} size={40} color="#C62828" /></div>
                      <div className="op-empty-requests-title" style={{color:'#C62828'}}>Erreur de chargement</div>
                      <div className="op-empty-requests-sub" style={{color:'#C62828', marginBottom:'12px'}}>{reqError}</div>
                      <button className="op-btn-edit" onClick={loadRequests}>
                        <IconText icon={RotateCcwIcon} size={12} gap={4}>Réessayer</IconText>
                      </button>
                    </div>
                  ) : requests.length === 0 ? (
                    <div className="op-empty-requests">
                      <div className="op-empty-requests-icon"><AppIcon icon={InboxIcon} size={40} color={C.muted} /></div>
                      <div className="op-empty-requests-title">Aucune demande</div>
                      <div className="op-empty-requests-sub">Les demandes apparaîtront ici.</div>
                    </div>
                  ) : (
                    requests.map(req => (
                      <div className="op-request-row" key={req.id}>
                        <div className="op-request-info">
                          <div className="op-request-room">
                            <IconText icon={HomeIcon} size={14} color={C.dark} gap={6}>{req.roomTitle}</IconText>
                          </div>
                          <div className="op-request-student">
                            <IconText icon={UserIcon} size={12} color={C.muted} gap={6}>{req.studentName} · {req.studentEmail}</IconText>
                          </div>
                          <div className="op-request-date">
                            <IconText icon={CalendarIcon} size={11} color={C.muted} gap={5}>Demande du {req.createdAt?.split('T')[0]}</IconText>
                          </div>
                        </div>
                        <span className={`op-request-status ${req.status}`}>
                          {STATUS_LABELS[req.status] || req.status}
                        </span>
                        {req.status === 'PENDING' && (
                          <div className="op-request-actions">
                            <button className="op-btn-accept" onClick={() => handleAccept(req.id)}>
                              <IconText icon={CheckCircleIcon} size={12} color="#388E3C" gap={4}>Accepter</IconText>
                            </button>
                            <button className="op-btn-reject" onClick={() => handleReject(req.id)}>
                              <IconText icon={XCircleIcon} size={12} color="#C62828" gap={4}>Refuser</IconText>
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
        {/* ── MESSAGERIE ── */}
                    {activeTab === 'messagerie' && (
                      <>
                        <div>
                          <h1 className="op-page-title">Messagerie</h1>
                          <p className="op-page-sub">Répondez aux messages de vos étudiants.</p>
                        </div>

                        {alert.text && <div className={`op-alert ${alert.type}`}>{alert.text}</div>}

                        <div className="op-requests-card">
                          <div className="op-card-header">
                            <div className="op-card-dot" />
                            <span className="op-card-title">
                              Conversations — demandes acceptées
                            </span>
                          </div>

                          {requests.filter(r => r.status === 'ACCEPTED').length === 0 ? (
                            <div className="op-empty-requests">
                              <div className="op-empty-requests-icon"><AppIcon icon={MessageSquareIcon} size={40} color={C.muted} /></div>
                              <div className="op-empty-requests-title">Aucune conversation</div>
                              <div className="op-empty-requests-sub">
                                Les conversations apparaîtront ici après acceptation d'une demande.
                              </div>
                            </div>
                          ) : (
                            <OwnerMessaging
                              requests={requests.filter(r => r.status === 'ACCEPTED')}
                              ownerId={user?.id}
                            />
                          )}
                        </div>
                      </>
                    )}
          </main>
        </div>

        {showPwdModal && <PasswordModal onClose={() => setShowPwdModal(false)} />}
      </div>
    </>
  );
}