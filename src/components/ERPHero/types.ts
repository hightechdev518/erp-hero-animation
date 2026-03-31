export interface LayerConfig {
  id: string;
  zOffset: number;
  color: string;
  accentColor: string;
  badge: string;
  title: string;
}

export interface KPIChip {
  label: string;
  value: string;
}

export interface DocRow {
  status: 'green' | 'amber' | 'blue';
  label: string;
  amount: string;
  tag: string;
}

export interface Employee {
  initials: string;
  score: string;
  color: string;
}

export interface ScrollAnimationResult {
  isExploded: boolean;
  showConnectors: boolean;
}
