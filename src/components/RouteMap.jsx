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
    loadLeaflet()
      .then((L) => {
        if (cancelled || !mapRef.current || mapInstance.current) return;
        try {
          const map = L.map(mapRef.current, {
            center: BANGALORE,
            zoom: 11,
            scrollWheelZoom: true,
            touchZoom: true,
            dragging: true,
            tap: true,
          });
          mapInstance.current = map;
          const tiles = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 19,
            attribution: 'Esri, HERE, Garmin, OpenStreetMap contributors',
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
          routes
            .filter((route) => Array.isArray(route.coords) && route.coords.length === 2)
            .forEach((route) => {
              const marker = L.marker(route.coords, { icon: pin, title: route.name }).addTo(map);
              marker.bindPopup(
                '<div class="route-map-popup"><strong>' + route.name + '</strong><br /><span>' + route.distance + ' km \u2022 ' + route.duration + '</span><br /><a href="/routes/' + route.id + '">View Route &rarr;</a></div>'
              );
            });
          // Frame every loaded marker, so Andhra Pradesh places show on the
          // map too once they have coordinates — the map is not fixed to Bangalore.
          const points = routes
            .filter((route) => Array.isArray(route.coords) && route.coords.length === 2)
            .map((route) => route.coords);
          if (points.length > 0) {
            map.fitBounds(L.latLngBounds(points), { padding: [30, 30] });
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
