import { useEffect, useState } from "react";

// Sunrise / sunset times for Bangalore from the free Open-Meteo forecast API
// (no key required) — the same API the site's weather widget already uses.
const API_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=77.5877&daily=sunrise,sunset&timezone=Asia%2FKolkata&forecast_days=2";

// Typical Bangalore times, used only if the API cannot be reached, so the
// section still shows useful times instead of a broken box.
const FALLBACK = {
  sunrise: "6:15 AM",
  sunset: "6:05 PM",
};

function formatTime(date) {
  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
}

function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}h ${minutes}m ${seconds}s`;
}

export default function SunriseCountdown() {
  const [nextEvent, setNextEvent] = useState(null);
  const [today, setToday] = useState(null);
  const [now, setNow] = useState(() => new Date());
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Open-Meteo responded ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const sunrise = data?.daily?.sunrise;
        const sunset = data?.daily?.sunset;
        if (!sunrise?.length || !sunset?.length) throw new Error("Missing sunrise data");
        setToday({
          sunrise: formatTime(new Date(sunrise[0])),
          sunset: formatTime(new Date(sunset[0])),
        });
        const nowMs = Date.now();
        const sunriseToday = new Date(sunrise[0]);
        const sunsetToday = new Date(sunset[0]);
        const sunriseTomorrow = sunrise[1] ? new Date(sunrise[1]) : null;
        if (nowMs < sunriseToday.getTime()) {
          setNextEvent({ type: "sunrise", at: sunriseToday });
        } else if (nowMs < sunsetToday.getTime()) {
          setNextEvent({ type: "sunset", at: sunsetToday });
        } else if (sunriseTomorrow) {
          setNextEvent({ type: "sunrise", at: sunriseTomorrow });
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!nextEvent) return;
    if (now.getTime() >= nextEvent.at.getTime()) {
      setNextEvent(null);
      setToday(null);
      setFailed(false);
      fetch(API_URL)
        .then((res) => res.json())
        .then((data) => {
          const sunrise = data?.daily?.sunrise;
          const sunset = data?.daily?.sunset;
          if (!sunrise?.length || !sunset?.length) throw new Error("Missing sunrise data");
          setToday({
            sunrise: formatTime(new Date(sunrise[0])),
            sunset: formatTime(new Date(sunset[0])),
          });
          const nowMs = Date.now();
          const sunriseToday = new Date(sunrise[0]);
          const sunsetToday = new Date(sunset[0]);
          const sunriseTomorrow = sunrise[1] ? new Date(sunrise[1]) : null;
          if (nowMs < sunriseToday.getTime()) setNextEvent({ type: "sunrise", at: sunriseToday });
          else if (nowMs < sunsetToday.getTime()) setNextEvent({ type: "sunset", at: sunsetToday });
          else if (sunriseTomorrow) setNextEvent({ type: "sunrise", at: sunriseTomorrow });
        })
        .catch(() => setFailed(true));
    }
  }, [now, nextEvent]);

  const isSunrise = nextEvent?.type === "sunrise";
  const eventLabel = isSunrise ? "Next sunrise" : "Next sunset";
  const eventTime = nextEvent ? formatTime(nextEvent.at) : null;
  const countdown = nextEvent ? formatCountdown(nextEvent.at.getTime() - now.getTime()) : null;

  return (
    <section className="sunrise-countdown" aria-label="Sunrise and sunset countdown">
      <h2 className="sunrise-countdown-title">
        {isSunrise ? "\u2600\uFE0F Chase the Sunrise" : "\uD83C\uDF07 Golden Hour Ahead"}
      </h2>
      {nextEvent ? (
        <>
          <p className="sunrise-countdown-event">
            {eventLabel} <span className="sunrise-countdown-time">{eventTime}</span>
          </p>
          <p className="sunrise-countdown-timer" aria-live="off">
            in <span className="sunrise-countdown-numbers">{countdown}</span>
          </p>
          <p className="sunrise-countdown-tip">
            {isSunrise
              ? "Leave now for Nandi Hills / Skandagiri — beat the sunrise crowd."
              : "Best evening rides: Nandi Hills sunset, Hessarghatta Lake, Turahalli Forest."}
          </p>
        </>
      ) : failed ? (
        <>
          <p className="sunrise-countdown-event">
            Sunrise <span className="sunrise-countdown-time">{FALLBACK.sunrise}</span>
            {" \u00B7 "}
            Sunset <span className="sunrise-countdown-time">{FALLBACK.sunset}</span>
          </p>
          <p className="sunrise-countdown-tip">
            Live countdown is unavailable right now — times shown are typical for Bangalore.
          </p>
        </>
      ) : (
        <p className="sunrise-countdown-tip">Loading sunrise and sunset times\u2026</p>
      )}
      {today && nextEvent && (
        <p className="sunrise-countdown-today">
          Today: sunrise {today.sunrise} \u00B7 sunset {today.sunset}
        </p>
      )}
      <p className="sunrise-countdown-source">Sunrise/sunset times from Open-Meteo forecast</p>
    </section>
  );
}
