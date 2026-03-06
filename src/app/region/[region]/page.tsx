import { getCountriesByRegion } from "@/lib/api";
import CountryListClient from "@/components/CountryListClient";

export default async function RegionPage({
  params,
}: {
  params: Promise<{ region: string }>;
}) {
  const { region } = await params;
  const decodedRegion = decodeURIComponent(region);
  const countries = await getCountriesByRegion(decodedRegion);

  return (
    <CountryListClient
      initialCountries={countries}
      title={`Región: ${decodedRegion}`}
    />
  );
}