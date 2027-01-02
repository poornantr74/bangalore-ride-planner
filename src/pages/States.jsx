import React from "react";
import { Link } from "react-router-dom";
import { STATES, getStateStatusLabel } from "../data/statesData";

export default function States() {
  return (
    <div className="states-page">
      <div className="states-header">
        <h1>Explore by State</h1>
        <p>
          All India Ride Planner is starting with Karnataka and adding Andhra
          Pradesh next. Every other state and union territory is coming soon.
        </p>
      </div>
      <div className="states-grid">
        {STATES.map((state) => (
          <Link
            key={state.id}
            to={`/states/${state.id}`}
            className={`state-card state-card--${state.status}`}
          >
            <h2>{state.name}</h2>
            <span className="state-card__status">
              {getStateStatusLabel(state.status)}
            </span>
            {state.status === "live" && (
              <p className="state-card__detail">Bangalore &middot; 50 routes</p>
            )}
            {state.status === "adding" && (
              <p className="state-card__detail">
                26 districts &middot; {state.totalPlaces} places
              </p>
            )}
            {state.status === "coming-soon" && (
              <p className="state-card__detail">Coming soon</p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
