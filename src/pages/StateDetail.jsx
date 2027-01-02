import React from "react";
import { Link, useParams } from "react-router-dom";
import { getStateById, getStateStatusLabel } from "../data/statesData";

export const slugifyDistrict = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export default function StateDetail() {
  const { stateId } = useParams();
  const state = getStateById(stateId);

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
            Routes adding soon &mdash; starting with the top places. Tap a
            district to see its places.
          </p>
          <p className="state-detail__summary">
            {state.districts.length} districts &middot; {state.totalPlaces}{" "}
            places
          </p>
          <div className="district-list">
            {state.districts.map((district) => (
              <Link
                key={district.name}
                to={`/states/${state.id}/${slugifyDistrict(district.name)}`}
                className="district-card"
              >
                <h2>{district.name}</h2>
                <p>
                  {district.places}{" "}
                  {district.places === 1 ? "place" : "places"}
                </p>
              </Link>
            ))}
          </div>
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
