import type { ReactNode } from "react";
import { Banner } from "@payloadcms/ui";

interface NoticeProps {
  type: "error" | "info" | "success" | "warning";
  title?: string;
  children: ReactNode;
}

/**
 * A Payload banner with an optional bold first line. Errors and warnings are
 * alerts, so a screen reader announces them when they appear.
 */
export function Notice({ type, title, children }: NoticeProps) {
  return (
    <Banner type={type} className="iaeste-notice">
      <span role={type === "error" || type === "warning" ? "alert" : undefined}>
        {title ? (
          <strong className="iaeste-notice__title">{title}</strong>
        ) : null}
        <span>{children}</span>
      </span>
    </Banner>
  );
}
