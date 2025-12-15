import React from 'react';
import { LogEntry } from '../types';
import { getThemeColors } from '../utils/helpers';
import { Trash2 } from 'lucide-react';

interface TimelineProps {
  entries: LogEntry[];
  onDeleteEntry: (id: string) => void;
}

export const Timeline: React.FC<TimelineProps> = ({ entries, onDeleteEntry }) => {
  if (entries.length === 0) {
    return (
      <div className="text-center py-10 bg-white rounded-[2rem] shadow-sm border border-gray-100">
        <p className="text-gray-400 font-bold">No entries yet today.</p>
        <p className="text-gray-300 text-sm mt-1">Move the slider to start tracking!</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
      <h3 className="text-xl font-extrabold text-gray-700 mb-4">Today's Timeline</h3>
      <div className="space-y-4">
        {entries.slice().reverse().map((entry) => {
          const colors = getThemeColors(entry.score);
          return (
            <div key={entry.id} className="group flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <div 
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold shadow-sm shrink-0"
                style={{ backgroundColor: colors.bg }}
              >
                {entry.score}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <span className="font-bold text-gray-700">{entry.time}</span>
                </div>
                {entry.note && (
                  <p className="text-gray-500 text-sm truncate">{entry.note}</p>
                )}
              </div>
              <button 
                onClick={() => onDeleteEntry(entry.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-dread transition-all p-2"
                title="Delete entry"
              >
                <Trash2 size={18} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};