import React, { useEffect, useState } from 'react';

// Current traffic status — Feature 2.
// HONEST LIMIT: true live traffic needs a paid Google Maps API key,
// which Poorna does not have. This widget does NOT invent live numbers.
// It shows:
//  1. The route's usual traffic level, from routeData.js (route.traffic).
//  2. A current estimate from the time of day in Bangalore (IST),
//     clearly labelled as an estimate, not live data.
//  3. A link to Google Maps, where the rider can see real live traffic.
// The estimate refreshes every 15 minutes while the page stays open.

const getNowInIST = () => {
  try {
    const parts = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const hour = parseInt(
      parts.find((p) => p.type === 'hour').value,
      10
    );
    const minute = parts.find((p) => p.type === 'minute').value;
    // Intl can return hour "24" for midnight in some environments.
    return { hour: hour % 24, timeText: `${String(hour % 24).padStart(2, '0')}:${minute}` };
  } catch (e) {
    const d = new Date();
    return { hour: d.getHours(), timeText: '' };
  }
};

// Bangalore city traffic by time of day (IST).
// 8–10 AM and 5–9 PM are the office peaks; 10 PM–5 AM is near-empty.
const statusForHour = (hour) => {
  if (hour >= 22 || hour < 5) {
    return {
      level: 'Very Low',
      emoji: '🌙',
      className: 'traffic-low',
      note: 'Roads are mostly empty at night — a good time for a night ride.',
    };
  }
  if ((hour >= 8 && hour < 10) || (hour >= 17 && hour < 21)) {
    return {
      level: 'Heavy',
      emoji: '🚦',
      className: 'traffic-heavy',
      note: 'Peak hours in Bangalore — expect slow city traffic getting out of town.',
    };
  }
  if (hour >= 5 && hour < 8) {
    return {
      level: 'Low',
      emoji: '🌅',
      className: 'traffic-low',
      note: 'Early morning — light traffic, a good time to start.',
    };
  }
  return {
    level: 'Moderate',
    emoji: '🚗',
    className: 'traffic-moderate',
    note: 'Moderate traffic — city stretches may be slow, highways are usually fine.',
  };
};

const TrafficWidget = ({ routeName, usualTraffic, bestTime, mapLink }) => {
  const [now, setNow] = useState(() => getNowInIST());

  useEffect(() => {
    // Re-estimate every 15 minutes while the page stays open.
    const intervalId = setInterval(() => setNow(getNowInIST()), 15 * 60 * 1000);
    return () => clearInterval(intervalId);
  }, []);

  const status = statusForHour(now.hour);

  return (
    <div className="traffic-widget">
      <div className="traffic-card">
        <div className="traffic-header">
          <span className="traffic-emoji">{status.emoji}</span>
          <div>
            <h3 className="traffic-title">Traffic Guide — {routeName}</h3>
            <p className="traffic-time">
              {now.timeText ? `Bangalore time ${now.timeText} IST` : 'Bangalore time now'}
            </p>
          </div>
          <span className={`traffic-badge ${status.className}`}>
            {status.level}
          </span>
        </div>

        <p className="traffic-note">{status.note}</p>

        <div className="traffic-details">
          <span>
            🛣️ Usual traffic on this route: <strong>{usualTraffic || 'Not listed'}</strong>
          </span>
          {bestTime && (
            <span>
              ⏰ Best time to avoid traffic: <strong>{bestTime}</strong>
            </span>
          )}
        </div>

        {mapLink && (
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="traffic-maps-link"
          >
            🚦 Check live traffic on Google Maps
          </a>
        )}

        <p className="traffic-meta">
          Estimated from time of day — not live traffic data. True live
          traffic needs a Google Maps API key. Tap the link above to see
          live traffic on Google Maps.
        </p>
      </div>
    </div>
  );
};

export default TrafficWidget;
