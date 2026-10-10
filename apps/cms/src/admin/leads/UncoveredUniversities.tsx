import { Link } from "@payloadcms/ui";

import type { UncoveredUniversity } from "@iaeste/validators/lead-admin";
import { NO_COMMITTEE } from "@iaeste/validators/lead-admin";

import type { Result } from "../api/result";
import { Notice } from "../components/Notice";
import { emptyFilters, toSearchString } from "../filters";
import { formatDate, formatNumber } from "../labels";
import { paths } from "../paths";

/**
 * Where interest is coming from without a committee to answer it: a lead
 * for the expansion team. Counts the leads that were not routed to a
 * committee when they came in.
 */
export function UncoveredUniversities({
  result,
}: {
  result: Result<UncoveredUniversity[]>;
}) {
  return (
    <section className="iaeste-panel" aria-labelledby="uncovered-heading">
      <h2 id="uncovered-heading" className="iaeste-panel__title">
        Universidades sin comité
      </h2>
      <p className="iaeste-panel__intro">
        Universidades de contactos que no tenían un comité activo cuando
        rellenaron el formulario. Sirve para decidir dónde abrir el siguiente.
      </p>
      {!result.ok ? (
        <Notice type="error">{result.error.message}</Notice>
      ) : result.data.length === 0 ? (
        <p className="iaeste-empty">
          Todos los contactos son de universidades con comité.
        </p>
      ) : (
        <div className="iaeste-table iaeste-table--compact table">
          <table cellPadding={0} cellSpacing={0}>
            <thead>
              <tr>
                <th>Universidad</th>
                <th className="iaeste-table__number">Contactos</th>
                <th className="iaeste-table__number">Confirmados</th>
                <th>Último</th>
              </tr>
            </thead>
            <tbody>
              {result.data.map((row) => (
                <tr key={row.university}>
                  <td>
                    <Link
                      href={`${paths.leads}${toSearchString({ ...emptyFilters, committee: [NO_COMMITTEE], university: row.university })}`}
                      prefetch={false}
                    >
                      {row.university}
                    </Link>
                  </td>
                  <td className="iaeste-table__number">
                    {formatNumber(row.leads)}
                  </td>
                  <td className="iaeste-table__number">
                    {formatNumber(row.confirmed)}
                  </td>
                  <td>{formatDate(row.latestAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
