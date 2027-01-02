import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getStateById, getStateStatusLabel } from "../data/statesData"; import { getDistrictPlacesByCategory } from "../data/andhraPradeshPlaces";

export const slugifyDistrict = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function StateDetail() {
  const { stateId } = useParams();
  const state = getStateById(stateId); const [selectedDistrict, setSelectedDistrict] = useState(null);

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
            Routes adding soon &mdash; starting with the top places. Choose a district above to see its places.
          </p>
          <p className="state-detail__summary">
            {state.districts.length} districts &middot; {state.totalPlaces}{" "}
            places
          </p>
          <div className="district-filter"> <label htmlFor="district-select" className="district-filter__label">Choose a district</label> <select id="district-select" className="district-filter__select" value={selectedDistrict ? selectedDistrict.name : ""} onChange={(e) => { const found = state.districts.find((item) => item.name === e.target.value); setSelectedDistrict(found || null); }}> <option value="">All districts — select one</option> {state.districts.map((district) => ( <option key={district.name} value={district.name}>{district.name} ({district.places} places)</option> ))} </select> <div className="district-filter__chips"> {state.districts.map((district) => ( <button key={district.name} type="button" className={selectedDistrict && selectedDistrict.name === district.name ? "district-chip district-chip--active" : "district-chip"} onClick={() => setSelectedDistrict(district)}>{district.name}</button> ))} </div> </div> {selectedDistrict && ( <div className="district-places"> <h2>{selectedDistrict.name}</h2> <p>{selectedDistrict.places} {selectedDistrict.places === 1 ? "place" : "places"}</p> <Link to={`/states/${state.id}/${slugifyDistrict(selectedDistrict.name)}`} className="district-places__link">Open the full {selectedDistrict.name} page &rarr;</Link> {getDistrictPlacesByCategory(slugifyDistrict(selectedDistrict.name)).map((group) => ( <section key={group.category} className="district-category"> <h3>{group.category}</h3> <div className="district-place-list"> {group.places.map((place) => ( <article key={place.name} className="district-place-card"> <h4>{place.name}</h4> {place.note ? <p>{place.note}</p> : null} </article> ))} </div> </section> ))} {getDistrictPlacesByCategory(slugifyDistrict(selectedDistrict.name)).length === 0 && ( <p className="state-detail__note">Places for this district are being added.</p> )} </div> )}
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
