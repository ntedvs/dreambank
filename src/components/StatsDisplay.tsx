import { Stats } from '../types';
import './StatsDisplay.css';

interface StatsDisplayProps {
  stats: Stats;
}

function StatsDisplay({ stats }: StatsDisplayProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="stats-container">
      <div className="stat-box">
        <div className="stat-label">Average</div>
        <div className="stat-value">
          {stats.average !== null ? `${stats.average.toFixed(1)} hrs` : 'No data'}
        </div>
      </div>

      <div className="stat-box">
        <div className="stat-label">Best Night</div>
        <div className="stat-value">
          {stats.best ? (
            <>
              {stats.best.hours} hrs
              <span className="stat-date">({formatDate(stats.best.date)})</span>
            </>
          ) : (
            'No data'
          )}
        </div>
      </div>

      <div className="stat-box">
        <div className="stat-label">Worst Night</div>
        <div className="stat-value">
          {stats.worst ? (
            <>
              {stats.worst.hours} hrs
              <span className="stat-date">({formatDate(stats.worst.date)})</span>
            </>
          ) : (
            'No data'
          )}
        </div>
      </div>
    </div>
  );
}

export default StatsDisplay;
