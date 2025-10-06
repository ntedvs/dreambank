import { useState } from 'react';
import './SleepInput.css';

interface SleepInputProps {
  onSubmit: (hours: number) => void;
}

function SleepInput({ onSubmit }: SleepInputProps) {
  const [hours, setHours] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hoursNum = parseFloat(hours);

    if (isNaN(hoursNum) || hoursNum < 0 || hoursNum > 24) {
      alert('Please enter a valid number of hours (0-24)');
      return;
    }

    onSubmit(hoursNum);
    setHours('');
  };

  return (
    <form className="sleep-input-form" onSubmit={handleSubmit}>
      <label htmlFor="hours-input" className="input-label">
        How many hours did you sleep last night?
      </label>
      <div className="input-group">
        <input
          id="hours-input"
          type="number"
          step="0.5"
          min="0"
          max="24"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          placeholder="8.0"
          className="hours-input"
          required
        />
        <button type="submit" className="submit-button">
          Log Sleep
        </button>
      </div>
    </form>
  );
}

export default SleepInput;
