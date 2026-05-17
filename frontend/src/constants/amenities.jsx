import {
  WifiIcon,
  SnowflakeIcon,
  TvIcon,
  CarIcon,
  CoffeeIcon,
  WavesIcon,
  DumbbellIcon,
  SparklesIcon,
  CheckIcon,
  AppIcon,
} from '../icons';

export const AMENITIES = [
  { key: 'wifi',      label: 'Wi-Fi',          Icon: WifiIcon },
  { key: 'clim',      label: 'Climatisation',  Icon: SnowflakeIcon },
  { key: 'tv',        label: 'Télévision',     Icon: TvIcon },
  { key: 'parking',   label: 'Parking',        Icon: CarIcon },
  { key: 'breakfast', label: 'Petit-déjeuner', Icon: CoffeeIcon },
  { key: 'pool',      label: 'Piscine',        Icon: WavesIcon },
  { key: 'gym',       label: 'Salle de sport', Icon: DumbbellIcon },
  { key: 'spa',       label: 'Spa',            Icon: SparklesIcon },
];

export const AMENITY_MAP = Object.fromEntries(AMENITIES.map((a) => [a.key, a]));

export function getAmenity(key) {
  return AMENITY_MAP[key] || { label: key, Icon: CheckIcon };
}

export function AmenityIcon({ amenityKey, size = 'md', color }) {
  const { Icon } = getAmenity(amenityKey);
  return <AppIcon icon={Icon} size={size} color={color} />;
}
