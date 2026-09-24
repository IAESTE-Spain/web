/** @jsxRuntime automatic */
/** @jsxImportSource react */
import { Button, Section } from "@react-email/components";

import { button } from "../theme";

/** The one primary action in an email. */
export function CallToAction({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <Section style={{ margin: "8px 0 24px" }}>
      <Button href={href} style={button}>
        {children}
      </Button>
    </Section>
  );
}
