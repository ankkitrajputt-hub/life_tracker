export interface LogEntry {
  id: string;
  time: string;
  score: number;
  note: string;
}

export interface DayData {
  date: string;
  entries: LogEntry[];
  average: number;
}

export type AppData = Record<string, DayData>;

export interface ThemeColors {
  bg: string;
  bgDark: string;
  text: string;
}

export enum ScoreCategory {
  LOW = 'LOW',
  MID = 'MID',
  HIGH = 'HIGH',
}