import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, Sunrise, Heart, MoveRight, Navigation, Star, Flame, Map, CloudSun, Fuel } from 'lucide-react';
import { categories, bestPicks } from '../data/routeData';
import { STATES, getStateStatusLabel } from '../data/statesData';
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
          <p className="section-kicker">Find your perfect ride</p>
          <h2 className="section-title">Smart Route Finder</h2>
          <p className="section-description">Tell us your mood, time and distance — we'll find the perfect route for you</p>
        </div>
        <SmartRouteFinder />
      </section>
      {/* Interactive Map Section */}
      <section className="map-section">
        <div className="section-header">
          <p className="section-kicker">See every route on the map</p>
          <h2 className="section-title">Interactive Route Map</h2>
          <p className="section-description">Explore all 50 routes on the map — tap a marker to see the route details</p>
        </div>
        <RouteMap />
      </section>
      {/* Live Weather Section */}
      <section className="weather-section">
        <div className="section-header">
          <p className="section-kicker">Ride-ready weather</p>
          <h2 className="section-title">Live Weather</h2>
          <p className="section-description">Current Bangalore weather — updated every time you visit</p>
        </div>
        <WeatherWidget />
      </section>
      {/* Best Picks Section */}
      <section className="best-picks-section">
        <div className="section-header">
          <p className="section-kicker">Rider favourites</p>
          <h2 className="section-title">Best Picks</h2>
          <p className="section-description">Our top-rated rides, loved by Bangalore riders</p>
        </div>
        <div className="best-picks-grid">
          {bestPicks.map((route) => (
            <div key={route.id} className="best-pick-card" onClick={() => handleBestPickClick(route.id)}>
              <div className="best-pick-rank">
                <Star size={18} fill="currentColor" />
                <span>#{route.rank}</span>
              </div>
              <h3>{route.name}</h3>
              <p className="best-pick-meta">{route.distance} km • {route.duration}</p>
              <p className="best-pick-reason">{route.reason}</p>
              <div className="best-pick-cta">View route <MoveRight size={16} /></div>
            </div>
          ))}
        </div>
      </section>
      {/* Why Ride With Us Section */}
      <section className="why-strip">
        <div className="section-header">
          <p className="section-kicker">Why ride with us</p>
          <h2 className="section-title">Ride Smart, Ride Safe</h2>
        </div>
        <div className="why-grid">
          <div className="why-card">
            <CloudSun size={28} />
            <h3>Live Weather</h3>
            <p>Real-time weather for every route before you ride.</p>
          </div>
          <div className="why-card">
            <Navigation size={28} />
            <h3>Traffic Guide</h3>
            <p>Know the best time to ride and avoid the jams.</p>
          </div>
          <div className="why-card">
            <Fuel size={28} />
            <h3>Fuel Cost</h3>
            <p>Know your trip cost before you start the engine.</p>
          </div>
          <div className="why-card">
            <Map size={28} />
            <h3>Route Map</h3>
            <p>Every route plotted on an interactive map.</p>
          </div>
        </div>
      </section>
      {/* Ride Categories Section */}
      <section className="categories-section">
        <div className="section-header">
          <p className="section-kicker">Choose your vibe</p>
          <h2 className="section-title">Ride Categories</h2>
          <p className="section-description">Pick a category and find your perfect ride</p>
        </div>
        <div className="categories-grid">
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon];
            return (
              <div key={category.id} className="category-card" onClick={() => handleCategoryClick(category.name)}>
                <div className="category-icon">
                  {IconComponent && <IconComponent size={32} />}
                </div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span className="category-count">{category.count} routes</span>
              </div>
            );
          })}
        </div>
      </section>
      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-item">
          <span className="stat-number">50+</span>
          <span className="stat-label">Curated Routes</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">4.9</span>
          <span className="stat-label">Average Rating</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">2000+</span>
          <span className="stat-label">Km Covered</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Ride Ready</span>
        </div>
      </section>
      {/* Explore by State Section */}
      <section className="explore-states-section">
        <div className="section-header">
          <p className="section-kicker">All India Ride Planner</p>
          <h2 className="section-title">Explore by State</h2>
          <p className="section-description">Starting with Karnataka, adding Andhra Pradesh next — every other state is coming soon</p>
        </div>
        <div className="states-grid">
          {STATES.map((state) => (
            <div key={state.id} className={`state-card state-card--${state.status}`} onClick={() => navigate(`/states/${state.id}`)}>
              <h3>{state.name}</h3>
              <span className="state-card__status">{getStateStatusLabel(state.status)}</span>
              {state.status === 'live' && (
                <p className="state-card__detail">Bangalore • 50 routes</p>
              )}
              {state.status === 'adding' && (
                <p className="state-card__detail">26 districts • {state.totalPlaces} places</p>
              )}
              {state.status === 'coming-soon' && (
                <p className="state-card__detail">Coming soon</p>
              )}
            </div>
          ))}
        </div>
        <button className="hero-cta-secondary" onClick={() => navigate('/states')}>
          View all states
          <MoveRight size={20} />
        </button>
      </section>
      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to ride?</h2>
        <p>Pick a route and hit the road — your next sunrise is waiting.</p>
        <button className="hero-cta" onClick={() => navigate('/routes')}>
          Explore All Routes
          <MoveRight size={20} />
        </button>
      </section>
    </div>
  );
};

export default Home;
