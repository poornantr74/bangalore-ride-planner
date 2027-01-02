import { useEffect, useRef, useState } from 'react';
import { routes } from '../data/routeData';

const BANGALORE = [13.0827, 77.5871];

const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

// Load Leaflet from the CDN, once, and return window.L.
function loadLeaflet() {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Leaflet is not available'));
  }
  if (window.L) return Promise.resolve(window.L);
  const existing = document.querySelector('script[data-leaflet]');
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener('load', () => resolve(window.L));
      existing.addEventListener('error', () => reject(new Error('Leaflet failed to load')));
    });
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = LEAFLET_JS;
    script.async = true;
    script.setAttribute('data-leaflet', 'true');
    script.onload = () => resolve(window.L);
    script.onerror = () => reject(new Error('Leaflet failed to load'));
    document.body.appendChild(script);
  });
}

const RouteMap = () => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const [mapError, setMapError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let map = null;
    let container = null;
    const disableWheelZoom = () => {
      if (map) map.scrollWheelZoom.disable();
    };
    loadLeaflet()
      .then((L) => {
        if (cancelled || !mapRef.current) return;
        map = L.map(mapRef.current, {
          center: BANGALORE,
          zoom: 11,
          scrollWheelZoom: false,
          attributionControl: false,
        });
        mapInstance.current = map;
        container = map.getContainer();
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '© OpenStreetMap contributors',
        }).addTo(map);
        // Open framed on Bangalore at zoom 11. Scroll-wheel zoom stays
        // off until the rider clicks the map, so scrolling the page is
        // never trapped by the map; moving the pointer off the map
        // turns wheel zoom off again.
        map.invalidateSize();
        map.setView(BANGALORE, 11);
        map.on('click', () => map.scrollWheelZoom.enable());
        container.addEventListener('mouseleave', disableWheelZoom);
        // All 50 route markers are added below. The opening view stays
        // framed on Bangalore at zoom 11; the fitBounds call that zoomed
        // the map out to fit every far-flung route has been removed.
        routes.forEach((route) => {
          if (!route.coords) return;
          const marker = L.marker(route.coords).addTo(map);
          marker.bindPopup(
            `<strong>${route.name}</strong><br/>${route.distance} km &bull; ${route.duration}<br/><a href="/routes/${route.id}">View route</a>`
          );
        });
      })
      .catch((err) => {
        if (!cancelled) setMapError(err.message || 'Map failed to load');
      });
    return () => {
      cancelled = true;
      if (container) container.removeEventListener('mouseleave', disableWheelZoom);
      if (map) {
        map.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <section className="route-map-section" id="map">
      <h2 className="section-title">Explore All Routes on the Map</h2>
      <div className="route-map-wrap">
        <div ref={mapRef} className="route-map" />
        {mapError && <div className="route-map-error">{mapError}</div>}
      </div>
      <p className="route-map-note">
        Tap a marker to see the route name and distance, then open the route. Click the map to zoom with the mouse wheel; drag to explore further routes.
      </p>
    </section>
  );
};

export default RouteMap;
