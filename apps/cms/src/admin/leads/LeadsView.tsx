import type { AdminViewServerProps } from "payload";
import { redirect } from "next/navigation";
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
import { committeeOptions, committeeSlugs, leadsCommittee } from "./committees";
import { LeadFilters } from "./LeadFilters";
import { LeadsTable } from "./LeadsTable";
import { MonthlyLeads } from "./MonthlyLeads";
import {
  LEADS_PAGE_SIZE,
  listLeads,
  listMonthlyLeads,
  listUncoveredUniversities,
} from "./service";
import { UncoveredUniversities } from "./UncoveredUniversities";

/**
 * `/admin/leads`: everyone who filled in the interest form. A committee
 * editor sees their committee's leads only, without the committee column,
 * the committee filter, the monthly counts or the expansion report.
 */
export function LeadsView(props: AdminViewServerProps) {
  const params = props.searchParams ?? {};
  const filters = parseFilters(params);
  const page = parsePage(params);

  return (
    <AdminPage
      view={props}
      permission="leads"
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
  const { payload } = view.initPageResult.req;
  const committee = await leadsCommittee(user, committeeSlugs(payload));
  const national = committee === null;
  const [leads, monthly, uncovered, committees] = await Promise.all([
    listLeads(api, filters, page, committee),
    national ? listMonthlyLeads(api) : null,
    national ? listUncoveredUniversities(api) : null,
    national ? committeeOptions(payload) : undefined,
  ]);
  if (leads.ok && leads.data.items.length === 0 && leads.data.total > 0) {
    // A page past the end, say after contacts were erased: go to the last.
    const last = Math.ceil(leads.data.total / LEADS_PAGE_SIZE);
    redirect(
      `${paths.leads}${toSearchString(filters, { page: last > 1 ? last : undefined })}`,
    );
  }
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
        {national
          ? "Personas que han rellenado un formulario de la web."
          : "Personas de las universidades de tu comité que han rellenado un formulario de la web."}{" "}
        Solo las confirmadas reciben envíos. El CSV incluye los filtros
        aplicados.
      </p>

      <LeadFilters
        key={toSearchString(filters)}
        initial={filters}
        committees={committees}
      />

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
          <LeadsTable leads={leads.data.items} committees={committees} />
          <Pager
            page={leads.data.page}
            pageSize={LEADS_PAGE_SIZE}
            total={leads.data.total}
          />
        </>
      )}

      {monthly ? <MonthlyLeads result={monthly} /> : null}
      {uncovered ? <UncoveredUniversities result={uncovered} /> : null}
    </>
  );
}
