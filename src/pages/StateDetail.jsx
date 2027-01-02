import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getStateById, getStateStatusLabel } from "../data/statesData"; import { getDistrictPlaces, getDistrictPlacesByCategory, getRoutesForPlaces } from "../data/andhraPradeshPlaces"; import { routes } from "../data/routeData";

export const slugifyDistrict = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function StateDetail() {
  const { stateId } = useParams();
  const state = getStateById(stateId); const [selectedDistrict, setSelectedDistrict] = useState(null); const selectedRoutes = selectedDistrict ? getRoutesForPlaces(getDistrictPlaces(slugifyDistrict(selectedDistrict.name || selectedDistrict)), routes) : [];

  if (!state) {
    return (
      <div className="state-detail-page">
        <h1>State not found</h1>
        <p>That state is not listed yet.</p>
        <Link to="/states" className="state-detail__back">
          Back to all states
        </Link>
      </div>
    );
  }

  return (
    <div className="state-detail-page">
      <Link to="/states" className="state-detail__back">
        &larr; All states
      </Link>
      <h1>{state.name}</h1>
      <span className="state-card__status">
        {getStateStatusLabel(state.status)}
      </span>

      {state.status === "live" && (
        <div className="state-detail__cities">
          {state.cities.map((city) => (
            <Link key={city.name} to={city.link} className="state-city-card">
              <h2>{city.name}</h2>
              <p>{city.routes} routes</p>
              <span>Explore routes &rarr;</span>
            </Link>
          ))}
        </div>
      )}

      {state.status === "adding" && (
        <>
          <p className="state-detail__note">
            17 routes live &mdash; starting with the top places. Choose a district above to see its places.
          </p>
          <p className="state-detail__summary">
            {state.districts.length} districts &middot; {state.totalPlaces}{" "}
            places
          </p>
          <div className="district-filter"> <label htmlFor="district-select" className="district-filter__label">Choose a district</label> <select id="district-select" className="district-filter__select" value={selectedDistrict ? selectedDistrict.name : ""} onChange={(e) => { const found = state.districts.find((item) => item.name === e.target.value); setSelectedDistrict(found || null); }}> <option value="">All districts — select one</option> {state.districts.map((district) => ( <option key={district.name} value={district.name}>{district.name} ({district.places} places)</option> ))} </select> <div className="district-filter__chips"> {state.districts.map((district) => ( <button key={district.name} type="button" className={selectedDistrict && selectedDistrict.name === district.name ? "district-chip district-chip--active" : "district-chip"} onClick={() => setSelectedDistrict(district)}>{district.name}</button> ))} </div> </div> {selectedDistrict && ( <div className="district-places"> <h2>{selectedDistrict.name}</h2> <p>{selectedDistrict.places} {selectedDistrict.places === 1 ? "place" : "places"}</p> <Link to={`/states/${state.id}/${slugifyDistrict(selectedDistrict.name)}`} className="district-places__link">Open the full {selectedDistrict.name} page &rarr;</Link> {getDistrictPlacesByCategory(slugifyDistrict(selectedDistrict.name)).map((group) => ( <section key={group.category} className="district-category"> <h2>{group.category}</h2> <div className="district-place-list"> {group.places.map((place) => ( <article key={place.name} className="district-place"> <span className="district-place__name">{place.name}</span> </article> ))} </div> </section> ))} {selectedRoutes.length > 0 && (<section className="places-section"><h2>Routes in this district</h2><div className="routes-grid">{selectedRoutes.map((route) => (<Link key={route.id} to={`/routes/${route.id}`} className="route-card" style={{ textDecoration: "none" }}><div className="route-card-image"><img src={route.image} alt={route.name} loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} /></div><div className="route-card-header" style={{ justifyContent: "flex-start", gap: "12px", alignItems: "flex-start", textAlign: "left" }}><div className="route-emoji">{route.emoji}</div><div className="route-title"><h3>{route.name}</h3><p className="route-category">{route.category.join(" • ")}</p></div></div><p className="route-description">{route.description}</p><div className="route-pills"><span className="pill">📍 {route.distance}</span><span className="pill">⏱️ {route.duration}</span><span className={`pill difficulty-${route.difficulty.toLowerCase()}`}>⭐ {route.difficulty}</span></div><div className="route-footer"><span className="best-time">🌅 Best: {route.bestTime}</span><span className="view-route">View Route →</span></div></Link>))}</div></section>)} {getDistrictPlacesByCategory(slugifyDistrict(selectedDistrict.name)).length === 0 && ( <p className="state-detail__note">Places for this district are being added.</p> )} </div> )}
        </>
      )}

      {state.status === "coming-soon" && (
        <p className="state-detail__note">
          Routes coming soon &mdash; starting with Karnataka &amp; Andhra
          Pradesh.
        </p>
      )}
    </div>
  );
}
