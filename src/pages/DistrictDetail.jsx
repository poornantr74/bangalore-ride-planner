import React from "react";
import { Link, useParams } from "react-router-dom";
import { getStateById } from "../data/statesData";
import { slugifyDistrict } from "./StateDetail";
import {
  getDistrictPlaces,
  getDistrictPlacesByCategory,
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
  const grouped = getDistrictPlacesByCategory(districtId);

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
        Routes adding soon &mdash; starting with the top places.
      </p>
      {grouped.map((group) => (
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
