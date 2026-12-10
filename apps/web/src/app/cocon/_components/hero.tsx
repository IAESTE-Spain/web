import type { ComponentProps, ReactNode } from "react";

import { PageHero } from "@/components/sections/page-hero";
import { BadgeLoader } from "./badge/badge-loader";
import styles from "./hero.module.css";

/**
 * The page hero in CoCon navy, with its date in yellow and the colour band
 * under it. With `badge`, a 3D conference badge hangs over the photo on wide
 * screens.
 */
export function CoconHero({
  dateline,
  badge = false,
  ...props
}: Omit<ComponentProps<typeof PageHero>, "subtitle"> & {
  dateline?: ReactNode;
  badge?: boolean;
}) {
  return (
    <>
      <div className={styles.hero}>
        <PageHero
          {...props}
          subtitle={
            dateline ? (
              <span className={styles.dateline}>{dateline}</span>
            ) : undefined
          }
        />
        {badge ? (
          <BadgeLoader
            className={styles.badge}
            hitClassName={styles.badgeHit}
          />
        ) : null}
      </div>
      <div aria-hidden className={styles.palette} />
    </>
  );
}
