import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Filter, ChevronRight, Home } from 'lucide-react';
import { routes, categories } from '../data/routeData';

// Photo for each route card, from public/route-images (route-{id}-{slug}.webp).
const ROUTE_IMAGE_SLUGS = {
  1: 'nandi-hills',
  2: 'skandagiri',
  3: 'nandi-hills-whitefield',
  4: 'savandurga',
  5: 'ragihalli',
  6: 'lepakshi',
  7: 'anthargange',
  8: 'big-banyan-tree',
  9: 'avalabetta',
  10: 'shivagange',
  11: 'mekedatu',
  12: 'makalidurga',
  13: 'hesaraghatta-lake',
  14: 'nrityagram',
  15: 'turahalli-forest',
  16: 'mysore',
  17: 'coorg',
  18: 'chikmagalur',
  19: 'gokarna',
  20: 'ooty',
  21: 'wayanad',
  22: 'hampi',
  23: 'kabini',
  24: 'yercaud',
  25: 'pondicherry',
  26: 'munnar',
  27: 'br-hills',
  28: 'belur-halebidu',
  29: 'hogenakkal-falls',
  30: 'jog-falls',
  31: 'airport-night',
  32: 'nice-road-loop',
  33: 'cubbon-park-circuit',
  34: 'orr-marathahalli',
  35: 'brigade-road-night',
  36: 'bannerghatta-night',
  37: 'manyata-tech-park',
  38: 'sarjapur-loop',
  39: 'kengeri',
  40: 'kr-puram-loop',
  41: 'ramanagara',
  42: 'lalbagh-cubbon',
  43: 'mekedatu-couple',
  44: 'ulsoor-sankey',
  45: 'grover-vineyards',
  46: 'bheemeshwari',
  47: 'kelavarapalli',
  48: 'hebbal-nagavara-lakes',
  49: 'tg-halli',
  50: 'nrityagram-art-of-living',  51: 'tirumala',  52: 'araku',  53: 'gandikota',  54: 'srisailam',  55: 'belum-caves',  56: 'simhachalam',  57: 'rushikonda',  58: 'amaravati',  59: 'horsley-hills',  60: 'talakona', 61: 'arasavalli-surya-temple', 62: 'srikurmam-temple', 63: 'sri-mukhalingam-temple', 64: 'kalingapatnam-beach', 65: 'baruva-beach', 66: 'salihundam-buddhist-site', 67: 'telineelapuram-bird-sanctuary'
};

const RouteList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredRoutes, setFilteredRoutes] = useState(routes);

  useEffect(() => {
    // Check if category was passed from Home page
    if (location.state?.selectedCategory) {
      setSelectedCategory(location.state.selectedCategory);
    }
  }, [location]);

  useEffect(() => {
    let filtered = routes;
    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(route =>
        route.category.includes(selectedCategory)
      );
    }
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(route =>
        route.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        route.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        route.distance.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredRoutes(filtered);
  }, [selectedCategory, searchTerm]);

  const handleRouteClick = (routeId) => {
    navigate(`/routes/${routeId}`);
  };

  return (
    <div className="route-list-page">
      <div className="route-list-header">
        <div className="breadcrumb">
          <button className="breadcrumb-link" onClick={() => navigate('/')}>
            <Home size={16} /> Home
          </button>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">All Routes</span>
        </div>
        <h1>All Routes</h1>
        <p>Discover {routes.length} amazing rides across India</p>
      </div>

      <div className="filters-section">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input
            className="search-input" type="text"
            placeholder="Search routes, destinations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="category-buttons">
          <button
            className={`category-btn ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            <Filter size={16} /> All Routes
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-btn ${selectedCategory === cat.name ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.name)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="routes-count">
        <span className="count">{filteredRoutes.length} of {routes.length} routes</span>
      </div>

      <div className="routes-grid">
        {filteredRoutes.length === 0 ? (
          <div className="no-results">
            <p>No routes found matching your criteria.</p>
            <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}>
              Clear Filters
            </button>
          </div>
        ) : (
          filteredRoutes.map((route) => (
            <div key={route.id} className="route-card" onClick={() => handleRouteClick(route.id)}>
              <div className="route-card-image">
                <img src={`/route-images/route-${route.id}-${ROUTE_IMAGE_SLUGS[route.id]}.webp`} alt={route.name} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              </div>
              <div className="route-card-header" style={{ justifyContent: 'flex-start', gap: '12px', alignItems: 'flex-start', textAlign: 'left' }}>
                <div className="route-emoji">{route.emoji}</div>
                <div className="route-title">
                  <h3>{route.name}</h3>
                  <p className="route-category">{route.category.join(' • ')}</p>
                </div>
              </div>
              <p className="route-description">{route.description}</p>
              <div className="route-pills">
                <span className="pill">📏 {route.distance}</span>
                <span className="pill">⏱️ {route.duration}</span>
                <span className="pill difficulty-{route.difficulty.toLowerCase()}">⭐ {route.difficulty}</span>
              </div>
              <div className="route-footer">
                <span className="best-time">🌅 Best: {route.bestTime}</span>
                <span className="view-route">View Route <ChevronRight size={16} /></span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RouteList;
