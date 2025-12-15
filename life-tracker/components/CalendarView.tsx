import React, { useState } from 'react';
import { AppData } from '../types';
import { getThemeColors, formatDateKey } from '../utils/helpers';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarViewProps {
  data: AppData;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ data }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const renderDays = () => {
    const days = [];
    
    // Empty cells for offset
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="aspect-square"></div>);
    }

    // Days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      const key = formatDateKey(date);
      const dayData = data[key];
      const hasData = dayData && dayData.entries.length > 0;
      
      const colors = hasData ? getThemeColors(dayData.average) : null;
      
      days.push(
        <div key={key} className="aspect-square flex flex-col items-center justify-center p-1 relative group">
          <div 
            className="w-full h-full rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm"
            style={{ 
              backgroundColor: hasData ? colors?.bg : '#F7FAFC',
              color: hasData ? colors?.text : '#CBD5E0',
              border: hasData ? 'none' : '1px solid #EDF2F7'
            }}
          >
            <span className="font-extrabold text-sm">{i}</span>
            {hasData && (
              <span className="absolute -bottom-6 bg-text text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 font-bold whitespace-nowrap pointer-events-none">
                Score: {dayData.average}%
              </span>
            )}
          </div>
        </div>
      );
    }
    return days;
  };

  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-extrabold text-gray-700">
          {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h3>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-2 mb-2 text-center">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <div key={i} className="text-xs font-bold text-gray-400">{d}</div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-2">
        {renderDays()}
      </div>
    </div>
  );
};