"use client";

import dynamic from "next/dynamic";

import { useRouter } from "@/i18n/navigation";

// Loaded on demand: this only renders in Draft Mode, so visitors never
// download the live preview client.
const PayloadRefreshRouteOnSave = dynamic(
  () =>
    import("@payloadcms/live-preview-react").then(
      (module) => module.RefreshRouteOnSave,
    ),
  { ssr: false },
);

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
