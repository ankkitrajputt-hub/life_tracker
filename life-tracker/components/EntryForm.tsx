import React, { useState } from 'react';
import { Blob } from './Blob';
import { Button } from './Button';
import { getThemeColors, generateUUID, formatTime } from '../utils/helpers';
import { LogEntry } from '../types';

interface EntryFormProps {
  onAddEntry: (entry: LogEntry) => void;
}

export const EntryForm: React.FC<EntryFormProps> = ({ onAddEntry }) => {
  const [score, setScore] = useState(50);
  const [note, setNote] = useState('');
  
  const colors = getThemeColors(score);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: LogEntry = {
      id: generateUUID(),
      time: formatTime(new Date()),
      score: score,
      note: note
    };
    onAddEntry(newEntry);
    setNote('');
    setScore(50);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <div className="mb-8 transform transition-transform duration-300 hover:scale-105">
        <Blob score={score} />
      </div>

      <form onSubmit={handleSubmit} className="w-full bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between items-end mb-2">
            <label className="text-xl font-extrabold text-gray-700">How are you?</label>
            <span className="text-2xl font-black" style={{ color: colors.bg }}>{score}%</span>
          </div>
          
          <input
            type="range"
            min="0"
            max="100"
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
            className="w-full h-4 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral"
            style={{
              background: `linear-gradient(to right, ${colors.bg} 0%, ${colors.bg} ${score}%, #E2E8F0 ${score}%, #E2E8F0 100%)`
            }}
          />
          <div className="flex justify-between text-xs font-bold text-gray-400 mt-1 uppercase tracking-wider">
            <span>Meh</span>
            <span>Okay</span>
            <span>Great</span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">Add a Note (Optional)</label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What happened?"
            className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-neutral focus:outline-none transition-colors font-semibold text-gray-700 placeholder-gray-400"
          />
        </div>

        <Button type="submit" fullWidth>
          Log Entry
        </Button>
      </form>
    </div>
  );
};