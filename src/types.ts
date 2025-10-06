export interface SleepEntry {
  date: string; // YYYY-MM-DD format
  hours: number;
}

export interface DreamBankData {
  entries: SleepEntry[];
  balance: number;
}

export interface Stats {
  average: number | null;
  best: { hours: number; date: string } | null;
  worst: { hours: number; date: string } | null;
}

export type EyeState = 'well-rested' | 'rested' | 'tired' | 'exhausted';
