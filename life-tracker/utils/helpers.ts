import { ThemeColors, ScoreCategory } from '../types';

export const getCategory = (score: number): ScoreCategory => {
  if (score <= 30) return ScoreCategory.LOW;
  if (score <= 70) return ScoreCategory.MID;
  return ScoreCategory.HIGH;
};

export const getThemeColors = (score: number): ThemeColors => {
  const category = getCategory(score);
  switch (category) {
    case ScoreCategory.LOW:
      return { bg: '#FF6B6B', bgDark: '#E05555', text: '#FFFFFF' };
    case ScoreCategory.MID:
      return { bg: '#4ECDC4', bgDark: '#3DBBB3', text: '#FFFFFF' };
    case ScoreCategory.HIGH:
      return { bg: '#FFE66D', bgDark: '#E6CF50', text: '#2D3436' };
    default:
      return { bg: '#CBD5E0', bgDark: '#A0AEC0', text: '#2D3436' };
  }
};

export const formatDateKey = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const calculateAverage = (entries: { score: number }[]): number => {
  if (entries.length === 0) return 0;
  const sum = entries.reduce((acc, curr) => acc + curr.score, 0);
  return Math.round(sum / entries.length);
};

export const generateUUID = (): string => {
  return Math.random().toString(36).substring(2, 15);
};
