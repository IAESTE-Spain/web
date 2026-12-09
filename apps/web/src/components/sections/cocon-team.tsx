import Image from "next/image";

import type { ListSection } from "@/lib/content";

interface CoconTeamMember {
  name: string;
  role: string;
  phone: string;
  email: string;
  image?: string;
}

const TEAM_PHOTOS: Record<string, string> = {
  "lucía wenhua torres": "/images/lucia.jpeg",
  "alba casorrán": "/images/alba_casorran.jpg",
  "vaëa tesan": "/images/vaea.jpeg",
};

const MEMBER_LINE =
  /^-\s*(?<role>.+?)\s+·\s+(?<name>.+?)\s+\((?<phone>\+[^·]+?)\s+·\s+(?<email>[^)]+)\)$/;

function parseMembers(section: Pick<ListSection, "items">): CoconTeamMember[] {
  return section.items.flatMap((item) => {
    const description = item.description ?? "";
    return description.split("\n").flatMap((line) => {
      const match = MEMBER_LINE.exec(line.trim());
      if (!match?.groups) return [];
      const { email, name, phone, role } = match.groups;
      if (!email || !name || !phone || !role) return [];
      const cleanName = name.trim();
      return [
        {
          name: cleanName,
          role: role.trim(),
          phone: phone.trim(),
          email: email.trim(),
          image: TEAM_PHOTOS[cleanName.toLocaleLowerCase()],
        },
      ];
    });
  });
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function CoconTeamBody({
  section,
}: {
  section: Pick<ListSection, "items">;
}) {
  const members = parseMembers(section);
  if (members.length === 0) return null;

  return (
    <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {members.map((member) => (
        <li key={member.name} className="border-blue border-t-2 pt-4">
          <article>
            <div className="bg-paper-deep relative aspect-[4/5] max-w-sm overflow-hidden rounded-lg">
              {member.image ? (
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 90vw"
                  className="object-cover"
                />
              ) : (
                <span className="type-display text-navy text-display-sm absolute inset-0 grid place-items-center">
                  {initials(member.name)}
                </span>
              )}
            </div>
            <h3 className="text-ink mt-4 text-lg font-bold">
              {member.name} · {member.role}
            </h3>
            <div className="text-ink-soft mt-2 space-y-1">
              <p>{member.email}</p>
              <p>{member.phone}</p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
