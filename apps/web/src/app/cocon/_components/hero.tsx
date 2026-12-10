import type { ComponentProps } from "react";

import { PageHero } from "@/components/sections/page-hero";
import styles from "./hero.module.css";

/** The page hero in CoCon navy, with its date in yellow and the colour band under it. */
export function CoconHero({
  dateline,
  ...props
}: Omit<ComponentProps<typeof PageHero>, "subtitle"> & { dateline?: string }) {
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
      </div>
      <div aria-hidden className={styles.palette} />
    </>
  );
}
