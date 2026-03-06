"use client";

import { useMemo, useState } from "react";
import type { Country } from "@/types/country";
import CountryCard from "./CountryCard";

export default function CountryListClient({
  initialCountries,
  title,
}: {
  initialCountries: Country[];
  title: string;
}) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return initialCountries;

    return initialCountries.filter((c) =>
      (c.name?.common || "").toLowerCase().includes(query)
    );
  }, [q, initialCountries]);

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1 className="title">{title}</h1>
          <p className="subtitle">Mostrando {filtered.length} países</p>
        </div>

        <input
          className="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar por nombre..."
        />
      </header>

      <div className="grid">
        {filtered.map((c) => (
          <CountryCard key={c.cca3} country={c} />
        ))}
      </div>
    </div>
  );
}