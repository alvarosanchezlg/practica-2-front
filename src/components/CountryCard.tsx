import Link from "next/link";
import type { Country } from "@/types/country";

export default function CountryCard({ country }: { country: Country }) {
  const name = country.name?.common ?? "Unknown";

  return (
    <Link className="card" href={`/country/${encodeURIComponent(name)}`}>
      <div className="flagWrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="flag"
          src={country.flags?.png || country.flags?.svg || ""}
          alt={country.flags?.alt || `Bandera de ${name}`}
        />
      </div>

      <div className="cardBody">
        <h3 className="cardTitle">{name}</h3>
        <p className="cardText">
          <b>Región:</b> {country.region}
        </p>
        <p className="cardText">
          <b>Población:</b> {country.population.toLocaleString()}
        </p>
      </div>
    </Link>
  );
}