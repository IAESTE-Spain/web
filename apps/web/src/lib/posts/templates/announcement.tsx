import type { AnnouncementPost, PostFrame } from "../types";
import { PostCanvas, Statement } from "./frame";

const HEADLINE_SIZES: [number, number][] = [
  [20, 100],
  [32, 88],
  [50, 74],
  [Infinity, 62],
];

/** A post typed from scratch: IAESTE's own statement layout as it is. */
export function AnnouncementTemplate({
  data,
  frame,
}: {
  data: AnnouncementPost;
  frame: PostFrame;
}) {
  return (
    <PostCanvas frame={frame} backdrop={data.backdrop}>
      <Statement
        headline={data.headline}
        italic={data.italic}
        sizes={HEADLINE_SIZES}
        lead={data.lead}
        chip={data.chip}
      />
    </PostCanvas>
  );
}
