import type { AdminViewServerProps } from "payload";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { DefaultTemplate } from "@payloadcms/next/templates";
import { Gutter, SetStepNav } from "@payloadcms/ui";

import type { User } from "../../payload-types";
import type { Permission } from "../auth";
import type { StepNavItem } from "@payloadcms/ui";
import { authorize } from "../auth";
import { paths } from "../paths";
import { Notice } from "./Notice";

import "../admin-views.css";

interface AdminPageProps {
  view: AdminViewServerProps;
  /** Who may open the page. Broadcasts are for national staff. */
  permission?: Permission;
  /** Breadcrumbs after the dashboard link. */
  nav: StepNavItem[];
  /** Where to come back to after signing in. */
  path: string;
  children: (user: User) => ReactNode;
}

/**
 * The frame every custom view renders in: Payload's own template (side
 * navigation, header, breadcrumbs), plus the access check. Custom views are
 * not protected by Payload, so a visitor without a session is sent to the
 * login page and a user without the right role gets a message instead of
 * the page.
 */
export function AdminPage({
  view,
  permission = "staff",
  nav,
  path,
  children,
}: AdminPageProps) {
  const { initPageResult, params, searchParams } = view;
  const { req, locale, permissions, visibleEntities } = initPageResult;
  const user = req.user?.collection === "users" ? req.user : null;
  if (!user) redirect(paths.login(path));
  const allowed = authorize(user, permission);

  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={locale}
      params={params}
      payload={req.payload}
      permissions={permissions}
      searchParams={searchParams}
      user={user}
      visibleEntities={visibleEntities}
    >
      <SetStepNav nav={nav} />
      <Gutter className="iaeste-view">
        {allowed.ok ? (
          children(user)
        ) : (
          <Notice type="error" title="Sin acceso">
            {allowed.error.message}
          </Notice>
        )}
      </Gutter>
    </DefaultTemplate>
  );
}
