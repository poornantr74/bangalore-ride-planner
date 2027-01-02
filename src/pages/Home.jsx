import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Moon, Sunrise, Heart, MoveRight, Navigation, Star, Flame, Map, CloudSun, Fuel } from 'lucide-react';
import { categories, routes } from '../data/routeData';
import WeatherWidget from '../components/WeatherWidget';
import BestRideNow from '../components/BestRideNow';
import SmartRouteFinder from '../components/SmartRouteFinder';
import SunriseCountdown from '../components/SunriseCountdown';
import RouteMap from '../components/RouteMap';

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
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <div className="home-container">
      {/* Best Ride Right Now */}
      <section className="best-ride-section" id="best-picks">
        <h2 className="section-title">Best Ride Right Now</h2>
        <BestRideNow onRouteClick={handleBestPickClick} />
      </section>
      {/* Smart Route Finder */}
      <section className="smart-route-finder-section">
        <h2 className="section-title">Smart Route Finder</h2>
        <SmartRouteFinder onRouteClick={handleBestPickClick} />
      </section>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">🏍️</span>
            <span>Bangalore's #1 Ride Planner</span>
          </div>
          <h1 className="hero-title">
            Your Next Adventure <span className="highlight">Starts Here</span>
          </h1>
          <p className="hero-subtitle">
            Discover scenic routes, plan your perfect journey, and ride with confidence.
          </p>
          <div className="hero-buttons">
            <Link to="/routes" className="btn-primary">
              <span>Explore Routes</span>
              <span className="btn-icon">→</span>
            </Link>
            <button className="btn-secondary" onClick={() => scrollToSection('best-picks')}>
              Plan Your Ride
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-number">50+</div>
              <div className="hero-stat-label">Routes</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">12K+</div>
              <div className="hero-stat-label">Happy Riders</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">4.8★</div>
              <div className="hero-stat-label">Rating</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">100%</div>
              <div className="hero-stat-label">Free</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-container">
            <img src="/route-images/route-1-nandi-hills.webp" alt="Motorcycle adventure" className="hero-image" />
            <div className="hero-image-overlay">
              <div className="hero-overlay-content">
                <div className="hero-overlay-title">Nandi Hills Sunrise</div>
                <div className="hero-overlay-subtitle">60 km • 2 hrs • Easy</div>
              </div>
            </div>
          </div>
          <div className="hero-floating-card">
            <div className="floating-card-content">
              <div className="floating-card-icon">🌅</div>
              <div className="floating-card-text">
                <div className="floating-card-title">Next Sunrise</div>
                <div className="floating-card-time">6:15 AM</div>
              </div>
            </div>
          </div>
          <div className="hero-floating-badge">
            <span>⭐ 4.8 Rating</span>
          </div>
        </div>
      </section>
      {/* Route Map */}
      <RouteMap />
      {/* Weather Widget */}
      <WeatherWidget />
      {/* Sunrise Countdown */}
      <SunriseCountdown />
      {/* Why Ride With Us */}
      <section className="why-ride-section">
        <div className="container">
          <h2 className="section-title">Why Ride With Us</h2>
          <p className="section-subtitle">Everything a Rider Needs, in One Place</p>
          <div className="why-ride-grid">
            <div className="why-ride-card">
              <div className="why-ride-icon">🗺️</div>
              <h3>50 Curated Routes</h3>
              <p>Handpicked routes across Karnataka, from sunrise rides to long weekend escapes.</p>
            </div>
            <div className="why-ride-card">
              <div className="why-ride-icon">🌤️</div>
              <h3>Live Weather, Traffic Guide & Safety</h3>
              <p>Real-time weather, traffic updates, and safety tips for every route.</p>
            </div>
            <div className="why-ride-card">
              <div className="why-ride-icon">💰</div>
              <h3>Know Your Cost</h3>
              <p>Fuel cost calculator and budget planning for every ride.</p>
            </div>
          </div>
        </div>
      </section>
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
              const routeCount = routes.filter((route) => route.category.includes(category.name)).length;
              return (
                <div key={category.id} className="category-card" onClick={() => handleCategoryClick(category.name)}>
                  <div className="category-icon" style={{ backgroundColor: category.color + '20', color: category.color }}>
                    <IconComponent size={28} />
                  </div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span className="category-count">{routeCount} routes</span>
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
