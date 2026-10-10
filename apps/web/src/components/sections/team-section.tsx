import type { TeamMember } from "@/lib/content";
import { initials, Photo } from "../media/photo";
import { Section, SectionHeading } from "./section";

/** The people behind IAESTE Spain or a committee, in the order set in the CMS. */
export function TeamSection({
  title,
  lead,
  members,
  tone,
  headingId = "team-title",
}: {
  title: string;
  lead?: string;
  members: TeamMember[];
  tone?: "paper" | "paper-deep";
  headingId?: string;
}) {
  if (members.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={headingId}>
      <SectionHeading id={headingId} title={title} lead={lead} size="sm" />
      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {members.map((member) => (
          <li key={member.id}>
            <Photo
              image={member.photo}
              sizes="(min-width: 1024px) 18rem, (min-width: 768px) 30vw, 45vw"
              monogram={initials(member.name)}
              tone="paper"
              className="aspect-[4/5] rounded-lg"
            />
            <p className="text-ink mt-4 font-bold">
              {member.linkedin ? (
                <a
                  href={member.linkedin}
                  rel="noopener"
                  className="hover:text-blue-strong underline-offset-4 hover:underline"
                >
                  {member.name}
                </a>
              ) : (
                member.name
              )}
            </p>
            {member.role ? (
              <p className="text-ink-soft text-sm">{member.role}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
