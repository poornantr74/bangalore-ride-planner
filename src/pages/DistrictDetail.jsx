import React from "react";
import { Link, useParams } from "react-router-dom";
import { getStateById } from "../data/statesData"; import { routes } from "../data/routeData";
import { slugifyDistrict } from "./StateDetail";
import {
  getDistrictPlaces,
  getDistrictPlacesByCategory, getRoutesForPlaces,
} from "../data/andhraPradeshPlaces";

export default function DistrictDetail() {
  const { stateId, districtId } = useParams();
  const state = getStateById(stateId);
  const district =
    state && state.districts
      ? state.districts.find(
          (item) => slugifyDistrict(item.name) === districtId
        )
      : undefined;
  const places = getDistrictPlaces(districtId);
  const grouped = getDistrictPlacesByCategory(districtId); const districtRoutes = getRoutesForPlaces(places, routes);

  if (!state || !district || places.length === 0) {
    return (
      <div className="district-detail-page">
        <h1>District not found</h1>
        <p>That district is not listed yet.</p>
        <Link to="/states/andhra-pradesh" className="state-detail__back">
          Back to Andhra Pradesh districts
        </Link>
      </div>
    );
  }

  return (
    <div className="district-detail-page">
      <Link
        to={`/states/${state.id}`}
        className="state-detail__back"
      >
        &larr; {state.name} districts
      </Link>
      <h1>{district.name}</h1>
      <p className="district-detail__summary">
        {places.length} {places.length === 1 ? "place" : "places"} in{" "}
        {state.name}
      </p>
      <p className="state-detail__note">
        17 routes live &mdash; starting with the top places. Choose a district above to see its places.
      </p>
      {districtRoutes.length > 0 && (<section className="places-section"><h2>Routes in this district</h2><div className="routes-grid">{districtRoutes.map((route) => (<Link key={route.id} to={`/routes/${route.id}`} className="route-card" style={{ textDecoration: "none" }}><div className="route-card-image"><img src={route.image} alt={route.name} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} /></div><div className="route-card-header" style={{ justifyContent: "flex-start", gap: "12px", alignItems: "flex-start", textAlign: "left" }}><div className="route-emoji">{route.emoji}</div><div className="route-title"><h3>{route.name}</h3><p className="route-category">{route.category.join(" • ")}</p></div></div><p className="route-description">{route.description}</p><div className="route-pills"><span className="pill">📍 {route.distance}</span><span className="pill">⏱️ {route.duration}</span><span className={`pill difficulty-${route.difficulty.toLowerCase()}`}>⭐ {route.difficulty}</span></div><div className="route-footer"><span className="best-time">🌅 Best: {route.bestTime}</span><span className="view-route">View Route →</span></div></Link>))}</div></section>)} {grouped.map((group) => (
        <section key={group.category} className="district-category">
          <h2>{group.category}</h2>
          <ul className="district-place-list">
            {group.places.map((place) => (
              <li key={place.name} className="district-place">
                <span className="district-place__name">{place.name}</span>
                <span className="district-place__type">
                  {place.category}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
