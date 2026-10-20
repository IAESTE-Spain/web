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
 * The preview for a renderer URL. Without an upload that is the URL itself.
 * With one, the URL's query goes to the renderer by POST along with the
 * image, since a file cannot travel in a query string, and the PNG comes
 * back as an object URL.
 */
export function usePostImage(
  url: string | null,
  upload: PostUpload | null,
): PostImage {
  const key = url && upload ? `${String(upload.id)} ${url}` : null;
  const [result, setResult] = useState<{
    key: string;
    src: string | null;
  } | null>(null);

  useEffect(() => {
    if (!key || !url || !upload) return;
    const controller = new AbortController();
    const [path = "", query] = url.split("?");
    const body = new FormData();
    for (const [name, value] of new URLSearchParams(query)) {
      body.set(name, value);
    }
    body.set("image", upload.file);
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
  }, [key, url, upload]);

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
