import React, { useEffect, useState } from 'react';

// Live weather from Open-Meteo — free, no API key needed.
// NOTE: routeData.js has no coordinates per route, so every route
// currently uses Bangalore's coordinates (13.0827, 77.5877).
// The placeName prop is only the label shown to the rider.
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

const recommendationFor = (code, precipitation, windSpeed) => {
  if (code >= 95 && code <= 99) {
    return '⛈️ Thunderstorm now — do not ride, wait it out.';
  }
  if (code === 45 || code === 48) {
    return '🌫️ Fog now — wait, low visibility on hills.';
  }
  if (
    (code >= 51 && code <= 67) ||
    (code >= 80 && code <= 82) ||
    precipitation > 0
  ) {
    return '🌧️ Rain now — best for short city rides, avoid hill climbs, roads slippery.';
  }
  if (code === 0) {
    return '☀️ Clear now — great for a sunrise ride.';
  }
  if (code >= 1 && code <= 3) {
    return '⛅ Good to ride now.';
  }
  if (windSpeed >= 40) {
    return '💨 Strong wind now — ride carefully, especially on hills.';
  }
  return '⛅ Good to ride now.';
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

const WeatherWidget = ({ placeName = 'Bangalore', compact = false }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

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
          setError(false);
          setLoading(false);
        })
        .catch((err) => {
          if (cancelled || err.name === 'AbortError') return;
          setError(true);
          setLoading(false);
        });
    };

    loadWeather();
    // Auto-update every 15 minutes while the page stays open.
    const intervalId = setInterval(loadWeather, 15 * 60 * 1000);

    return () => {
      cancelled = true;
      clearInterval(intervalId);
      controller.abort();
    };
  }, []);

  if (loading) {
    return (
      <div className={`weather-widget${compact ? ' weather-widget-compact' : ''}`}>
        <p className="weather-loading">🌤️ Checking live weather…</p>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className={`weather-widget${compact ? ' weather-widget-compact' : ''}`}>
        <p className="weather-loading">
          🌤️ Live weather is not available right now. Please check the sky
          before you ride.
        </p>
      </div>
    );
  }

  const condition = conditionForCode(weather.weather_code);
  const recommendation = recommendationFor(
    weather.weather_code,
    weather.precipitation,
    weather.wind_speed_10m
  );
  const updated = formatUpdatedTime(weather.time);

  return (
    <div className={`weather-widget${compact ? ' weather-widget-compact' : ''}`}>
      <div className="weather-card">
        <div className="weather-header">
          <span className="weather-emoji">{condition.emoji}</span>
          <div>
            <h3 className="weather-title">
              Live Weather — {placeName}
            </h3>
            <p className="weather-condition">{condition.label}</p>
          </div>
          <span className="weather-temp">
            {Math.round(weather.temperature_2m)}°C
          </span>
        </div>

        <div className="weather-details">
          <span>💧 Humidity {weather.relative_humidity_2m}%</span>
          <span>💨 Wind {Math.round(weather.wind_speed_10m)} km/h</span>
          <span>🌧️ Rain {weather.precipitation} mm</span>
        </div>

        <p className="weather-recommendation">{recommendation}</p>

        <p className="weather-meta">
          Live weather • Open-Meteo • Auto-updates every 15 min
          {updated ? ` • Updated ${updated} IST` : ''}
          {placeName !== 'Bangalore'
            ? ' • Bangalore-area weather'
            : ''}
        </p>
      </div>
    </div>
  );
};

export default WeatherWidget;
