import React, { useState } from 'react';
import { EntryForm } from './components/EntryForm';
import { Timeline } from './components/Timeline';
import { WeeklyChart } from './components/WeeklyChart';
import { CalendarView } from './components/CalendarView';
import { Settings } from './components/Settings';
import { useLocalStorage } from './hooks/useLocalStorage';
import { formatDateKey } from './utils/helpers';
import { LayoutDashboard, Calendar as CalendarIcon, PieChart } from 'lucide-react';

const App: React.FC = () => {
  const { data, addEntry, deleteEntry } = useLocalStorage();
  const [activeTab, setActiveTab] = useState<'today' | 'calendar'>('today');

  const todayKey = formatDateKey(new Date());
  const todayEntries = data[todayKey]?.entries || [];

  return (
    <div className="min-h-screen bg-cream px-4 py-8 pb-24 md:pb-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-black text-text tracking-tight">Life Tracker</h1>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Column: Input */}
          <section className="md:col-span-5 space-y-8">
            <EntryForm onAddEntry={(entry) => addEntry(todayKey, entry)} />
            <div className="hidden md:block">
              <Settings />
            </div>
          </section>

          {/* Right Column: Visualization */}
          <section className="md:col-span-7 space-y-6">
            {/* Mobile Tabs */}
            <div className="flex md:hidden bg-white p-1 rounded-xl shadow-sm border border-gray-100 mb-4">
              <button 
                onClick={() => setActiveTab('today')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'today' ? 'bg-cream text-text shadow-sm' : 'text-gray-400'}`}
              >
                Today
              </button>
              <button 
                onClick={() => setActiveTab('calendar')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${activeTab === 'calendar' ? 'bg-cream text-text shadow-sm' : 'text-gray-400'}`}
              >
                History
              </button>
            </div>

            <div className={`space-y-6 ${activeTab === 'today' ? 'block' : 'hidden md:block'}`}>
              <Timeline 
                entries={todayEntries} 
                onDeleteEntry={(id) => deleteEntry(todayKey, id)}
              />
              <div className="md:hidden">
                 <Settings />
              </div>
            </div>

            <div className={`space-y-6 ${activeTab === 'calendar' ? 'block' : 'hidden md:block'}`}>
              <WeeklyChart data={data} />
              <CalendarView data={data} />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;