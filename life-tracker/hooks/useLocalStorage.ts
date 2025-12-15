import { useState, useEffect } from 'react';
import { AppData, LogEntry } from '../types';
import { calculateAverage, formatDateKey } from '../utils/helpers';

const STORAGE_KEY = 'life-tracker-data';

export const useLocalStorage = () => {
  const [data, setData] = useState<AppData>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : {};
    } catch (error) {
      console.error(error);
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save to local storage', error);
    }
  }, [data]);

  const addEntry = (dateKey: string, entry: LogEntry) => {
    setData((prev) => {
      const currentDay = prev[dateKey] || { date: dateKey, entries: [], average: 0 };
      const newEntries = [...currentDay.entries, entry];
      const newAverage = calculateAverage(newEntries);

      return {
        ...prev,
        [dateKey]: {
          ...currentDay,
          entries: newEntries,
          average: newAverage,
        },
      };
    });
  };

  const deleteEntry = (dateKey: string, entryId: string) => {
    setData((prev) => {
      const currentDay = prev[dateKey];
      if (!currentDay) return prev;

      const newEntries = currentDay.entries.filter((e) => e.id !== entryId);
      const newAverage = calculateAverage(newEntries);

      return {
        ...prev,
        [dateKey]: {
          ...currentDay,
          entries: newEntries,
          average: newAverage,
        },
      };
    });
  };

  return { data, addEntry, deleteEntry };
};