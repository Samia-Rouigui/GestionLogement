import { COLORS } from '../theme';
import {
  Search,
  MapPin,
  Banknote,
  X,
  Home,
  User,
  Ruler,
  Tag,
  Lock,
  Star,
  Sparkles,
  GraduationCap,
  ClipboardList,
  Calendar,
  MessageSquare,
  Pencil,
  Save,
  Loader2,
  KeyRound,
  Shield,
  Inbox,
  AlertTriangle,
  RotateCcw,
  Bell,
  Check,
  CheckCircle,
  XCircle,
  Users,
  Building2,
  Wifi,
  Snowflake,
  Tv,
  Car,
  Coffee,
  Waves,
  Dumbbell,
} from 'lucide-react';

export const ICON_SIZES = { xs: 14, sm: 16, md: 18, lg: 24, xl: 48 };

export const ICON_COLOR = COLORS.mauve;
export const ICON_COLOR_MUTED = COLORS.taupe;

const DEFAULT_STROKE = 1.75;

/* Re-exports (noms compatibles avec le reste du projet) */
export const SearchIcon = Search;
export const MapPinIcon = MapPin;
export const BanknoteIcon = Banknote;
export const XIcon = X;
export const HomeIcon = Home;
export const UserIcon = User;
export const RulerIcon = Ruler;
export const TagIcon = Tag;
export const LockIcon = Lock;
export const StarIcon = Star;
export const SparklesIcon = Sparkles;
export const GraduationCapIcon = GraduationCap;
export const ClipboardListIcon = ClipboardList;
export const CalendarIcon = Calendar;
export const MessageSquareIcon = MessageSquare;
export const PencilIcon = Pencil;
export const SaveIcon = Save;
export const LoaderIcon = Loader2;
export const KeyRoundIcon = KeyRound;
export const ShieldIcon = Shield;
export const InboxIcon = Inbox;
export const AlertTriangleIcon = AlertTriangle;
export const RotateCcwIcon = RotateCcw;
export const BellIcon = Bell;
export const CheckIcon = Check;
export const CheckCircleIcon = CheckCircle;
export const XCircleIcon = XCircle;
export const UsersIcon = Users;
export const BuildingIcon = Building2;
export const WifiIcon = Wifi;
export const SnowflakeIcon = Snowflake;
export const TvIcon = Tv;
export const CarIcon = Car;
export const CoffeeIcon = Coffee;
export const WavesIcon = Waves;
export const DumbbellIcon = Dumbbell;

export function AppIcon({
  icon: Icon,
  size = 'sm',
  color,
  strokeWidth = DEFAULT_STROKE,
  style,
  className,
  'aria-label': ariaLabel,
  ...props
}) {
  const px = typeof size === 'number' ? size : ICON_SIZES[size] ?? ICON_SIZES.sm;
  return (
    <Icon
      size={px}
      color={color ?? ICON_COLOR}
      strokeWidth={strokeWidth}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      className={className}
      style={{ flexShrink: 0, display: 'block', ...style }}
      {...props}
    />
  );
}

export function IconText({
  icon: Icon,
  children,
  size = 'sm',
  color,
  gap = 6,
  style,
  iconStyle,
  strokeWidth,
}) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap, ...style }}>
      <AppIcon
        icon={Icon}
        size={size}
        color={color}
        strokeWidth={strokeWidth}
        style={iconStyle}
      />
      {children}
    </span>
  );
}

export const TAB_ICONS = {
  Profil: UserIcon,
  'Mes demandes': ClipboardListIcon,
  Historique: CalendarIcon,
  Messagerie: MessageSquareIcon,
};

export function StatusAccepted({ size = 'xs' }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      Acceptée
      <AppIcon icon={CheckIcon} size={size} color="#388E3C" />
    </span>
  );
}

export function AlertBanner({ type, children, style }) {
  const isSuccess = type === 'success';
  const Icon = isSuccess ? CheckCircleIcon : XCircleIcon;
  const color = isSuccess ? '#388E3C' : '#C62828';
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, ...style }}>
      <AppIcon icon={Icon} size="sm" color={color} style={{ marginTop: 1 }} />
      <span style={{ flex: 1 }}>{children}</span>
    </div>
  );
}
