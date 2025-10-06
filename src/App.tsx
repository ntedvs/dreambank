import { useState, useEffect } from 'react';
import { DreamBankData, SleepEntry, Stats, EyeState } from './types';
import Eyes from './components/Eyes';
import SleepInput from './components/SleepInput';
import StatsDisplay from './components/StatsDisplay';
import './App.css';

const STORAGE_KEY = 'dreambank-data';
const TARGET_SLEEP = 8;

function App() {
  const [data, setData] = useState<DreamBankData>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    return { entries: [], balance: 0 };
  });

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const addSleepEntry = (hours: number) => {
    const today = new Date().toISOString().split('T')[0];
    const difference = hours - TARGET_SLEEP;

    // Check if entry already exists for today
    const existingIndex = data.entries.findIndex(entry => entry.date === today);

    let newEntries: SleepEntry[];
    if (existingIndex >= 0) {
      // Replace existing entry
      const oldDifference = data.entries[existingIndex].hours - TARGET_SLEEP;
      newEntries = [...data.entries];
      newEntries[existingIndex] = { date: today, hours };

      // Adjust balance by removing old difference and adding new
      const newBalance = data.balance - oldDifference + difference;
      setData({ entries: newEntries, balance: newBalance });
    } else {
      // Add new entry
      newEntries = [...data.entries, { date: today, hours }];
      setData({
        entries: newEntries,
        balance: data.balance + difference
      });
    }
  };

  const calculateStats = (): Stats => {
    if (data.entries.length === 0) {
      return { average: null, best: null, worst: null };
    }

    const totalHours = data.entries.reduce((sum, entry) => sum + entry.hours, 0);
    const average = totalHours / data.entries.length;

    const sortedByHours = [...data.entries].sort((a, b) => b.hours - a.hours);
    const best = sortedByHours[0];
    const worst = sortedByHours[sortedByHours.length - 1];

    return {
      average,
      best: { hours: best.hours, date: best.date },
      worst: { hours: worst.hours, date: worst.date }
    };
  };

  const getEyeState = (): EyeState => {
    if (data.balance >= 10) return 'well-rested';
    if (data.balance >= 0) return 'rested';
    if (data.balance >= -15) return 'tired';
    return 'exhausted';
  };

  const stats = calculateStats();
  const eyeState = getEyeState();

  const getBackgroundClass = () => {
    if (eyeState === 'well-rested') return 'bg-well-rested';
    if (eyeState === 'rested') return 'bg-rested';
    if (eyeState === 'tired') return 'bg-tired';
    return 'bg-exhausted';
  };

  return (
    <div className={`app-container ${getBackgroundClass()} ${eyeState === 'exhausted' ? 'blur-screen' : ''}`}>
      <Eyes state={eyeState} />

      <div className="balance-section">
        <div className="balance-number">{data.balance > 0 ? '+' : ''}{data.balance}</div>
        <div className="balance-label">Sleep Balance</div>
      </div>

      <SleepInput onSubmit={addSleepEntry} />

      <StatsDisplay stats={stats} />
    </div>
  );
}

export default App;
