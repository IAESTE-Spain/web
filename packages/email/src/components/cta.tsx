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
    <Section style={{ margin: "12px 0 28px" }}>
      <Button href={href} style={button}>
        {children}&nbsp;<span aria-hidden="true">→</span>
      </Button>
    </Section>
  );
}
