import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, Sunrise, Heart, MoveRight, Navigation, Star, Flame, Map, CloudSun, Fuel } from 'lucide-react';
import { categories, bestPicks } from '../data/routeData';
import WeatherWidget from '../components/WeatherWidget';
import BestRideNow from '../components/BestRideNow';
import SmartRouteFinder from '../components/SmartRouteFinder';
import SunriseCountdown from '../components/SunriseCountdown'; import RouteMap from '../components/RouteMap';

const iconMap = {
  Moon: Moon,
  Sunrise: Sunrise,
  Heart: Heart,
  MoveRight: MoveRight
};

const Home = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate('/routes', { state: { selectedCategory: categoryName } });
  };

  const handleBestPickClick = (routeId) => {
    navigate(`/routes/${routeId}`);
  };

  const scrollToBestRide = () => {
    document.getElementById('best-ride')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-container">
      {/* Happy New Year 2027 Banner */}
      <div className="new-year-banner">
        <p className="new-year-banner-eyebrow">WISHING YOU</p>
        <p className="new-year-banner-year">2027</p>
        <p className="new-year-banner-title">Happy New Year</p>
        <hr className="new-year-banner-divider" />
        <p className="new-year-banner-subtitle">Miles of happiness, sunrise rides &amp; new roads ahead</p>
        <p className="new-year-banner-footer">Bangalore Ride Planner • 50+ Routes</p>
      </div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Navigation size={16} />
            <span>Explore Bangalore on Two Wheels</span>
          </div>
          <h1 className="hero-title">
            Ride Bangalore<br />
            <span className="hero-title-accent">Like Never Before</span>
          </h1>
          <p className="hero-description">
            50+ curated motorcycle routes around Bangalore — sunrise hills, midnight
            cruises, couple rides and long escapes, with live weather, traffic and
            safety on every route.
          </p>
          <div className="hero-cta-row">
            <button
              className="hero-cta"
              onClick={() => navigate('/routes')}
            >
              Explore 50 Routes
              <MoveRight size={20} />
            </button>
            <button
              className="hero-cta-secondary"
              onClick={scrollToBestRide}
            >
              Best Ride Right Now ↓
            </button>
          </div>
          <p className="hero-trust">
            50+ routes &nbsp;•&nbsp; Live weather &nbsp;•&nbsp; Fuel cost on every ride
          </p>
        </div>

        <div className="hero-visual">
          <div className="visual-circle"></div>
          <div className="visual-circle-small"></div>
        </div>
      </section>

      <SunriseCountdown />

      {/* Best Ride Right Now Section */}
      <section className="best-ride-now-section" id="best-ride">
        <div className="section-header">
          <p className="section-kicker">Picked live, right now</p>
          <h2 className="section-title">Best Ride Right Now</h2>
          <p className="section-description">Top 3 rides for this time and weather — picked live, right now</p>
        </div>
        <BestRideNow />
      </section>

      {/* Smart Route Finder Section */}
      <section className="smart-finder-section">
        <div className="section-header">
          <p className="section-kicker">Your time, your mood</p>
          <h2 className="section-title">Smart Route Finder</h2>
          <p className="section-description">Tell us your time and mood — we will find the routes that fit</p>
        </div>
        <SmartRouteFinder />
      </section>

{/* Explore on the Map Section */} <section className="map-section"> <div className="section-header"> <p className="section-kicker">All 50 routes at a glance</p> <h2 className="section-title">Explore on the Map</h2> <p className="section-description">Every route destination on one interactive map. Tap a marker to open the route.</p> </div> <RouteMap /> </section> {/* Live Weather Section */}
      <section className="weather-section">
        <div className="section-header">
          <p className="section-kicker">Before you ride</p>
          <h2 className="section-title">Live Weather in Bangalore</h2>
          <p className="section-description">Check the weather right now before you pick a ride</p>
        </div>
        <WeatherWidget placeName="Bangalore" />
      </section>

      {/* Best Picks Section */}
      <section className="best-picks-section">
        <div className="section-header">
          <p className="section-kicker">Rider favourites</p>
          <div className="section-title-with-icon">
            <Flame size={32} className="flame-icon" />
            <h2 className="section-title">Best Picks</h2>
          </div>
          <p className="section-description">Our top 5 premium routes loved by riders</p>
        </div>

        <div className="best-picks-grid">
          {bestPicks.map((pick) => (
            <div
              key={pick.id}
              className="best-pick-card"
              onClick={() => handleBestPickClick(pick.routeId)}
            >
              <div className="best-pick-badge">
                <Star size={14} />
                <span>{pick.badge}</span>
              </div>
              <div className="best-pick-emoji">{pick.emoji}</div>
              <h3 className="best-pick-name">{pick.name}</h3>
              <div className="best-pick-info">
                <span className="best-pick-distance">{pick.distance}</span>
                <span className="best-pick-category">{pick.category}</span>
              </div>
              <button className="best-pick-btn">
                View Route
                <MoveRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why ride with us */}
      <section className="why-strip-section">
        <div className="section-header">
          <p className="section-kicker">Why ride with us</p>
          <h2 className="section-title">Everything a Rider Needs, in One Place</h2>
        </div>
        <div className="why-strip-grid">
          <div className="why-strip-card">
            <div className="why-strip-icon"><Map size={28} /></div>
            <h3 className="why-strip-title">50 Curated Routes</h3>
            <p className="why-strip-text">Sunrise, night, couple and long rides around Bangalore, picked by local riders.</p>
          </div>
          <div className="why-strip-card">
            <div className="why-strip-icon"><CloudSun size={28} /></div>
            <h3 className="why-strip-title">Live Weather, Traffic Guide &amp; Safety</h3>
            <p className="why-strip-text">Check the live weather, a traffic guide based on the time of day, and whether it is safe to ride right now — before you start.</p>
          </div>
          <div className="why-strip-card">
            <div className="why-strip-icon"><Fuel size={28} /></div>
            <h3 className="why-strip-title">Know Your Cost</h3>
            <p className="why-strip-text">Fuel cost calculator and food &amp; petrol stops on every route, so no surprises on the road.</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-header">
          <h2 className="section-title">Ride Categories</h2>
          <p className="section-description">Choose your adventure based on time, mood, and experience level</p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon];
            return (
              <div
                key={category.id}
                className="category-card"
                onClick={() => handleCategoryClick(category.name)}
              >
                <div className="category-icon">
                  <IconComponent size={28} />
                </div>
                <h3 className="category-name">{category.emoji} {category.name}</h3>
                <div className="category-arrow">
                  <MoveRight size={20} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-item">
          <div className="stat-number">50+</div>
          <div className="stat-label">Curated Routes</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-number">2000+</div>
          <div className="stat-label">Kilometers Mapped</div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-number">4</div>
          <div className="stat-label">Ride Categories</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <Flame size={40} className="cta-flame" />
          <h2 className="cta-title">Discover 50+ Bangalore Ride Routes – Start Exploring Now</h2>
          <p className="cta-description">
            Your next adventure is just a ride away. Explore sunrise hills, night cruises, and everything in between.
          </p>
          <button
            className="cta-button"
            onClick={() => navigate('/routes')}
          >
            Explore Routes
            <MoveRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
