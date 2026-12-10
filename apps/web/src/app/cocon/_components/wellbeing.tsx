import {
  ChevronDownIcon,
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";

import type { ContactCard, ListSection, Media } from "@/lib/content";
import { Photo } from "@/components/media/photo";
import { Container } from "@/components/sections/container";
import { CoconHero } from "./hero";
import { Paragraphs } from "./paragraphs";

/**
 * The wellbeing page: the trust person first, with every way to reach them,
 * then each policy as a row that opens to its full text.
 */
export function CoconWellbeing({
  section,
  image,
}: {
  section: ListSection;
  image?: Media;
}) {
  return (
    <>
      <CoconHero
        title={section.heading}
        lead={section.intro}
        image={image}
        size="compact"
      />
      <Container className="py-section grid items-start gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        {section.contact ? <TrustPerson contact={section.contact} /> : null}
        <ul className="divide-ink/12 border-ink/12 divide-y border-y md:col-start-2">
          {section.items.map((item) => (
            <li key={item.title}>
              <details className="group">
                <summary className="text-ink flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {item.title}
                  <ChevronDownIcon
                    aria-hidden
                    className="text-ink-soft size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                {item.description ? (
                  <div className="flex max-w-prose flex-col gap-3 pb-6">
                    <Paragraphs
                      text={item.description}
                      className="text-ink-soft"
                    />
                  </div>
                ) : null}
              </details>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}

function TrustPerson({ contact }: { contact: ContactCard }) {
  const t = useTranslations("CoCon.trust");
  const phone = contact.phone?.replace(/[^\d+]/g, "");

  return (
    <section
      aria-labelledby="trust-person"
      className="on-night bg-night flex flex-col gap-5 rounded-lg p-6 text-white md:sticky md:top-[calc(var(--header-height)+2rem)] lg:p-8"
    >
      {contact.photo ? (
        <Photo
          image={contact.photo}
          sizes="(min-width: 768px) 30vw, 90vw"
          className="aspect-[4/5] max-w-56 rounded-md"
        />
      ) : null}
      <div>
        <h2 id="trust-person" className="type-display text-display-xs">
          {contact.title ?? contact.name}
        </h2>
        {contact.title ? (
          <p className="mt-2 text-lg font-semibold">{contact.name}</p>
        ) : null}
        {contact.role ? <p className="text-white/75">{contact.role}</p> : null}
      </div>
      {contact.description ? (
        <div className="flex flex-col gap-3">
          <Paragraphs text={contact.description} className="text-white/85" />
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2">
        {phone ? (
          <>
            <Button asChild size="sm" variant="outline">
              <a href={`tel:${phone}`}>
                <PhoneIcon aria-hidden />
                {t("call")}
                <span className="sr-only">: {contact.phone}</span>
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a
                href={`https://wa.me/${phone.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircleIcon aria-hidden />
                {t("whatsapp")}
              </a>
            </Button>
          </>
        ) : null}
        {contact.email ? (
          <Button asChild size="sm" variant="outline">
            <a href={`mailto:${contact.email}`}>
              <MailIcon aria-hidden />
              {t("email")}
              <span className="sr-only">: {contact.email}</span>
            </a>
          </Button>
        ) : null}
      </div>
    </section>
  );
}
