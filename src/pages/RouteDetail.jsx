import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Home,
  MapPin,
  Clock,
  TrendingUp,
  Navigation,
  Map,
  Car,
  AlertCircle,
  Star,
  ExternalLink,
  MessageCircle,
  Link2,
  Share2
} from 'lucide-react';
import { routes } from '../data/routeData';
import WeatherWidget from '../components/WeatherWidget';
import TrafficWidget from '../components/TrafficWidget';
import SafetyWidget from '../components/SafetyWidget';
import FuelCalculator from '../components/FuelCalculator';
import RouteStops from '../components/RouteStops';

const RouteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const route = routes.find(r => r.id === parseInt(id));
  const [linkCopied, setLinkCopied] = useState(false);

  if (!route) {
    return (
      <div className="route-not-found">
        <AlertCircle size={64} />
        <h2>Route Not Found</h2>
        <p>The route you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/routes')} className="back-btn">
          Back to Routes
        </button>
        <button onClick={() => navigate('/')} className="back-btn home-btn">
          🏠 Home
        </button>
      </div>
    );
  }

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Easy': return 'difficulty-easy';
      case 'Moderate': return 'difficulty-moderate';
      case 'Hard': return 'difficulty-hard';
      default: return 'difficulty-easy';
    }
  };

  // Destination name is the part after "→", e.g. "Nandi Hills" from
  // "MG Road → Nandi Hills". Weather data is Bangalore-area weather
  // (routeData.js has no coordinates per route).
  const destinationName = route.name.includes('→')
    ? route.name.split('→')[1].trim()
    : route.name;

  // Share this ride — built dynamically from this route's own data,
  // so every route page shares its own name, distance, duration,
  // best time and URL. No fake share counts anywhere.
  const routeUrl = `https://www.bangalorerideplanner.com/routes/${route.id}`;
  const shareText = `${route.name}, ${route.distance}, ${route.duration} — best time ${route.bestTime}. Check it on ${routeUrl}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const copyRouteLink = async () => {
    try {
      await navigator.clipboard.writeText(routeUrl);
    } catch (e) {
      const textarea = document.createElement('textarea');
      textarea.value = routeUrl;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  const shareRide = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: route.name, text: shareText, url: routeUrl });
      } catch (e) {
        // User dismissed the share sheet — do nothing.
      }
    } else {
      copyRouteLink();
    }
  };

  return (
    <div className="route-detail-container">
      {/* Header */}
      <div className="detail-header">
        <button onClick={() => navigate('/routes')} className="back-button">
          <ArrowLeft size={20} />
          <span>Back to Routes</span>
        </button>
        <button onClick={() => navigate('/')} className="back-button home-btn">
          <Home size={20} />
          <span>Home</span>
        </button>
      </div>

      {/* Route Hero */}
      <div className="route-hero">
        {route.image && (
          <img src={route.image} alt={route.name} className="route-hero-image" />
        )}
        <div className="route-hero-content">
          <div className="route-emoji-large">{route.emoji}</div>
          <div className="route-categories-detail">
            {route.category.map((cat, idx) => (
              <span key={idx} className="route-tag-detail">{cat}</span>
            ))}
          </div>
          <h1 className="route-detail-title">{route.name}</h1>
          {/* Smart pills — the ride at a glance */}
          <div className="route-hero-pills">
            <span className="route-hero-pill">
              <MapPin size={16} /> {route.distance}
            </span>
            <span className="route-hero-pill">
              <Clock size={16} /> {route.duration}
            </span>
            <span className={`route-hero-pill route-hero-pill-${route.difficulty.toLowerCase()}`}>
              <TrendingUp size={16} /> {route.difficulty}
            </span>
            <span className="route-hero-pill route-hero-pill-best">
              🌅 Best {route.bestTime}
            </span>
          </div>
          {/* Smart actions — one tap to Home, Routes or Google Maps */}
          <div className="route-hero-actions">
            <a
              href={route.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-map-btn"
            >
              <Map size={20} />
              Open in Google Maps
              <ExternalLink size={16} />
            </a>
            <button onClick={() => navigate('/routes')} className="back-button">
              <ArrowLeft size={18} />
              <span>All Routes</span>
            </button>
            <button onClick={() => navigate('/')} className="back-button home-btn">
              <Home size={18} />
              <span>Home</span>
            </button>
          </div>
          <p className="route-detail-description">{route.description}</p>
          {route.whyThisRide && (
            <div className="why-this-ride">
              <h3>Why this ride?</h3>
              <p>{route.whyThisRide}</p>
            </div>
          )}
          <div className="route-stats">
            <div className="stat-box">
              <MapPin size={24} />
              <div className="stat-content">
                <span className="stat-label">Distance</span>
                <span className="stat-value">{route.distance}</span>
              </div>
            </div>
            <div className="stat-box">
              <Clock size={24} />
              <div className="stat-content">
                <span className="stat-label">Duration</span>
                <span className="stat-value">{route.duration}</span>
              </div>
            </div>
            <div className="stat-box">
              <TrendingUp size={24} />
              <div className="stat-content">
                <span className="stat-label">Difficulty</span>
                <span className={`stat-value ${getDifficultyColor(route.difficulty)}`}>
                  {route.difficulty}
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Live Weather for this route's destination */}
        <WeatherWidget placeName={destinationName} compact />
        {/* Current traffic status for this route */}
        <TrafficWidget
          routeName={route.name}
          usualTraffic={route.traffic}
          bestTime={route.bestTime}
          mapLink={route.mapLink}
        />
        {/* Is it safe right now? + climate & eco */}
        <SafetyWidget
          routeName={route.name}
          category={route.category}
          difficulty={route.difficulty}
          bestTime={route.bestTime}
        />
        {/* Fuel cost calculator for the round trip */}
        <FuelCalculator distance={route.distance} routeName={route.name} />
        {/* Food & petrol stops — general guidance, not live listings */}
        <RouteStops
          routeName={route.name}
          destination={destinationName}
          category={route.category}
          difficulty={route.difficulty}
          mapLink={route.mapLink}
        />
      </div>

      {/* Share this ride */}
      <div className="share-row">
        <span className="share-row-label">Share this ride</span>
        <div className="share-buttons">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="share-btn share-btn-whatsapp"
          >
            <MessageCircle size={18} /> WhatsApp
          </a>
          <button type="button" onClick={copyRouteLink} className="share-btn share-btn-copy">
            <Link2 size={18} /> {linkCopied ? 'Link copied' : 'Copy link'}
          </button>
          <button type="button" onClick={shareRide} className="share-btn share-btn-share">
            <Share2 size={18} /> Share
          </button>
        </div>
      </div>

      {/* Route Details Grid */}
      <div className="detail-grid">
        {/* Stops Section */}
        <div className="detail-section stops-section">
          <div className="section-title-box">
            <Navigation size={24} />
            <h2>Route Stops</h2>
          </div>
          <div className="stops-timeline">
            {route.stops.map((stop, index) => (
              <div key={index} className="stop-item">
                <div className="stop-marker">
                  <div className="stop-number">{index + 1}</div>
                  {index < route.stops.length - 1 && <div className="stop-line"></div>}
                </div>
                <div className="stop-content">
                  <h4 className="stop-name">{stop.name}</h4>
                  <span className="stop-time">{stop.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Additional Info */}
        <div className="detail-section-group">
          {/* Best Time */}
          <div className="detail-section info-card">
            <div className="section-title-box">
              <Clock size={24} />
              <h2>Best Time to Ride</h2>
            </div>
            <p className="info-value">{route.bestTime}</p>
          </div>
          {/* Terrain */}
          <div className="detail-section info-card">
            <div className="section-title-box">
              <Map size={24} />
              <h2>Terrain</h2>
            </div>
            <p className="info-value">{route.terrain}</p>
          </div>
          {/* Traffic */}
          <div className="detail-section info-card">
            <div className="section-title-box">
              <Car size={24} />
              <h2>Traffic Level</h2>
            </div>
            <p className="info-value">{route.traffic}</p>
          </div>
          {/* Highlights */}
          <div className="detail-section info-card">
            <div className="section-title-box">
              <Star size={24} />
              <h2>Highlights</h2>
            </div>
            <p className="info-value">{route.highlights}</p>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="action-section">
        <a
          href={route.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="map-link-button"
        >
          <Map size={24} />
          📍 Open in Google Maps
        </a>
      </div>
    </div>
  );
};

export default RouteDetail;
