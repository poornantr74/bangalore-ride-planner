import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { routes } from '../data/routeData';

// Parse a duration string from routeData.js into hours (number).
// Formats seen in the data: "30 minutes", "45 minutes", "1 hour",
// "1.5 hours", "2 hours", "2.5 hours", "3 hours", "4 hours", "5 hours",
// and ranges "4-5 hours", "5-6 hours", "6-7 hours", "7-8 hours",
// "8-9 hours", "10-11 hours". For a range we use the UPPER end, so a
// route is only suggested when its full duration fits in the rider's time.
// Returns Infinity when the text cannot be parsed (never happens with the
// current 50 routes — every format above is covered).
function parseDurationHours(text) {
  if (!text) return Infinity;
  const lower = String(text).toLowerCase().trim();
  const minutesMatch = lower.match(/([\d.]+)\s*minutes?/);
  if (minutesMatch) return parseFloat(minutesMatch[1]) / 60;
  const rangeMatch = lower.match(/([\d.]+)\s*-\s*([\d.]+)\s*hours?/);
  if (rangeMatch) return parseFloat(rangeMatch[2]);
  const hoursMatch = lower.match(/([\d.]+)\s*hours?/);
  if (hoursMatch) return parseFloat(hoursMatch[1]);
  return Infinity;
}

const TIME_OPTIONS = [
  { label: '1 hour', value: 1 },
  { label: '2 hours', value: 2 },
  { label: '3 hours', value: 3 },
  { label: '5+ hours', value: null }, // null = no time limit, all routes fit
];

const KIND_OPTIONS = [
  { label: 'Any ride', value: 'Any' },
  { label: '🌄 Sunrise', value: 'Sunrise rides' },
  { label: '🌙 Night', value: 'Night rides' },
  { label: '❤️ Couple', value: 'Couple rides' },
  { label: '🛣️ Long', value: 'Long rides' },
];

const DIFFICULTY_OPTIONS = [
  { label: 'Any level', value: 'Any' },
  { label: 'Easy', value: 'Easy' },
  { label: 'Moderate', value: 'Moderate' },
  { label: 'Hard', value: 'Hard' },
];

function SmartRouteFinder() {
  const navigate = useNavigate();

  // Single live state: results update instantly whenever any filter is
  // tapped — there is no separate staging state and no Find button.
  // Default: 3 hours, Any ride, Any level.
  const [time, setTime] = useState(3);
  const [kind, setKind] = useState('Any');
  const [difficulty, setDifficulty] = useState('Any');

  const results = useMemo(() => {
    const matched = routes.filter((route) => {
      if (time !== null && parseDurationHours(route.duration) > time) {
        return false;
      }
      if (kind !== 'Any' && !(route.category || []).includes(kind)) {
        return false;
      }
      if (difficulty !== 'Any' && route.difficulty !== difficulty) {
        return false;
      }
      return true;
    });
    // Shortest first — most useful when the rider's time is limited.
    matched.sort((a, b) => parseDurationHours(a.duration) - parseDurationHours(b.duration));
    return matched;
  }, [time, kind, difficulty]);

  const visible = results.slice(0, 6);

  const handleReset = () => {
    setTime(null);
    setKind('Any');
    setDifficulty('Any');
  };

  const timeLabel =
    time === null ? '5+ hours' : `${time} hour${time > 1 ? 's' : ''}`;

  return (
    <div className="smart-finder">
      <div className="smart-finder-controls">
        <div className="smart-finder-group">
          <p className="smart-finder-label">⏱️ How much time do you have?</p>
          <div className="smart-finder-buttons">
            {TIME_OPTIONS.map((option) => (
              <button
                key={option.label}
                type="button"
                className={`smart-finder-btn${time === option.value ? ' smart-finder-btn-selected' : ''}`}
                onClick={() => setTime(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="smart-finder-group">
          <p className="smart-finder-label">🏍️ What kind of ride?</p>
          <div className="smart-finder-buttons">
            {KIND_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`smart-finder-btn${kind === option.value ? ' smart-finder-btn-selected' : ''}`}
                onClick={() => setKind(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="smart-finder-group">
          <p className="smart-finder-label">💪 Difficulty</p>
          <div className="smart-finder-buttons">
            {DIFFICULTY_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`smart-finder-btn${difficulty === option.value ? ' smart-finder-btn-selected' : ''}`}
                onClick={() => setDifficulty(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="smart-finder-summary">
        {results.length > 0
          ? `Showing ${visible.length} of ${results.length} route${results.length > 1 ? 's' : ''} that fit ${timeLabel}${kind !== 'Any' ? ` • ${kind}` : ''}${difficulty !== 'Any' ? ` • ${difficulty}` : ''}`
          : `No routes fit ${timeLabel}${kind !== 'Any' ? ` • ${kind}` : ''}${difficulty !== 'Any' ? ` • ${difficulty}` : ''}`}
      </p>

      {results.length === 0 ? (
        <div className="smart-finder-empty">
          <p className="smart-finder-empty-title">😕 No route fits those filters yet</p>
          <p className="smart-finder-empty-text">
            Try more time (5+ hours shows every route), pick “Any ride”, or pick
            “Any level” — results update instantly as you tap.
          </p>
          <button
            type="button"
            className="smart-finder-reset"
            onClick={handleReset}
          >
            Show all routes
          </button>
        </div>
      ) : (
        <div className="smart-finder-grid">
          {visible.map((route) => (
            <div
              key={route.id}
              className="smart-finder-card"
              onClick={() => navigate(`/routes/${route.id}`)}
            >
              <div className="smart-finder-emoji">{route.emoji}</div>
              <h3 className="smart-finder-name">{route.name}</h3>
              <div className="smart-finder-info">
                <span className="smart-finder-distance">📍 {route.distance}</span>
                <span className="smart-finder-duration">⏱️ {route.duration}</span>
              </div>
              <div className="smart-finder-info">
                <span className="smart-finder-best">🌅 Best {' '}{route.bestTime}</span>
              </div>
              <div className="smart-finder-tags">
                <span className="smart-finder-tag">{(route.category || []).join(' • ')}</span>
                <span className={`smart-finder-difficulty smart-finder-difficulty-${(route.difficulty || 'Easy').toLowerCase()}`}>
                  {route.difficulty}
                </span>
              </div>
              <button className="smart-finder-view">View Route →</button>
            </div>
          ))}
        </div>
      )}

      <p className="smart-finder-meta">
        Results update instantly as you tap a filter. Durations are the
        route&apos;s usual time from the route data — check the live weather
        and traffic on the route page before you ride.
      </p>
    </div>
  );
}

export default SmartRouteFinder;
