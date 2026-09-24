"use client";

import { RefreshRouteOnSave as PayloadRefreshRouteOnSave } from "@payloadcms/live-preview-react";

import { useRouter } from "@/i18n/navigation";

/**
 * In Draft Mode, re-renders the page when the editor saves (autosave runs
 * every two seconds), so the CMS live preview panel follows the typing.
 * `serverURL` is the CMS origin the admin posts its messages from.
 */
export function RefreshOnSave({ serverURL }: { serverURL: string }) {
  const router = useRouter();
  return (
    <PayloadRefreshRouteOnSave
      serverURL={serverURL}
      refresh={() => {
        router.refresh();
      }}
    />
  );
}
