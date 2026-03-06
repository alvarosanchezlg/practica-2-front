import Link from "next/link";
import { getAllCountries } from "@/lib/api";
import CountryListClient from "@/components/CountryListClient";

export default async function HomePage() {
  const countries = await getAllCountries();

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1 className="title">World Explorer</h1>
          <p className="subtitle">Listado de países y búsqueda por región</p>
        </div>

        <div className="btnRow">
          <Link className="btn" href="/region/europe">
            Europa
          </Link>
          <Link className="btn" href="/region/asia">
            Asia
          </Link>
          <Link className="btn" href="/region/africa">
            África
          </Link>
          <Link className="btn" href="/region/americas">
            Américas
          </Link>
          <Link className="btn" href="/region/oceania">
            Oceanía
          </Link>
        </div>
      </header>

      <CountryListClient
        initialCountries={countries}
        title="Todos los países"
      />
    </div>
  );
}