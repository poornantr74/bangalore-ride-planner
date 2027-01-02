import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, Sunrise, Heart, MoveRight, Navigation, Star, Flame, Map, CloudSun, Fuel } from 'lucide-react';
import { categories } from '../data/routeData';
import WeatherWidget from '../components/WeatherWidget';
import BestRideNow from '../components/BestRideNow';
import SmartRouteFinder from '../components/SmartRouteFinder';
import SunriseCountdown from '../components/SunriseCountdown';import RouteMap from '../components/RouteMap';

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
        <div className="new-year-content">
          <span className="new-year-badge">
            <Navigation size={14} /> Happy New Year 2027
          </span>
          <h1>Start 2027 on Two Wheels</h1>
          <p>New year, new roads. Plan your first sunrise ride of 2027 across India.</p>
          <button className="new-year-btn" onClick={scrollToBestRide}>Plan Your First Ride →</button>
        </div>
      </div>

      {/* Best Ride Right Now */}
      <BestRideNow onRouteClick={handleBestPickClick} />

      {/* Smart Route Finder */}
      <SmartRouteFinder onRouteClick={handleBestPickClick} />

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Discover Amazing Rides</h1>
          <p className="hero-subtitle">Explore scenic routes, plan your perfect journey, and ride with confidence</p>
        </div>
      </div>

      {/* Route Map */}
      <RouteMap />

      {/* Weather Widget */}
      <WeatherWidget />

      {/* Sunrise Countdown */}
      <SunriseCountdown />

      {/* Why Ride With Us */}
      <div className="why-ride-section">
        <div className="container">
          <h2 className="section-title">Why Ride With Us</h2>
          <p className="section-subtitle">Everything you need for the perfect ride, all in one place</p>
          <div className="why-ride-grid">
            <div className="why-ride-card">
              <div className="why-ride-icon"><Map size={28} /></div>
              <h3>Curated Routes</h3>
              <p>Hand-picked scenic routes tested by experienced riders, with detailed road conditions and highlights.</p>
            </div>
            <div className="why-ride-card">
              <div className="why-ride-icon"><CloudSun size={28} /></div>
              <h3>Live Weather</h3>
              <p>Real-time weather updates and forecasts so you always ride in the best conditions.</p>
            </div>
            <div className="why-ride-card">
              <div className="why-ride-icon"><Fuel size={28} /></div>
              <h3>Fuel & Cost Calculator</h3>
              <p>Plan your budget with accurate fuel cost estimates based on your bike's mileage.</p>
            </div>
            <div className="why-ride-card">
              <div className="why-ride-icon"><Navigation size={28} /></div>
              <h3>Smart Navigation</h3>
              <p>Turn-by-turn guidance with offline maps, so you never get lost on the road.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Curated Routes</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">12K+</div>
              <div className="stat-label">Happy Riders</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">4.8★</div>
              <div className="stat-label">Average Rating</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Free to Use</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="cta-section">
        <div className="container">
          <h2>Ready to Ride?</h2>
          <p>Pick a route, check the weather, and hit the road. Your next adventure is waiting.</p>
          <button className="cta-button" onClick={() => navigate('/routes')}>Browse All Routes</button>
        </div>
      </div>

      {/* Ride Categories */}
      <div className="categories-section">
        <div className="container">
          <h2 className="section-title">Ride Categories</h2>
          <p className="section-subtitle">Find your perfect ride style</p>
          <div className="categories-grid">
            {categories.map((category) => {
              const IconComponent = iconMap[category.icon] || Heart;
              return (
                <div key={category.id} className="category-card" onClick={() => handleCategoryClick(category.name)}>
                  <div className="category-icon" style={{ backgroundColor: category.color + '20', color: category.color }}>
                    <IconComponent size={28} />
                  </div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span className="category-count">{category.count} routes</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
