export type CountryName = {
  common: string;
  official?: string;
};

export type Currency = {
  name: string;
  symbol?: string;
};

export type Country = {
  cca3: string;
  name: CountryName;
  population: number;
  region: string;
  subregion?: string;
  capital?: string[];
  flags: {
    png?: string;
    svg?: string;
    alt?: string;
  };
  languages?: Record<string, string>;
  currencies?: Record<string, Currency>;
};