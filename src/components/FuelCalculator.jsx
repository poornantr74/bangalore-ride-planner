import React, { useState, useEffect } from 'react';

// Fuel Cost Calculator — Feature 6.
// Shows the estimated fuel cost for a trip on this route.
// Riders don't all start from the same place, so the total distance
// is an EDITABLE input: it defaults to the route's round trip
// (distance x 2, e.g. 124 km for Nandi Hills) and the rider can
// change it to whatever their own trip distance is.
// HONEST LIMIT: this is an estimate only. The petrol price default
// (Rs 105/litre) is only today's approximate Bangalore price — the
// rider can change it. Actual cost depends on the rider's bike,
// mileage and riding style. No live petrol price feed is used.

// Accepts distance as "62 km" (as stored in routeData.js) or a number.
const parseKm = (distance) => {
  if (typeof distance === 'number') return distance;
  const n = parseFloat(String(distance || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

const FuelCalculator = ({ distance, routeName }) => {
  const oneWayKm = parseKm(distance);
  const roundTripKm = oneWayKm * 2;

  // Rider-editable inputs. Defaults: round-trip distance, 40 km/l
  // mileage, Rs 105/litre. The distance defaults to the route's
  // round trip but the rider can enter their own distance, since
  // not everyone starts from the same place.
  const [totalDistance, setTotalDistance] = useState(roundTripKm);
  const [mileage, setMileage] = useState(40);
  const [petrolPrice, setPetrolPrice] = useState(105);
  const [shared, setShared] = useState(false);

  // If the route changes, reset the distance to the new route's
  // round trip (the rider can change it again from there).
  useEffect(() => {
    setTotalDistance(roundTripKm);
  }, [roundTripKm]);

  // Guard against empty / zero inputs while the rider is typing.
  const enteredKm = Number(totalDistance) > 0 ? Number(totalDistance) : 0;
  const safeMileage = Number(mileage) > 0 ? Number(mileage) : 40;
  const safePrice = Number(petrolPrice) > 0 ? Number(petrolPrice) : 105;

  const fuelLitres = enteredKm > 0 ? enteredKm / safeMileage : 0;
  const totalCost = fuelLitres * safePrice;
  const perPerson = shared ? totalCost / 2 : null;

  const formatRupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

  return (
    <div className="fuel-calculator">
      <div className="fuel-card">
        <div className="fuel-header">
          <span className="fuel-emoji">⛽</span>
          <div>
            <h3 className="fuel-title">Fuel Cost — {routeName}</h3>
            <p className="fuel-subtitle">
              Round trip: {oneWayKm} km one way × 2 = {roundTripKm} km
            </p>
          </div>
        </div>

        <div className="fuel-inputs">
          <label className="fuel-field">
            <span className="fuel-label">Total distance (km)</span>
            <input
              type="number"
              min="1"
              max="5000"
              step="1"
              value={totalDistance}
              onChange={(e) => setTotalDistance(e.target.value)}
              className="fuel-input"
              aria-label="Total distance in kilometres"
            />
          </label>
          <p className="fuel-note">
            Route round trip is {roundTripKm} km — change the distance above
            if you start from somewhere else.
          </p>
          <label className="fuel-field">
            <span className="fuel-label">Bike mileage (km/litre)</span>
            <input
              type="number"
              min="5"
              max="150"
              step="1"
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              className="fuel-input"
              aria-label="Bike mileage in kilometres per litre"
            />
          </label>
          <label className="fuel-field">
            <span className="fuel-label">
              Petrol price (₹/litre) — today&apos;s approximate Bangalore price,
              change it if different
            </span>
            <input
              type="number"
              min="1"
              max="500"
              step="1"
              value={petrolPrice}
              onChange={(e) => setPetrolPrice(e.target.value)}
              className="fuel-input"
              aria-label="Petrol price in rupees per litre"
            />
          </label>
          <label className="fuel-toggle">
            <input
              type="checkbox"
              checked={shared}
              onChange={(e) => setShared(e.target.checked)}
            />
            <span>Sharing the ride with a pillion? Split the cost by 2</span>
          </label>
        </div>

        <div className="fuel-results">
          <div className="fuel-result">
            <span className="fuel-result-label">Fuel needed</span>
            <span className="fuel-result-value">
              {fuelLitres.toFixed(1)} litres
            </span>
          </div>
          <div className="fuel-result fuel-result-main">
            <span className="fuel-result-label">
              Total cost ({enteredKm} km)
            </span>
            <span className="fuel-result-value">{formatRupees(totalCost)}</span>
          </div>
          {shared && (
            <div className="fuel-result">
              <span className="fuel-result-label">Cost per person (2 riders)</span>
              <span className="fuel-result-value">{formatRupees(perPerson)}</span>
            </div>
          )}
        </div>

        <p className="fuel-meta">
          Estimate only — actual cost depends on your bike, mileage and
          riding style.
        </p>
      </div>
    </div>
  );
};

export default FuelCalculator;
