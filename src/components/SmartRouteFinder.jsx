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

  // Draft filters (what the rider is picking) vs applied filters (what the
  // results below are showing). Default applied: 3 hours, Any, Any.
  const [draftTime, setDraftTime] = useState(3);
  const [draftKind, setDraftKind] = useState('Any');
  const [draftDifficulty, setDraftDifficulty] = useState('Any');
  const [applied, setApplied] = useState({ time: 3, kind: 'Any', difficulty: 'Any' });
  const [hasSearched, setHasSearched] = useState(false);

  const results = useMemo(() => {
    const matched = routes.filter((route) => {
      if (applied.time !== null && parseDurationHours(route.duration) > applied.time) {
        return false;
      }
      if (applied.kind !== 'Any' && !(route.category || []).includes(applied.kind)) {
        return false;
      }
      if (applied.difficulty !== 'Any' && route.difficulty !== applied.difficulty) {
        return false;
      }
      return true;
    });
    // Shortest first — most useful when the rider's time is limited.
    matched.sort((a, b) => parseDurationHours(a.duration) - parseDurationHours(b.duration));
    return matched;
  }, [applied]);

  const visible = results.slice(0, 6);

  const handleFind = () => {
    setApplied({ time: draftTime, kind: draftKind, difficulty: draftDifficulty });
    setHasSearched(true);
  };

  const appliedTimeLabel =
    applied.time === null ? '5+ hours' : `${applied.time} hour${applied.time > 1 ? 's' : ''}`;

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
                className={`smart-finder-btn${draftTime === option.value ? ' smart-finder-btn-selected' : ''}`}
                onClick={() => setDraftTime(option.value)}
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
                className={`smart-finder-btn${draftKind === option.value ? ' smart-finder-btn-selected' : ''}`}
                onClick={() => setDraftKind(option.value)}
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
                className={`smart-finder-btn${draftDifficulty === option.value ? ' smart-finder-btn-selected' : ''}`}
                onClick={() => setDraftDifficulty(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="smart-finder-find" onClick={handleFind}>
          🔍 Find routes
        </button>
      </div>

      <p className="smart-finder-summary">
        {results.length > 0
          ? `Showing ${visible.length} of ${results.length} route${results.length > 1 ? 's' : ''} that fit ${appliedTimeLabel}${applied.kind !== 'Any' ? ` • ${applied.kind}` : ''}${applied.difficulty !== 'Any' ? ` • ${applied.difficulty}` : ''}`
          : `No routes fit ${appliedTimeLabel}${applied.kind !== 'Any' ? ` • ${applied.kind}` : ''}${applied.difficulty !== 'Any' ? ` • ${applied.difficulty}` : ''}`}
      </p>

      {results.length === 0 ? (
        <div className="smart-finder-empty">
          <p className="smart-finder-empty-title">😕 No route fits those filters yet</p>
          <p className="smart-finder-empty-text">
            Try more time (5+ hours shows every route), pick “Any ride”, or pick
            “Any level” — then tap Find routes again.
          </p>
          <button
            type="button"
            className="smart-finder-reset"
            onClick={() => {
              setDraftTime(null);
              setDraftKind('Any');
              setDraftDifficulty('Any');
              setApplied({ time: null, kind: 'Any', difficulty: 'Any' });
              setHasSearched(true);
            }}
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
                <span className="smart-finder-best">🌅 Best {route.bestTime}</span>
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
        {hasSearched ? 'Results updated for your filters. ' : ''}
        Durations are the route&apos;s usual time from the route data — check the
        live weather and traffic on the route page before you ride.
      </p>
    </div>
  );
}

export default SmartRouteFinder;
