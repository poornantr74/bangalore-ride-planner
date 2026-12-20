import React from 'react';

// Food & Petrol Stops — Feature 7.
// HONEST LIMIT: these are general guidance, NOT live verified listings.
// No specific petrol bunk, restaurant, address or phone number is
// invented here. Suggestions are by route type and area only (e.g.
// "the foothills town", "dhabas on the main highway"), and the rider
// is told to check Google Maps before going.

const RouteStops = ({ routeName, destination, category, difficulty, mapLink }) => {
  const categories = Array.isArray(category) ? category : [];
  const isSunrise = categories.some((c) => c.toLowerCase().includes('sunrise'));
  const isNight = categories.some((c) => c.toLowerCase().includes('night'));
  const isLong = categories.some((c) => c.toLowerCase().includes('long'));
  const isCouple = categories.some((c) => c.toLowerCase().includes('couple'));
  const place = destination || routeName || 'the destination';

  // --- Petrol stops: generic, true-for-any-Bangalore-ride advice ---
  const petrolTips = [
    'Fill up in Bangalore before you leave — petrol bunks are plentiful in the city, but thin on hill stretches and rural roads.',
    'Top up at the last town on the main highway before the climb or the rural stretch — do not rely on bunks near the summit.',
  ];
  if (isLong) {
    petrolTips.push(
      'Long ride: start with a full tank and top up again at a highway town on the way back — bunks get sparse the further you go from Bangalore.'
    );
  }
  if (isNight) {
    petrolTips.push(
      'Night ride: fill up in the city before leaving — many highway bunks are closed or unmanned late at night.'
    );
  }
  if (difficulty === 'Hard') {
    petrolTips.push(
      'Hill route: the climb burns more fuel than the flat highway, so keep a reserve — do not start the climb on a low tank.'
    );
  }

  // --- Food stops: generic suggestions by route type, area-level only ---
  const foodTips = [];
  if (isSunrise) {
    foodTips.push(
      `Sunrise ride: eat after sunrise — small breakfast eateries in the foothills town near ${place} open early, and filter coffee at the top is the classic finish.`
    );
  }
  if (isLong) {
    foodTips.push(
      'Long ride: dhabas and highway eateries on the main highway out of Bangalore are your best stops — plan a break every 1.5–2 hours.'
    );
  }
  if (isNight) {
    foodTips.push(
      'Night ride: eat in the city before you leave — 24-hour eateries are in the city, and there are very few food options on the highway late at night.'
    );
  }
  if (isCouple) {
    foodTips.push(
      `Couple ride: cafes in the city and small eateries near ${place} make good relaxed stops — plan one proper food break, not just a quick chai.`
    );
  }
  if (foodTips.length === 0) {
    foodTips.push(
      `Carry water and a light snack, and stop for food at the eateries near ${place} or on the main highway back to Bangalore.`
    );
  }
  foodTips.push('Carry water for the ride — especially on hot days and hill climbs.');

  return (
    <div className="route-stops-widget">
      <div className="route-stops-card">
        <div className="route-stops-header">
          <span className="route-stops-emoji">🍽️</span>
          <div>
            <h3 className="route-stops-title">Food &amp; Petrol Stops — {routeName}</h3>
            <p className="route-stops-subtitle">
              Where to fill up and eat on the way to {place}
            </p>
          </div>
        </div>

        <div className="route-stops-lists">
          <div className="route-stops-group">
            <h4 className="route-stops-group-title">⛽ Petrol stops</h4>
            <ul className="route-stops-list">
              {petrolTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="route-stops-group">
            <h4 className="route-stops-group-title">🍴 Food stops</h4>
            <ul className="route-stops-list">
              {foodTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        {mapLink && (
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="route-stops-maps-link"
          >
            📍 Check food &amp; petrol on Google Maps →
          </a>
        )}

        <p className="route-stops-meta">
          Stops are general guidance, not live listings — check on Google
          Maps before you go.
        </p>
      </div>
    </div>
  );
};

export default RouteStops;
