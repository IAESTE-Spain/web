import type { MonthlyLeads as MonthlyLeadsRow } from "@iaeste/validators/lead-admin";

import type { Result } from "../api/result";
import { Notice } from "../components/Notice";
import { formatMonth, formatNumber } from "../labels";

const columns = [
  ["withCommittee", "Estudiantes con comité"],
  ["withoutCommittee", "Estudiantes sin comité"],
  ["companies", "Empresas"],
  ["joined", "Se han unido"],
] as const satisfies readonly (readonly [keyof MonthlyLeadsRow, string])[];

/** How many people write each month, and how many of them become members. */
export function MonthlyLeads({
  result,
}: {
  result: Result<MonthlyLeadsRow[]>;
}) {
  return (
    <section className="iaeste-panel" aria-labelledby="monthly-heading">
      <h2 id="monthly-heading" className="iaeste-panel__title">
        Contactos por mes
      </h2>
      <p className="iaeste-panel__intro">
        «Se han unido» cuenta a quienes escribieron ese mes y están marcados
        como miembros en su ficha.
      </p>
      {!result.ok ? (
        <Notice type="error">{result.error.message}</Notice>
      ) : result.data.length === 0 ? (
        <p className="iaeste-empty">Todavía no hay contactos.</p>
      ) : (
        <div className="iaeste-table iaeste-table--compact table">
          <table cellPadding={0} cellSpacing={0}>
            <thead>
              <tr>
                <th>Mes</th>
                {columns.map(([key, label]) => (
                  <th key={key} className="iaeste-table__number">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.data.map((row) => (
                <tr key={row.month}>
                  <td>{formatMonth(row.month)}</td>
                  {columns.map(([key]) => (
                    <td key={key} className="iaeste-table__number">
                      {formatNumber(row[key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
