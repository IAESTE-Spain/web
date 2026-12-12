import * as flags from "country-flag-icons/string/3x2";

export const dynamic = "force-static";
export const dynamicParams = false;

type FlagCode = keyof typeof flags;

const fileOf = (code: string) => `${code}.svg`;

export function generateStaticParams() {
  return Object.keys(flags).map((code) => ({ file: fileOf(code) }));
}

interface RouteContext {
  params: Promise<{ file: string }>;
}

/**
 * A country's flag at 3:2, e.g. `/flags/ES.svg`, for the phone's country
 * picker. One file per flag, so a list loads only the flags it shows.
 */
export async function GET(_request: Request, { params }: RouteContext) {
  const code = (await params).file.replace(/\.svg$/, "");
  if (!(code in flags)) return new Response(null, { status: 404 });
  return new Response(flags[code as FlagCode], {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
