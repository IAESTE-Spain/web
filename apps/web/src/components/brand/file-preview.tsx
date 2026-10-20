"use client";

import { useRef, useState } from "react";
import { DownloadIcon, Maximize2Icon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@iaeste/ui/lib/utils";

import type { BrandFile } from "@/lib/content";

/**
 * A file card's preview. An image file opens at full size in a dialog, so
 * it can be looked at closely before downloading; other files only show
 * their preview.
 */
export function FilePreview({
  file,
  fit,
}: {
  file: BrandFile;
  fit: "cover" | "contain";
}) {
  const t = useTranslations("Brand.files");
  const dialog = useRef<HTMLDialogElement>(null);
  // The full file loads only once someone asks for it.
  const [opened, setOpened] = useState(false);
  const expandable = Boolean(file.width && file.height);

  const preview = (
    <>
      {/* A plain img: the previews are already small webp files. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={file.preview ?? file.url}
        alt=""
        loading="lazy"
        className={cn(
          fit === "cover"
            ? "size-full object-cover"
            : "shadow-soft max-h-full max-w-full rounded-sm object-contain",
        )}
      />
    </>
  );
  const frame = cn(
    "bg-paper-deep aspect-[3/2] w-full overflow-hidden",
    fit === "contain" &&
      "grid grid-rows-[minmax(0,1fr)] place-items-center p-5",
  );

  if (!expandable) return <div className={frame}>{preview}</div>;

  return (
    <>
      <button
        type="button"
        aria-label={t("expand", { title: file.title })}
        onClick={() => {
          setOpened(true);
          dialog.current?.showModal();
        }}
        className={cn(
          frame,
          "group/preview focus-visible:outline-blue relative z-10 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2",
        )}
      >
        {preview}
        <span
          aria-hidden
          className="bg-night/70 absolute top-3 right-3 grid size-9 place-items-center rounded-full text-white transition-transform duration-300 ease-(--ease-out-expo) group-hover/preview:scale-110"
        >
          <Maximize2Icon className="size-4" />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={file.title}
        // A click on the backdrop lands on the dialog itself.
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="backdrop:bg-night/85 m-auto max-h-none max-w-none bg-transparent p-4 backdrop:backdrop-blur-[2px]"
      >
        <figure className="flex flex-col items-center gap-3">
          {opened ? (
            // eslint-disable-next-line @next/next/no-img-element -- the original file, at its own size
            <img
              src={file.url}
              alt=""
              width={file.width}
              height={file.height}
              className="h-auto max-h-[calc(100svh-7rem)] w-auto max-w-[calc(100vw-2rem)] rounded-sm object-contain"
            />
          ) : null}
          <figcaption className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-white">
            <span className="font-semibold">{file.title}</span>
            <a
              href={file.url}
              download={file.filename}
              data-track="brand-file"
              data-track-file={file.filename}
              className="text-sky inline-flex items-center gap-1.5 text-sm font-bold hover:text-white"
            >
              <DownloadIcon aria-hidden className="size-4" />
              {t("download")}
            </a>
          </figcaption>
        </figure>
        <button
          type="button"
          aria-label={t("close")}
          onClick={() => dialog.current?.close()}
          className="bg-night/70 hover:bg-night fixed top-4 right-4 grid size-11 place-items-center rounded-full text-white"
        >
          <XIcon aria-hidden className="size-5" />
        </button>
      </dialog>
    </>
  );
}
