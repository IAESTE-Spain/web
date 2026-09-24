import type { ReactNode } from "react";
import { Banner } from "@payloadcms/ui";

interface NoticeProps {
  type: "error" | "info" | "success" | "warning";
  title?: string;
  children: ReactNode;
}

/** A Payload banner with an optional bold first line. */
export function Notice({ type, title, children }: NoticeProps) {
  return (
    <Banner type={type} className="iaeste-notice">
      {title ? <strong className="iaeste-notice__title">{title}</strong> : null}
      <span>{children}</span>
    </Banner>
  );
}
