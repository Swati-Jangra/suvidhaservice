"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { properties } from "@/data/content";

export default function PropertyFilters() {
  const [budget, setBudget] = useState("all");
  const [location, setLocation] = useState("all");
  const [type, setType] = useState("all");

  const filtered = useMemo(
    () =>
      properties.filter((property) => {
        const budgetMatch = budget === "all" || property.budget === budget;
        const locationMatch = location === "all" || property.location.toLowerCase() === location;
        const typeMatch = type === "all" || property.type === type;
        return budgetMatch && locationMatch && typeMatch;
      }),
    [budget, location, type]
  );

  return (
    <>
      <div className="filter-bar">
        <select value={budget} onChange={(event) => setBudget(event.target.value)} aria-label="Budget filter">
          <option value="all">All Budgets</option>
          <option value="under75">Under 75L</option>
          <option value="75to150">75L - 1.5Cr</option>
          <option value="above150">Above 1.5Cr</option>
        </select>
        <select value={location} onChange={(event) => setLocation(event.target.value)} aria-label="Location filter">
          <option value="all">All Locations</option>
          <option value="noida">Noida</option>
          <option value="gurugram">Gurugram</option>
          <option value="delhi">Delhi</option>
        </select>
        <select value={type} onChange={(event) => setType(event.target.value)} aria-label="Property type filter">
          <option value="all">All Types</option>
          <option value="villa">Villa</option>
          <option value="flat">Flat</option>
          <option value="floor">Builder Floor</option>
        </select>
      </div>
      <div className="property-grid">
        {filtered.map((property) => (
          <article className="property-card" key={property.title}>
            <Image src={property.image} alt={property.title} width={900} height={600} />
            <div>
              <strong>{property.price}</strong>
              <h3>{property.title}</h3>
              <p>⌖ {property.location}</p>
              <ul>
                <li>{property.area}</li>
                <li>{property.bedrooms}</li>
                <li>{property.bathrooms}</li>
                <li>{property.parking}</li>
                <li>{property.propertyType}</li>
              </ul>
              <Link className="btn btn-primary" href="/contact">Book Site Visit</Link>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 ? <p className="empty-state">No properties match these filters.</p> : null}
    </>
  );
}
