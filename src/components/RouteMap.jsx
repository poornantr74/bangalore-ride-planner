import { useEffect, useRef, useState } from 'react';
import { routes } from '../data/routeData';

const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
const BANGALORE = [12.9716, 77.5946];

// Leaflet is also loaded from the CDN in public/index.html. If it is not
// there (for example the CDN script failed), load it on demand so the
// map still works. The rest of the page never depends on this.
function loadLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  return new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-leaflet]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = LEAFLET_CSS;
      link.setAttribute('data-leaflet', 'true');
      document.head.appendChild(link);
    }
    const existing = document.querySelector('script[data-leaflet]');
    if (existing) {
      existing.addEventListener('load', () => resolve(window.L));
      existing.addEventListener('error', () => reject(new Error('Leaflet failed to load')));
      return;
    }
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
    loadLeaflet()
      .then((L) => {
        if (cancelled || !mapRef.current || mapInstance.current) return;
        try {
          const map = L.map(mapRef.current, {
            center: BANGALORE,
            zoom: 8,
            scrollWheelZoom: true,
            touchZoom: true,
            dragging: true,
            tap: true,
          });
          mapInstance.current = map;
          const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          });
          tiles.on('tileerror', () => {
            setMapError('Map tiles could not be loaded. Please check your connection and try again — the rest of the page still works.');
          });
          tiles.addTo(map);
          const pin = L.divIcon({
            className: 'route-map-marker',
            html: '<span class="route-map-pin"></span>',
            iconSize: [18, 18],
            iconAnchor: [9, 9],
            popupAnchor: [0, -10],
          });
          const bounds = [];
          routes
            .filter((route) => Array.isArray(route.coords) && route.coords.length === 2)
            .forEach((route) => {
              const marker = L.marker(route.coords, { icon: pin, title: route.name }).addTo(map);
              marker.bindPopup(
                '<div class="route-map-popup"><strong>' + route.name + '</strong><br /><span>' + route.distance + '</span><br /><a href="/routes/' + route.id + '">View Route &rarr;</a></div>'
              );
              bounds.push(route.coords);
            });
          if (bounds.length) {
            map.fitBounds(bounds, { padding: [24, 24], maxZoom: 8 });
          }
        } catch (err) {
          setMapError('The interactive map could not be loaded right now.');
        }
      })
      .catch(() => {
        if (!cancelled) setMapError('The interactive map could not be loaded right now.');
      });
    return () => {
      cancelled = true;
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <div className="route-map-wrap">
      <div ref={mapRef} className="route-map" role="application" aria-label="Interactive map of all 50 ride routes" />
      {mapError && <p className="route-map-error">{mapError}</p>}
      <p className="route-map-note">Tap a marker to see the route name and distance, then open the route. Drag to explore and pinch or scroll to zoom.</p>
    </div>
  );
};

export default RouteMap;
