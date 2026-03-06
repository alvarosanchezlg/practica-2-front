import type { Country } from "@/types/country";

const BASE = "https://restcountries.com/v3.1";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    throw new Error(`Error al cargar datos (${res.status})`);
  }

  return res.json();
}

const FIELDS =
  "fields=cca3,name,flags,population,region,subregion,capital,languages,currencies";

export async function getAllCountries() {
  return fetchJson<Country[]>(`${BASE}/all?${FIELDS}`);
}

export async function getCountriesByRegion(region: string) {
  return fetchJson<Country[]>(
    `${BASE}/region/${encodeURIComponent(region)}?${FIELDS}`
  );
}

export async function getCountryByName(name: string) {
  return fetchJson<Country[]>(
    `${BASE}/name/${encodeURIComponent(name)}?${FIELDS}`
  );
}