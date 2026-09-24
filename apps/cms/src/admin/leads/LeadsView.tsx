import type { AdminViewServerProps } from "payload";
import { Button } from "@payloadcms/ui";

import type { User } from "../../payload-types";
import type { FilterValues } from "../filters";
import { getAdminApi } from "../api/server";
import { AdminPage } from "../components/AdminPage";
import { Notice } from "../components/Notice";
import { Pager } from "../components/Pager";
import { ViewHeader } from "../components/ViewHeader";
import {
  countActive,
  parseFilters,
  parsePage,
  toSearchString,
} from "../filters";
import { formatNumber } from "../labels";
import { paths } from "../paths";
import { activeCommitteeCities } from "./committees";
import { LeadFilters } from "./LeadFilters";
import { LeadsTable } from "./LeadsTable";
import { LEADS_PAGE_SIZE, listLeads, listUncoveredCities } from "./service";
import { UncoveredCities } from "./UncoveredCities";

/** `/admin/leads`: everyone who filled in the interest form. */
export function LeadsView(props: AdminViewServerProps) {
  const params = props.searchParams ?? {};
  const filters = parseFilters(params);
  const page = parsePage(params);

  return (
    <AdminPage
      view={props}
      nav={[{ label: "Contactos" }]}
      path={`${paths.leads}${toSearchString(filters, { page: page > 1 ? page : undefined })}`}
    >
      {(user) => (
        <LeadsContent user={user} view={props} filters={filters} page={page} />
      )}
    </AdminPage>
  );
}

interface LeadsContentProps {
  user: User;
  view: AdminViewServerProps;
  filters: FilterValues;
  page: number;
}

async function LeadsContent({ user, view, filters, page }: LeadsContentProps) {
  const api = getAdminApi();
  const committees = await activeCommitteeCities(
    view.initPageResult.req.payload,
    user,
  );
  const [leads, uncovered] = await Promise.all([
    listLeads(api, filters, page),
    listUncoveredCities(api, committees.names),
  ]);
  const filtered = countActive(filters) > 0;
  const exportHref = `${paths.leadsExport}${toSearchString(filters)}`;

  return (
    <>
      <ViewHeader
        title="Contactos"
        actions={
          leads.ok && leads.data.total > 0 ? (
            <Button
              el="anchor"
              url={exportHref}
              buttonStyle="pill"
              size="small"
            >
              Exportar CSV
            </Button>
          ) : null
        }
      />
      <p className="iaeste-view__intro">
        Personas que han dejado sus datos en el formulario de interés. Solo las
        confirmadas reciben envíos. El CSV incluye los filtros aplicados.
      </p>

      <LeadFilters key={toSearchString(filters)} initial={filters} />

      {!leads.ok ? (
        <Notice type="error" title="No se han podido cargar los contactos">
          {leads.error.message}
        </Notice>
      ) : leads.data.items.length === 0 ? (
        <p className="iaeste-empty">
          {filtered
            ? "Ningún contacto coincide con estos filtros."
            : "Todavía no hay contactos. Aparecerán aquí cuando alguien rellene el formulario."}
        </p>
      ) : (
        <>
          <p className="iaeste-view__count">
            {formatNumber(leads.data.total)}{" "}
            {leads.data.total === 1 ? "contacto" : "contactos"}
            {filtered ? " con estos filtros" : ""}
          </p>
          <LeadsTable leads={leads.data.items} />
          <Pager
            page={leads.data.page}
            pageSize={LEADS_PAGE_SIZE}
            total={leads.data.total}
          />
        </>
      )}

      <UncoveredCities result={uncovered} committeeCount={committees.count} />
    </>
  );
}
