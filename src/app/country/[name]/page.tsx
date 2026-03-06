import Link from "next/link";
import { notFound } from "next/navigation";
import { getCountryByName } from "@/lib/api";

export default async function CountryPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const decodedName = decodeURIComponent(name);
  const list = await getCountryByName(decodedName);

  if (!list || list.length === 0) {
    notFound();
  }

  const c = list[0];

  const languages = c.languages ? Object.values(c.languages).join(", ") : "-";

  const currencies = c.currencies
    ? Object.values(c.currencies)
        .map((x) => (x.symbol ? `${x.name} (${x.symbol})` : x.name))
        .join(", ")
    : "-";

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1 className="title">{c.name.common}</h1>
          <p className="subtitle">{c.name.official || ""}</p>
        </div>

        <Link className="btn" href="/">
          Volver
        </Link>
      </header>

      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="card" style={{ padding: 14 }}>
          <img
            className="flag"
            style={{ height: 220, borderRadius: 12 }}
            src={c.flags?.png || c.flags?.svg || ""}
            alt={c.flags?.alt || `Bandera de ${c.name.common}`}
          />
        </div>

        <div className="card" style={{ padding: 14 }}>
          <p className="cardText">
            <b>Capital:</b> {c.capital?.join(", ") || "-"}
          </p>
          <p className="cardText">
            <b>Región:</b> {c.region}
          </p>
          <p className="cardText">
            <b>Subregión:</b> {c.subregion || "-"}
          </p>
          <p className="cardText">
            <b>Población:</b> {c.population.toLocaleString()}
          </p>
          <p className="cardText">
            <b>Idiomas:</b> {languages}
          </p>
          <p className="cardText">
            <b>Monedas:</b> {currencies}
          </p>
        </div>
      </div>
    </div>
  );
}