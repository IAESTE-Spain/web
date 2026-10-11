import type { AdminViewServerProps } from "payload";
import { redirect } from "next/navigation";
import { Button } from "@payloadcms/ui";

import { getAdminApi } from "../api/server";
import { AdminPage } from "../components/AdminPage";
import { Notice } from "../components/Notice";
import { Pager } from "../components/Pager";
import { ViewHeader } from "../components/ViewHeader";
import { parsePage } from "../filters";
import { paths } from "../paths";
import { BroadcastsTable } from "./BroadcastsTable";
import { BROADCASTS_PAGE_SIZE, listBroadcasts } from "./service";

/** `/admin/broadcasts`: every email sent to the contact list, and drafts. */
export function BroadcastsView(props: AdminViewServerProps) {
  const page = parsePage(props.searchParams ?? {});
  return (
    <AdminPage view={props} nav={[{ label: "Envíos" }]} path={paths.broadcasts}>
      {() => <BroadcastsContent page={page} />}
    </AdminPage>
  );
}

async function BroadcastsContent({ page }: { page: number }) {
  const result = await listBroadcasts(getAdminApi(), page);
  if (result.ok && result.data.items.length === 0 && result.data.total > 0) {
    // A page past the end, say after a draft was deleted: go to the last.
    const last = Math.ceil(result.data.total / BROADCASTS_PAGE_SIZE);
    redirect(last > 1 ? `${paths.broadcasts}?page=${last}` : paths.broadcasts);
  }

  return (
    <>
      <ViewHeader
        title="Envíos"
        actions={
          <Button
            el="link"
            url={paths.newBroadcast}
            buttonStyle="pill"
            size="small"
          >
            Crear nuevo
          </Button>
        }
      />
      <p className="iaeste-view__intro">
        Emails a los contactos confirmados. Prepara un borrador, revisa la vista
        previa, mándate una prueba y envíalo cuando esté listo.
      </p>

      {!result.ok ? (
        <Notice type="error" title="No se han podido cargar los envíos">
          {result.error.message}
        </Notice>
      ) : result.data.items.length === 0 ? (
        <p className="iaeste-empty">
          Todavía no hay envíos. Crea el primero con «Crear nuevo».
        </p>
      ) : (
        <>
          <BroadcastsTable items={result.data.items} />
          <Pager
            page={result.data.page}
            pageSize={BROADCASTS_PAGE_SIZE}
            total={result.data.total}
          />
        </>
      )}
    </>
  );
}
