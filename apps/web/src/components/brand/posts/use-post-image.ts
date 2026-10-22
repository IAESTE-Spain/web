import { useEffect, useState } from "react";

/** An image the user picked; `id` tells two picks of the same file apart. */
export interface PostUpload {
  file: File;
  id: number;
}

export interface PostImage {
  /** What the preview shows: the renderer's URL, or an object URL for an upload. */
  src: string | null;
  /** An upload's render is on its way; `src` is the previous one meanwhile. */
  pending: boolean;
  /** The renderer turned an upload down. */
  failed: boolean;
  /** `src` is an object URL, which only lives in this tab. */
  local: boolean;
}

/**
 * The preview for a renderer URL. Without uploads that is the URL itself.
 * With them, the URL's query goes to the renderer by POST along with the
 * images, keyed by their form field, since a file cannot travel in a query
 * string, and the PNG comes back as an object URL. Keep `files` stable
 * between renders (memoise it), as a new object sends the request again.
 */
export function usePostImage<Field extends string>(
  url: string | null,
  files: Partial<Record<Field, PostUpload>>,
): PostImage {
  const sent = Object.entries<PostUpload | undefined>(files).filter(
    (entry): entry is [string, PostUpload] => entry[1] !== undefined,
  );
  const key =
    url && sent.length > 0
      ? `${sent.map(([name, upload]) => `${name}:${String(upload.id)}`).join(" ")} ${url}`
      : null;
  const [result, setResult] = useState<{
    key: string;
    src: string | null;
  } | null>(null);

  useEffect(() => {
    if (!key || !url) return;
    const controller = new AbortController();
    const [path = "", query] = url.split("?");
    const body = new FormData();
    for (const [name, value] of new URLSearchParams(query)) {
      body.set(name, value);
    }
    for (const [name, upload] of Object.entries<PostUpload | undefined>(
      files,
    )) {
      if (upload) body.set(name, upload.file);
    }
    fetch(path, { method: "POST", body, signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.blob();
      })
      .then((blob) => {
        setResult({ key, src: URL.createObjectURL(blob) });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ key, src: null });
      });
    return () => {
      controller.abort();
    };
  }, [key, url, files]);

  // Frees each object URL once a newer one replaces it, and the last on unmount.
  const shown = result?.src;
  useEffect(
    () => () => {
      if (shown) URL.revokeObjectURL(shown);
    },
    [shown],
  );

  if (!key) return { src: url, pending: false, failed: false, local: false };
  const settled = result?.key === key;
  return {
    src: result?.src ?? null,
    pending: !settled,
    failed: settled && !result.src,
    local: true,
  };
}
