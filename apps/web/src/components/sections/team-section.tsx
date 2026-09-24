import type { TeamMember } from "@/lib/content";
import { initials, Photo } from "../media/photo";

/** The people behind IAESTE Spain, in the order set in the CMS. */
export function TeamSection({
  title,
  lead,
  members,
}: {
  title: string;
  lead?: string;
  members: TeamMember[];
}) {
  if (members.length === 0) return null;
  return (
    <section aria-labelledby="team-title">
      <div className="max-w-page px-gutter py-section mx-auto">
        <h2 id="team-title" className="type-display text-display-sm text-navy">
          {title}
        </h2>
        {lead ? (
          <p className="text-lead text-ink-soft mt-4 max-w-2xl">{lead}</p>
        ) : null}
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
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
      </div>
    </section>
  );
}
