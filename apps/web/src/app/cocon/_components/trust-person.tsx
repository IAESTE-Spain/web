import { MailIcon, MessageCircleIcon, PhoneIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type { ContactCard } from "@/lib/content";
import { Photo } from "@/components/media/photo";
import { Paragraphs } from "./paragraphs";
import { TrustPersonInfo } from "./trust-person-info";

/**
 * The trust person's card, with a button for each way to reach them. What
 * they are for opens from the info button beside the title.
 */
export function TrustPerson({
  contact,
  heading: Heading = "h2",
  className,
}: {
  contact: ContactCard;
  heading?: "h2" | "h3";
  className?: string;
}) {
  const t = useTranslations("CoCon.trust");
  const phone = contact.phone?.replace(/[^\d+]/g, "");

  return (
    <section
      aria-labelledby="trust-person"
      className={cn(
        "on-night bg-night grid gap-x-4 gap-y-5 rounded-lg p-6 text-white lg:p-8",
        contact.photo && "grid-cols-[6rem_minmax(0,1fr)] sm:grid-cols-1",
        className,
      )}
    >
      {/* On phones the title heads the card and the photo sits beside the name, as on the team cards; from sm the photo leads. */}
      <div className="col-span-full flex items-center gap-2">
        <Heading id="trust-person" className="type-display text-display-xs">
          {contact.title ?? contact.name}
        </Heading>
        {contact.description ? (
          <TrustPersonInfo label={t("about")}>
            <Paragraphs text={contact.description} />
          </TrustPersonInfo>
        ) : null}
      </div>
      {contact.photo ? (
        <Photo
          image={contact.photo}
          sizes="(min-width: 768px) 30vw, (min-width: 640px) 14rem, 6rem"
          className="aspect-[4/5] w-full max-w-56 rounded-md sm:order-first"
        />
      ) : null}
      {contact.title || contact.role ? (
        <div className={contact.photo ? "self-center sm:-mt-3" : "-mt-3"}>
          {contact.title ? (
            <p className="text-lg font-semibold">{contact.name}</p>
          ) : null}
          {contact.role ? (
            <p className="text-white/75">{contact.role}</p>
          ) : null}
        </div>
      ) : null}
      <div className="col-span-full flex flex-wrap gap-2">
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
