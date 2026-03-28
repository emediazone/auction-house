export type RiskLevel = 'Manageable' | 'Concerning' | 'Apocalyptic';
export type StorageDifficulty = 'Modest' | 'Specialist' | 'Ecclesiastical';
export type ImageOrientation = 'portrait' | 'landscape';
export type LotStatus =
  | 'Open for Inquiry'
  | 'Quietly Contested'
  | 'Pending Ecclesiastical Review'
  | 'Highly Advised Against';
export type SortOption = 'lotNumber' | 'estimate' | 'scandal';

export interface Lot {
  id: string;
  slug: string;
  lotNumber: number;
  title: string;
  subtitle: string;
  collectionLine: string;
  image: string;
  imageAlt: string;
  teaser: string;
  estimate: string;
  era: string;
  category: string;
  riskLevel: RiskLevel;
  condition: string[];
  provenance: string[];
  features: string[];
  notes: string[];
  storage: string[];
  shipping: string[];
  idealFor: string[];
  ctaLabel: string;
  status: LotStatus;
  storageDifficulty: StorageDifficulty;
  orientation: ImageOrientation;
  estimateValue: number;
  scandal: number;
  featured: boolean;
}

export interface LotFilterState {
  category: string;
  era: string;
  riskLevel: string;
  storageDifficulty: string;
  sortBy: SortOption;
}

export type InquiryAction = 'condition-report' | 'register-interest';

export interface SiteSection {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
}
