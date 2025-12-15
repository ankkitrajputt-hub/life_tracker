import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { AppData } from '../types';
import { getThemeColors, formatDateKey } from '../utils/helpers';

interface WeeklyChartProps {
  data: AppData;
}

export const WeeklyChart: React.FC<WeeklyChartProps> = ({ data }) => {
  const chartData = React.useMemo(() => {
    const today = new Date();
    const last7Days = [];
    
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = formatDateKey(d);
      const dayData = data[key];
      
      last7Days.push({
        date: d.toLocaleDateString('en-US', { weekday: 'short' }),
        average: dayData ? dayData.average : 0,
        fullDate: key
      });
    }
    return last7Days;
  }, [data]);

  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 h-[300px] flex flex-col">
      <h3 className="text-xl font-extrabold text-gray-700 mb-4">Weekly Average</h3>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#A0AEC0', fontSize: 12, fontWeight: 700 }}
              dy={10}
            />
            <YAxis 
              hide={false} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#A0AEC0', fontSize: 12 }} 
              domain={[0, 100]}
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-text text-white text-xs font-bold py-1 px-2 rounded-lg shadow-xl">
                      {payload[0].value}%
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="average" radius={[6, 6, 6, 6]} barSize={24}>
              {chartData.map((entry, index) => {
                const colors = getThemeColors(entry.average);
                return (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.average > 0 ? colors.bg : '#F0F4F8'} 
                    style={{ transition: 'all 0.3s ease' }}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};