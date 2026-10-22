import type { ExperiencePost, PostFrame } from "../types";
import { ExperiencePortrait } from "./experience-portrait";
import { PostCanvas, Statement } from "./frame";

const NAME_SIZES: [number, number][] = [
  [16, 104],
  [24, 92],
  [36, 76],
  [Infinity, 64],
];

export function ExperienceTemplate({
  data,
  frame,
}: {
  data: ExperiencePost;
  frame: PostFrame;
}) {
  if (data.layout === "portrait")
    return <ExperiencePortrait data={data} frame={frame} />;
  const lead = [data.role, data.committee].filter((line): line is string =>
    Boolean(line),
  );
  return (
    <PostCanvas frame={frame} label={data.label} backdrop={data.backdrop}>
      <Statement
        headline={data.name}
        italic={data.place}
        sizes={NAME_SIZES}
        lead={
          lead.length > 0
            ? lead.map((line, index) => (
                <div key={index} style={{ display: "flex" }}>
                  {line}
                </div>
              ))
            : undefined
        }
        chip={data.organisation}
      />
    </PostCanvas>
  );
}
