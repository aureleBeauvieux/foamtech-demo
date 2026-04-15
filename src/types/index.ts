export type ProspectStatus = 'new' | 'validated' | 'rejected';

export type Sector =
  | 'Hotellerie'
  | 'Ameublement'
  | 'Automobile'
  | 'Medical'
  | 'Emballage'
  | 'Nautique'
  | 'Restauration'
  | 'BTP/Isolation';

export const SECTORS: Sector[] = [
  'Hotellerie',
  'Ameublement',
  'Automobile',
  'Medical',
  'Emballage',
  'Nautique',
  'Restauration',
  'BTP/Isolation',
];

export const SECTOR_LABELS: Record<Sector, string> = {
  Hotellerie: 'Hotellerie',
  Ameublement: 'Ameublement / Tapissier',
  Automobile: 'Automobile',
  Medical: 'Medical',
  Emballage: 'Packaging / Emballage',
  Nautique: 'Nautique',
  Restauration: 'Restauration',
  'BTP/Isolation': 'BTP / Isolation',
};

export const SECTOR_ICONS: Record<Sector, string> = {
  Hotellerie: '\u{1F3E8}',
  Ameublement: '\u{1FA91}',
  Automobile: '\u{1F697}',
  Medical: '\u{1FA7A}',
  Emballage: '\u{1F4E6}',
  Nautique: '\u26F5',
  Restauration: '\u{1F37D}\uFE0F',
  'BTP/Isolation': '\u{1F3D7}\uFE0F',
};

export interface Prospect {
  id: number;
  name: string;
  sector: Sector;
  city: string;
  contactName: string;
  email: string;
  phone: string;
  website: string;
  status: ProspectStatus;
  estimatedNeed: number;
  notes: string;
}

export interface Campaign {
  id: number;
  name: string;
  date: string;
  recipientCount: number;
  openRate: number;
  responseRate: number;
  status: 'sent' | 'draft';
}

export interface ActivityEntry {
  id: number;
  date: string;
  description: string;
  type: 'prospect' | 'campaign' | 'validation' | 'info';
}

export type Page = 'dashboard' | 'prospects' | 'campaigns' | 'profile';
