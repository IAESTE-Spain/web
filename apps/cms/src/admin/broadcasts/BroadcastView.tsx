import type { AdminViewServerProps, Payload } from "payload";

import { getAdminApi } from "../api/server";
import { AdminPage } from "../components/AdminPage";
import { Notice } from "../components/Notice";
import { emptyFilters, fromBroadcastFilters, parsePage } from "../filters";
import { committeeOptions } from "../leads/committees";
import { paths } from "../paths";
import { BroadcastEditor } from "./BroadcastEditor";
import { BroadcastReport } from "./BroadcastReport";
import { getBroadcast } from "./service";

function broadcastId(view: AdminViewServerProps): string {
  const segments = view.params?.segments;
  const list = Array.isArray(segments) ? segments : [];
  return list[1] ?? "new";
}

/**
 * `/admin/broadcasts/new` and `/admin/broadcasts/:id`. A draft opens in the
 * editor; anything already sent (or being sent) opens its report.
 */
export function BroadcastView(props: AdminViewServerProps) {
  const id = broadcastId(props);
  const isNew = id === "new";
  const recipientsPage = parsePage(props.searchParams ?? {});
  const { payload } = props.initPageResult.req;

  return (
    <AdminPage
      view={props}
      nav={[
        { label: "Envíos", url: paths.broadcasts },
        { label: isNew ? "Nuevo envío" : "Envío" },
      ]}
      path={isNew ? paths.newBroadcast : paths.broadcast(id)}
    >
      {(user) =>
        isNew ? (
          <NewBroadcast payload={payload} userEmail={user.email} />
        ) : (
          <ExistingBroadcast
            id={id}
            userEmail={user.email}
            recipientsPage={recipientsPage}
            payload={payload}
          />
        )
      }
    </AdminPage>
  );
}

async function NewBroadcast({
  payload,
  userEmail,
}: {
  payload: Payload;
  userEmail: string;
}) {
  return (
    <BroadcastEditor
      initial={{ subject: "", body: "", filters: emptyFilters }}
      userEmail={userEmail}
      committees={await committeeOptions(payload)}
    />
  );
}

interface ExistingBroadcastProps {
  id: string;
  userEmail: string;
  recipientsPage: number;
  payload: Payload;
}

async function ExistingBroadcast({
  id,
  userEmail,
  recipientsPage,
  payload,
}: ExistingBroadcastProps) {
  const [result, committees] = await Promise.all([
    getBroadcast(getAdminApi(), id),
    committeeOptions(payload),
  ]);
  if (!result.ok) {
    return (
      <Notice
        type="error"
        title={
          result.error.code === "not_found"
            ? "Este envío no existe"
            : "No se ha podido cargar el envío"
        }
      >
        {result.error.code === "not_found"
          ? "Puede que se haya borrado el borrador. Vuelve a la lista de envíos."
          : result.error.message}
      </Notice>
    );
  }

  const broadcast = result.data;
  if (broadcast.status === "draft") {
    return (
      <BroadcastEditor
        key={broadcast.updatedAt}
        initial={{
          id: broadcast.id,
          subject: broadcast.subject,
          body: broadcast.body,
          filters: fromBroadcastFilters(broadcast.filters),
        }}
        userEmail={userEmail}
        committees={committees}
      />
    );
  }
  return <BroadcastReport broadcast={broadcast} page={recipientsPage} />;
}
