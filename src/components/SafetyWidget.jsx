import React, { useEffect, useState } from 'react';

// Is it safe at this time? — Feature 3, plus a Climate & Eco section.
// HONEST LIMIT: there is no live crime / accident / police data feed.
// This widget does NOT invent safety statistics or claim live crime data.
// The verdict is a guide only, from transparent rules:
//   current hour (IST) + route category + difficulty.
// Rain/fog make any ride riskier — the live weather widget above is
// the place to check that. The climate section is general Bangalore
// seasonal information by month, not live climate data.

// Live current conditions use the same free Open-Meteo APIs as the
// weather widget — no key needed. If either API is down, the widget
// shows a fallback message instead of fake numbers.
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=77.5877' +
  '&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m' +
  '&timezone=Asia%2FKolkata';
const AIR_QUALITY_URL =
  'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=13.0827&longitude=77.5877' +
  '&current=pm2_5,pm10,us_aqi';

const conditionForCode = (code) => {
  if (code === 0) return { emoji: '☀️', label: 'Clear sky' };
  if (code === 1) return { emoji: '🌤️', label: 'Mostly clear' };
  if (code === 2) return { emoji: '⛅', label: 'Partly cloudy' };
  if (code === 3) return { emoji: '☁️', label: 'Overcast' };
  if (code === 45 || code === 48) return { emoji: '🌫️', label: 'Fog' };
  if (code >= 51 && code <= 57) return { emoji: '🌧️', label: 'Drizzle' };
  if (code >= 61 && code <= 67) return { emoji: '🌧️', label: 'Rain' };
  if (code >= 71 && code <= 77) return { emoji: '🌨️', label: 'Snow' };
  if (code >= 80 && code <= 82) return { emoji: '🌧️', label: 'Rain showers' };
  if (code >= 85 && code <= 86) return { emoji: '🌨️', label: 'Snow showers' };
  if (code >= 95 && code <= 99) return { emoji: '⛈️', label: 'Thunderstorm' };
  return { emoji: '🌤️', label: 'Weather' };
};

const aqiLabelFor = (aqi) => {
  if (aqi == null) return null;
  if (aqi <= 50) return { label: 'Good', className: 'safety-aqi-good' };
  if (aqi <= 100) return { label: 'Moderate', className: 'safety-aqi-moderate' };
  if (aqi <= 150) return { label: 'Unhealthy for sensitive groups', className: 'safety-aqi-unhealthy' };
  if (aqi <= 200) return { label: 'Unhealthy', className: 'safety-aqi-unhealthy' };
  return { label: 'Very unhealthy', className: 'safety-aqi-unhealthy' };
};

const formatUpdatedTime = (isoTime) => {
  if (!isoTime) return '';
  try {
    return new Date(isoTime).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    });
  } catch (e) {
    return '';
  }
};

const getNowInIST = () => {
  try {
    const parts = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      month: 'long',
      hour12: false,
    }).formatToParts(new Date());
    const get = (type) => {
      const p = parts.find((x) => x.type === type);
      return p ? p.value : '';
    };
    const hour = parseInt(get('hour'), 10) % 24;
    const minute = get('minute');
    const monthName = get('month');
    const monthIndex = new Date(
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date())
    ).getMonth();
    return {
      hour,
      monthIndex,
      monthName,
      timeText: `${String(hour).padStart(2, '0')}:${minute}`,
    };
  } catch (e) {
    const d = new Date();
    return { hour: d.getHours(), monthIndex: d.getMonth(), monthName: '', timeText: '' };
  }
};

// Season for Bangalore, by month (0 = January).
const seasonForMonth = (monthIndex) => {
  if (monthIndex === 11 || monthIndex === 0 || monthIndex === 1) {
    return {
      season: 'Winter',
      emoji: '❄️',
      note: 'Cool and pleasant. Mornings can be foggy — visibility is low on hills until the sun comes up.',
    };
  }
  if (monthIndex >= 2 && monthIndex <= 4) {
    return {
      season: 'Summer',
      emoji: '☀️',
      note: 'Hot and dry. Carry water, wear light gear, and avoid the midday heat — early morning is best.',
    };
  }
  if (monthIndex >= 5 && monthIndex <= 8) {
    return {
      season: 'Monsoon',
      emoji: '🌧️',
      note: 'Rain and slippery roads. Hill climbs are risky in heavy rain — wait for a dry window.',
    };
  }
  return {
    season: 'Pleasant season',
    emoji: '🍃',
    note: 'Pleasant and green after the rains. One of the best times of the year to ride.',
  };
};

const verdictFor = (hour, categories, difficulty) => {
  const isNight = categories.includes('Night rides');
  const isSunrise = categories.includes('Sunrise rides');
  const isLong = categories.includes('Long rides');
  const hard = difficulty === 'Hard';

  // Deep night, 2–4 AM: low visibility and fatigue for everyone.
  if (hour >= 2 && hour < 4) {
    return {
      level: 'Caution',
      emoji: '🌙',
      label: 'Caution',
      reason:
        'It is 2–4 AM — deep night, very low visibility and fatigue. Only ride if you must, and ride in a group.',
    };
  }

  if (isNight) {
    if (hour >= 22 || hour < 2) {
      return hard
        ? {
            level: 'Caution',
            emoji: '⚠️',
            label: 'Caution',
            reason:
              'This is a night ride route, and the time is right — but it is a Hard route, so go slow and ride in a group.',
          }
        : {
            level: 'Safe',
            emoji: '✅',
            label: 'Safe',
            reason:
              'This is a night ride route and it is night time — its best time. Well-lit roads, low traffic.',
          };
    }
    return {
      level: 'Caution',
      emoji: '⚠️',
      label: 'Caution',
      reason:
        'This route is made for the night. In the daytime it is not dangerous, just not its best time — expect traffic.',
    };
  }

  if (isSunrise) {
    if (hour >= 3 && hour < 7) {
      return hard
        ? {
            level: 'Caution',
            emoji: '⚠️',
            label: 'Caution',
            reason:
              'Sunrise time — the right time for this route — but it is a Hard climb in the dark, so go slow.',
          }
        : {
            level: 'Safe',
            emoji: '✅',
            label: 'Safe',
            reason:
              'Sunrise time — the right time for this route. Start now and you will reach before sunrise.',
          };
    }
    if (hour >= 22 || hour < 3) {
      return {
        level: 'Avoid',
        emoji: '⛔',
        label: 'Avoid now',
        reason:
          'A sunrise route at midnight is the wrong time — dark hills, low visibility. Wait for the early morning.',
      };
    }
    return {
      level: 'Caution',
      emoji: '⚠️',
      label: 'Caution',
      reason:
        'You have missed the sunrise window for this route. It is rideable, but start early next time.',
    };
  }

  if (isLong) {
    if (hour >= 5 && hour < 10) {
      return hard
        ? {
            level: 'Caution',
            emoji: '⚠️',
            label: 'Caution',
            reason:
              'Good time to start a long ride — but this is a Hard route, so check fuel, brakes and tyres first.',
          }
        : {
            level: 'Safe',
            emoji: '✅',
            label: 'Safe',
            reason:
              'Good time to start a long ride — early morning, light traffic, and the whole day ahead.',
          };
    }
    if (hour >= 22 || hour < 5) {
      return {
        level: 'Avoid',
        emoji: '⛔',
        label: 'Avoid now',
        reason:
          'Do not start a long ride at night — you would be riding for hours in the dark. Start early morning instead.',
      };
    }
    return {
      level: 'Caution',
      emoji: '⚠️',
      label: 'Caution',
      reason:
        'A long ride started now means riding through heat and traffic. Start early morning next time.',
    };
  }

  // Couple rides and everything else.
  if (hour >= 6 && hour < 19) {
    return hard
      ? {
          level: 'Caution',
          emoji: '⚠️',
          label: 'Caution',
          reason:
            'Daytime is fine for this route — but it is a Hard route, so take it slow, especially on hills.',
        }
      : {
          level: 'Safe',
          emoji: '✅',
          label: 'Safe',
          reason: 'Daytime — a good time for this route. Light is good and roads are busy enough to be safe.',
        };
  }
  if (hour >= 19 && hour < 22) {
    return {
      level: 'Caution',
      emoji: '⚠️',
      label: 'Caution',
      reason:
        'Evening — rideable, but light is fading. Keep headlights on and stick to well-lit roads.',
    };
  }
  return {
    level: 'Caution',
    emoji: '⚠️',
    label: 'Caution',
    reason:
      'It is night time and this is not a night route. Ride only if you must, in a group, on lit roads.',
  };
};

const tipsFor = (verdict, categories, difficulty, bestTime) => {
  const tips = ['🪖 Wear a helmet — always, even for a short ride.'];
  if (categories.includes('Night rides') || verdict.level !== 'Safe') {
    tips.push('👥 Ride in a group at night — never alone on lonely stretches.');
  }
  tips.push('💡 Keep headlights on at night and in fog.');
  tips.push('📍 Share your live location with family before you start.');
  if (difficulty === 'Hard') {
    tips.push('🐢 Go slow on hills and hairpin bends — no speeding.');
  }
  if (categories.includes('Sunrise rides')) {
    tips.push('🌅 Start early so you reach before sunrise, not after dark on the way back.');
  }
  if (categories.includes('Long rides')) {
    tips.push('⛽ Check fuel, brakes and tyres before a long ride.');
  }
  if (verdict.level === 'Avoid' && bestTime) {
    tips.push(`⏰ Wait for the right time — this route is best at ${bestTime}.`);
  }
  // Deduplicate and keep it short.
  return [...new Set(tips)].slice(0, 4);
};

const climateMeaningForRoute = (season, categories, difficulty) => {
  const lines = [];
  if (season.season === 'Monsoon') {
    lines.push(
      difficulty === 'Hard'
        ? 'For this Hard route, monsoon is the riskiest season — slippery climbs, so ride only in a dry window.'
        : 'For this route, monsoon means wet roads — slow down and avoid heavy rain.'
    );
  } else if (season.season === 'Winter') {
    lines.push(
      categories.includes('Sunrise rides')
        ? 'For a sunrise route, winter fog can hide the sunrise — leave early and expect low visibility at the start.'
        : 'For this route, winter is a good season — cool air, but watch for fog in the early morning.'
    );
  } else if (season.season === 'Summer') {
    lines.push(
      categories.includes('Long rides')
        ? 'For a long ride, summer heat is tiring — start at dawn, carry water, and rest in the shade.'
        : 'For this route, summer means heat — ride early morning or evening, not midday.'
    );
  } else {
    lines.push('For this route, this is one of the best seasons — pleasant weather and green views.');
  }
  lines.push('Best season overall for Bangalore rides: October to February.');
  return lines;
};

const SafetyWidget = ({ routeName, category, difficulty, bestTime }) => {
  const categories = Array.isArray(category) ? category : [];
  const [now, setNow] = useState(() => getNowInIST());
  const [live, setLive] = useState(null);
  const [liveLoading, setLiveLoading] = useState(true);
  const [liveError, setLiveError] = useState(false);

  useEffect(() => {
    // Re-check every 15 minutes while the page stays open.
    const intervalId = setInterval(() => setNow(getNowInIST()), 15 * 60 * 1000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    const loadLive = () => {
      Promise.all([
        fetch(WEATHER_URL, { signal: controller.signal }).then((res) => {
          if (!res.ok) throw new Error('Weather request failed');
          return res.json();
        }),
        fetch(AIR_QUALITY_URL, { signal: controller.signal })
          .then((res) => {
            if (!res.ok) throw new Error('Air quality request failed');
            return res.json();
          })
          .catch(() => null), // Air quality is a bonus — weather still shows without it.
      ])
        .then(([weatherData, aqData]) => {
          if (cancelled) return;
          if (!weatherData || !weatherData.current) throw new Error('No weather data');
          setLive({
            weather: weatherData.current,
            airQuality: aqData && aqData.current ? aqData.current : null,
          });
          setLiveError(false);
          setLiveLoading(false);
        })
        .catch((err) => {
          if (cancelled || err.name === 'AbortError') return;
          setLiveError(true);
          setLiveLoading(false);
        });
    };

    loadLive();
    const liveIntervalId = setInterval(loadLive, 15 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(liveIntervalId);
      controller.abort();
    };
  }, []);

  const verdict = verdictFor(now.hour, categories, difficulty);
  const tips = tipsFor(verdict, categories, difficulty, bestTime);
  const season = seasonForMonth(now.monthIndex);
  const climateLines = climateMeaningForRoute(season, categories, difficulty);

  const badgeClass =
    verdict.level === 'Safe'
      ? 'safety-safe'
      : verdict.level === 'Caution'
        ? 'safety-caution'
        : 'safety-avoid';

  return (
    <div className="safety-widget">
      <div className="safety-card">
        <div className="safety-header">
          <span className="safety-emoji">{verdict.emoji}</span>
          <div>
            <h3 className="safety-title">Safe to ride now? — {routeName}</h3>
            <p className="safety-time">
              {now.timeText ? `Bangalore time ${now.timeText} IST` : 'Bangalore time now'}
              {` • ${difficulty || 'Easy'} route`}
            </p>
          </div>
          <span className={`safety-badge ${badgeClass}`}>{verdict.label}</span>
        </div>

        <p className="safety-note">{verdict.reason}</p>
        <p className="safety-weather-note">
          Rain or fog makes any ride riskier — check the live weather widget above before you go.
        </p>

        <div className="safety-tips">
          <h4 className="safety-tips-title">Stay safe on this ride</h4>
          <ul className="safety-tips-list">
            {tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="safety-climate">
          <h4 className="safety-climate-title">
            {season.emoji} Climate &amp; Season — Bangalore
            {now.monthName ? ` (${now.monthName})` : ''}
          </h4>

          {liveLoading ? (
            <p className="safety-climate-line">🌤️ Checking live conditions…</p>
          ) : liveError || !live ? (
            <p className="safety-climate-line">
              🌤️ Live conditions are not available right now — check the
              weather widget above before you ride.
            </p>
          ) : (
            <>
              <p className="safety-climate-live">
                {conditionForCode(live.weather.weather_code).emoji}{' '}
                {conditionForCode(live.weather.weather_code).label} •{' '}
                {Math.round(live.weather.temperature_2m)}°C • Humidity{' '}
                {live.weather.relative_humidity_2m}% • Wind{' '}
                {Math.round(live.weather.wind_speed_10m)} km/h • Rain{' '}
                {live.weather.precipitation} mm
              </p>
              {live.airQuality ? (
                <p className="safety-climate-live">
                  🌬️ Air quality: US AQI{' '}
                  {live.airQuality.us_aqi != null
                    ? Math.round(live.airQuality.us_aqi)
                    : '—'}{' '}
                  <span
                    className={`safety-aqi-badge ${
                      (aqiLabelFor(live.airQuality.us_aqi) || {}).className || ''
                    }`}
                  >
                    {(aqiLabelFor(live.airQuality.us_aqi) || {}).label || 'Unknown'}
                  </span>{' '}
                  • PM2.5 {live.airQuality.pm2_5} µg/m³ • PM10{' '}
                  {live.airQuality.pm10} µg/m³
                </p>
              ) : (
                <p className="safety-climate-line">
                  🌬️ Air quality is not available right now.
                </p>
              )}
              <p className="safety-climate-meta">
                Live from Open-Meteo
                {formatUpdatedTime(live.weather.time)
                  ? ` • Updated ${formatUpdatedTime(live.weather.time)} IST`
                  : ''}
              </p>
            </>
          )}

          <p className="safety-climate-season">
            <strong>{season.season}:</strong> {season.note}
          </p>
          {climateLines.map((line, idx) => (
            <p key={idx} className="safety-climate-line">
              {line}
            </p>
          ))}
          <p className="safety-eco">
            🌱 Eco tip: ride smooth, avoid idling, carry your waste back, and
            respect forest and wildlife areas — leave only tyre tracks.
          </p>
        </div>

        <p className="safety-meta">
          Guide only, based on time of day and route type — not live crime
          or accident data. Always check weather above and ride carefully.
        </p>
      </div>
    </div>
  );
};

export default SafetyWidget;
