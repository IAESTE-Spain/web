import type { ReactNode } from "react";

interface ViewHeaderProps {
  title: string;
  /** Buttons next to the title, as on Payload's list views. */
  actions?: ReactNode;
}

/** The title row of a list view, in Payload's own `list-header` markup. */
export function ViewHeader({ title, actions }: ViewHeaderProps) {
  return (
    <header className="list-header">
      <div className="list-header__content">
        <div className="list-header__title-and-actions">
          <h1 className="list-header__title">{title}</h1>
          {actions ? (
            <div className="list-header__title-actions">{actions}</div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
