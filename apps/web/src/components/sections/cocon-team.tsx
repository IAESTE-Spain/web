import type { Person } from "@/lib/content";
import { Photo } from "../media/photo";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function CoconTeamBody({ people }: { people: Person[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {people.map((person) => (
        <li key={person.name} className="border-blue border-t-2 pt-4">
          <article>
            <div className="bg-paper-deep relative aspect-[4/5] max-w-sm overflow-hidden rounded-lg">
              {person.photo ? (
                <Photo
                  image={person.photo}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 90vw"
                  className="h-full"
                />
              ) : (
                <span className="type-display text-navy text-display-sm absolute inset-0 grid place-items-center">
                  {initials(person.name)}
                </span>
              )}
            </div>
            <h3 className="text-ink mt-4 text-lg font-bold">
              {person.role ? `${person.name} · ${person.role}` : person.name}
            </h3>
            <div className="text-ink-soft mt-2 space-y-1">
              {person.email ? <p>{person.email}</p> : null}
              {person.phone ? <p>{person.phone}</p> : null}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
