import type { EventPost, PostFrame } from "../types";
import { PostCanvas, Statement } from "./frame";

const TITLE_SIZES: [number, number][] = [
  [20, 100],
  [32, 86],
  [52, 72],
  [80, 60],
  [Infinity, 52],
];

export function EventTemplate({
  data,
  frame,
}: {
  data: EventPost;
  frame: PostFrame;
}) {
  return (
    <PostCanvas frame={frame} label={data.label} backdrop={data.backdrop}>
      <Statement
        headline={data.title}
        italic={[data.date, data.time].filter(Boolean).join(" · ") || undefined}
        sizes={TITLE_SIZES}
        lead={[data.place, data.where].filter(Boolean).map((line, index) => (
          <div key={index} style={{ display: "flex" }}>
            {line}
          </div>
        ))}
      />
    </PostCanvas>
  );
}
