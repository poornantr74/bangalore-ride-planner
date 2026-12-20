import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { routes } from '../data/routeData';

// Best Ride Right Now — Feature 4.
// Picks the best 3 routes for RIGHT NOW (IST) from transparent rules only:
//   current hour (IST) + live weather from Open-Meteo (Bangalore).
// HONEST LIMITS — this component does NOT show fake live data:
//   * No live traffic, no live crowd / road-condition feed. Picks are
//     based on time of day and the live weather above, nothing else.
//   * Weather is for Bangalore (13.0827, 77.5877) — routeData.js has no
//     coordinates per route, so every route uses Bangalore-area weather,
//     exactly like the WeatherWidget. That is stated on the section.
//   * If the weather API fails, picks fall back to time only and the
//     section says so instead of inventing a weather reason.
const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=77.5877' +
  '&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m' +
  '&timezone=Asia%2FKolkata';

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

// "Rain" / "fog" / "thunderstorm" / "clear" / "cloudy" / "unknown".
const weatherKindFor = (weather) => {
  if (!weather) return 'unknown';
  const code = weather.weather_code;
  if (code >= 95 && code <= 99) return 'thunderstorm';
  if (code === 45 || code === 48) return 'fog';
  if (
    (code >= 51 && code <= 67) ||
    (code >= 80 && code <= 82) ||
    weather.precipitation > 0
  ) {
    return 'rain';
  }
  if (code === 0 || code === 1) return 'clear';
  return 'cloudy';
};

const getNowInIST = () => {
  try {
    const parts = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const get = (type) => {
      const p = parts.find((x) => x.type === type);
      return p ? p.value : '';
    };
    const hour = parseInt(get('hour'), 10) % 24;
    return {
      hour,
      timeText: `${String(hour).padStart(2, '0')}:${get('minute')}`,
    };
  } catch (e) {
    const d = new Date();
    return { hour: d.getHours(), timeText: '' };
  }
};

const distanceKm = (route) => {
  const n = parseInt(String(route.distance || ''), 10);
  return Number.isNaN(n) ? 999 : n;
};

const isHillRoute = (route) => {
  const terrain = String(route.terrain || '').toLowerCase();
  return (
    terrain.includes('hill') ||
    terrain.includes('ghat') ||
    terrain.includes('hairpin') ||
    terrain.includes('climb')
  );
};

const hasCategory = (route, name) =>
  Array.isArray(route.category) && route.category.includes(name);

// Plain-words time window for the current hour.
const timeWindowFor = (hour) => {
  if (hour >= 3 && hour < 7)
    return { key: 'sunrise', label: 'Sunrise time — 3 to 7 AM' };
  if (hour >= 7 && hour < 11)
    return { key: 'morning', label: 'Morning — 7 to 11 AM' };
  if (hour >= 11 && hour < 16)
    return { key: 'midday', label: 'Midday — 11 AM to 4 PM' };
  if (hour >= 16 && hour < 19)
    return { key: 'evening', label: 'Evening — 4 to 7 PM' };
  if (hour >= 19 && hour < 22)
    return { key: 'night-start', label: 'Night — 7 to 10 PM' };
  if (hour >= 22 || hour < 2)
    return { key: 'night', label: 'Late night — 10 PM to 2 AM' };
  return { key: 'deep-night', label: 'Deep night — 2 to 4 AM' };
};

// Score one route for right now. Transparent, deterministic:
// higher score wins; ties break to the shorter ride, then lower id.
const scoreRoute = (route, hour, windowKey, weatherKind, weather) => {
  let score = 0;
  const reasons = [];
  const sunrise = hasCategory(route, 'Sunrise rides');
  const night = hasCategory(route, 'Night rides');
  const couple = hasCategory(route, 'Couple rides');
  const long = hasCategory(route, 'Long rides');
  const km = distanceKm(route);
  const hill = isHillRoute(route);
  const hard = route.difficulty === 'Hard';

  // --- Time of day ---
  if (windowKey === 'sunrise') {
    if (sunrise) {
      score += 3;
      reasons.push('sunrise time');
    }
    if (long) {
      score += 1;
      reasons.push('good time to start early');
    }
    if (couple && km <= 40) {
      score += 1;
      reasons.push('short morning ride');
    }
    if (night) score -= 3;
  } else if (windowKey === 'morning') {
    if (long) {
      score += 3;
      reasons.push('morning is the best time to start a long ride');
    }
    if (couple) {
      score += 2;
      reasons.push('good morning ride');
    }
    if (sunrise) {
      score += 1;
      reasons.push('still morning');
    }
    if (night) score -= 3;
  } else if (windowKey === 'midday') {
    if (couple) {
      score += 2;
      reasons.push('good for a daytime ride');
    }
    if (long && km <= 200) {
      score += 1;
      reasons.push('daytime highway ride');
    }
    if (sunrise) score -= 2;
    if (night) score -= 3;
  } else if (windowKey === 'evening') {
    if (couple) {
      score += 3;
      reasons.push('evening is perfect for this ride');
    }
    if (long && km <= 100) {
      score += 1;
      reasons.push('short evening ride');
    }
    if (sunrise) score -= 1;
    if (night) score += 0;
  } else if (windowKey === 'night-start') {
    if (night) {
      score += 2;
      reasons.push('night ride time');
    }
    if (couple) {
      score += 2;
      reasons.push('good evening ride');
    }
    if (long) score -= 2;
    if (sunrise) score -= 3;
  } else if (windowKey === 'night') {
    if (night) {
      score += 3;
      reasons.push('late night — its best time, roads empty');
    }
    if (couple || sunrise || long) score -= 3;
  } else {
    // deep-night: nothing is favoured (handled by the caller).
    score -= 3;
  }

  // --- Weather ---
  if (weatherKind === 'thunderstorm') {
    if (hill || hard) score -= 2;
    if (long) score -= 2;
    if (km <= 25) {
      score += 2;
      reasons.push('thunderstorm — only a very short city ride, if you must go');
    } else {
      reasons.push('thunderstorm — better to wait');
    }
  } else if (weatherKind === 'rain') {
    if (hill || hard) {
      score -= 2;
      reasons.push('rain — slippery on hills');
    }
    if (long && km > 150) score -= 2;
    if (km <= 50) {
      score += 2;
      reasons.push('rain — short city ride is best');
    }
    if (night) score -= 1;
  } else if (weatherKind === 'fog') {
    if (sunrise && hill) {
      score -= 2;
      reasons.push('fog — low visibility on hills');
    }
    if (night) score -= 1;
    if (km <= 40) {
      score += 1;
      reasons.push('fog — stick to short, well-lit roads');
    }
  } else if (weatherKind === 'clear') {
    if (sunrise && windowKey === 'sunrise') {
      score += 1;
      reasons.push('clear sky for sunrise');
    }
    if (night && (windowKey === 'night' || windowKey === 'night-start')) {
      score += 1;
      reasons.push('clear night');
    }
  }
  if (weather && weather.wind_speed_10m >= 40 && (hill || hard)) {
    score -= 1;
    reasons.push('strong wind — careful on hills');
  }

  // --- Easy / traffic tie-breakers ---
  if (route.difficulty === 'Easy') score += 1;
  if (route.difficulty === 'Hard') score -= 1;
  if (String(route.traffic || '').includes('Very Low')) score += 1;

  return { score, reasons, km };
};

const whyFor = (pick, weatherKind, conditionLabel) => {
  const bits = [];
  if (pick.reasons.length > 0) {
    // Keep the WHY line to one short sentence: first reason + weather.
    bits.push(pick.reasons[0]);
  }
  if (weatherKind === 'rain') bits.push('raining now');
  else if (weatherKind === 'thunderstorm') bits.push('thunderstorm now');
  else if (weatherKind === 'fog') bits.push('foggy now');
  else if (weatherKind === 'clear') bits.push(conditionLabel.toLowerCase());
  else if (weatherKind === 'cloudy') bits.push(conditionLabel.toLowerCase());
  const text = bits.join(', ');
  return text
    ? `Good now: ${text.charAt(0).toUpperCase()}${text.slice(1)}.`
    : 'Good now for this time of day.';
};

const BestRideNow = () => {
  const navigate = useNavigate();
  const [now, setNow] = useState(() => getNowInIST());
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [weatherError, setWeatherError] = useState(false);

  useEffect(() => {
    // Re-check the time every 15 minutes while the page stays open.
    const intervalId = setInterval(() => setNow(getNowInIST()), 15 * 60 * 1000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    let cancelled = false;
    let controller = new AbortController();

    const loadWeather = () => {
      controller = new AbortController();
      fetch(WEATHER_URL, { signal: controller.signal })
        .then((res) => {
          if (!res.ok) throw new Error('Weather request failed');
          return res.json();
        })
        .then((data) => {
          if (cancelled) return;
          if (!data || !data.current) throw new Error('No weather data');
          setWeather(data.current);
          setWeatherError(false);
          setLoading(false);
        })
        .catch((err) => {
          if (cancelled || err.name === 'AbortError') return;
          setWeatherError(true);
          setLoading(false);
        });
    };

    loadWeather();
    const intervalId = setInterval(loadWeather, 15 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(intervalId);
      controller.abort();
    };
  }, []);

  const window = timeWindowFor(now.hour);
  const weatherKind = weatherKindFor(weather);
  const condition = weather ? conditionForCode(weather.weather_code) : null;

  // 2–4 AM: favour nothing — best to wait for the sunrise window.
  const isDeepNight = window.key === 'deep-night';

  const picks = isDeepNight
    ? []
    : routes
        .map((route) => {
          const scored = scoreRoute(route, now.hour, window.key, weatherKind, weather);
          return { ...route, ...scored };
        })
        .sort((a, b) => {
          if (b.score !== a.score) return b.score - a.score;
          if (a.km !== b.km) return a.km - b.km;
          return a.id - b.id;
        })
        .slice(0, 3);

  if (loading) {
    return (
      <div className="best-ride-now">
        <p className="best-ride-now-loading">🏍️ Finding the best ride for right now…</p>
      </div>
    );
  }

  return (
    <div className="best-ride-now">
      <p className="best-ride-now-context">
        {now.timeText ? `Bangalore time ${now.timeText} IST • ` : ''}
        {window.label}
        {condition
          ? ` • ${condition.emoji} ${condition.label}, ${Math.round(weather.temperature_2m)}°C`
          : ''}
      </p>

      {weatherError && (
        <p className="best-ride-now-context">
          ⚠️ Live weather is not available right now — picks below are based
          on time of day only.
        </p>
      )}

      {isDeepNight ? (
        <div className="best-ride-now-wait">
          <span className="best-ride-now-wait-emoji">🌙</span>
          <h3 className="best-ride-now-wait-title">Best to wait right now</h3>
          <p className="best-ride-now-wait-text">
            It is 2–4 AM — deep night, very low visibility. No ride is a good
            pick right now. The sunrise rides start from 3 AM — wait a little
            and start at 3:30–4:30 AM for Nandi Hills or Skandagiri.
          </p>
          <button
            className="best-ride-now-btn"
            onClick={() => navigate('/routes/1')}
          >
            See Nandi Hills for sunrise →
          </button>
        </div>
      ) : (
        <div className="best-ride-now-grid">
          {picks.map((pick, idx) => (
            <div
              key={pick.id}
              className="best-ride-now-card"
              onClick={() => navigate(`/routes/${pick.id}`)}
            >
              <span className="best-ride-now-rank">#{idx + 1} Best now</span>
              <div className="best-ride-now-emoji">{pick.emoji}</div>
              <h3 className="best-ride-now-name">{pick.name}</h3>
              <div className="best-ride-now-info">
                <span className="best-ride-now-distance">{pick.distance}</span>
                <span className="best-ride-now-category">
                  {Array.isArray(pick.category) ? pick.category[0] : pick.category}
                </span>
              </div>
              <p className="best-ride-now-duration">
                ⏱️ {pick.duration} • Best time {pick.bestTime}
              </p>
              <p className="best-ride-now-why">
                {whyFor(pick, weatherKind, condition ? condition.label : '')}
              </p>
              <button className="best-ride-now-btn">View Route →</button>
            </div>
          ))}
        </div>
      )}

      <p className="best-ride-now-meta">
        Picks are a guide from time of day and live Bangalore weather only —
        no live traffic or road data. Weather is Bangalore-area for all
        routes. Picks refresh every 15 minutes.
      </p>
    </div>
  );
};

export default BestRideNow;
