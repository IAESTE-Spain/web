import { Link } from "@payloadcms/ui";

import type { UncoveredCity } from "@iaeste/validators/lead-admin";

import type { Result } from "../api/result";
import { Notice } from "../components/Notice";
import { emptyFilters, toSearchString } from "../filters";
import { formatDate, formatNumber } from "../labels";
import { paths } from "../paths";

interface UncoveredCitiesProps {
  result: Result<UncoveredCity[]>;
  committeeCount: number;
}

/**
 * Where interest is coming from without a committee to answer it: a lead
 * for the expansion team. Committees are read from the CMS and the API
 * leaves their cities out.
 */
export function UncoveredCities({
  result,
  committeeCount,
}: UncoveredCitiesProps) {
  return (
    <section className="iaeste-panel" aria-labelledby="uncovered-heading">
      <h2 id="uncovered-heading" className="iaeste-panel__title">
        Ciudades sin comité
      </h2>
      <p className="iaeste-panel__intro">
        Ciudades con contactos y sin comité activo (
        {formatNumber(committeeCount)}{" "}
        {committeeCount === 1 ? "comité activo" : "comités activos"} en la red).
        Sirve para decidir dónde abrir el siguiente.
      </p>
      {!result.ok ? (
        <Notice type="error">{result.error.message}</Notice>
      ) : result.data.length === 0 ? (
        <p className="iaeste-empty">
          Todos los contactos son de ciudades con comité.
        </p>
      ) : (
        <div className="iaeste-table iaeste-table--compact table">
          <table cellPadding={0} cellSpacing={0}>
            <thead>
              <tr>
                <th>Ciudad</th>
                <th className="iaeste-table__number">Contactos</th>
                <th className="iaeste-table__number">Confirmados</th>
                <th>Último</th>
              </tr>
            </thead>
            <tbody>
              {result.data.map((city) => (
                <tr key={city.city}>
                  <td>
                    <Link
                      href={`${paths.leads}${toSearchString({ ...emptyFilters, city: city.city })}`}
                      prefetch={false}
                    >
                      {city.city}
                    </Link>
                  </td>
                  <td className="iaeste-table__number">
                    {formatNumber(city.leads)}
                  </td>
                  <td className="iaeste-table__number">
                    {formatNumber(city.confirmed)}
                  </td>
                  <td>{formatDate(city.latestAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
