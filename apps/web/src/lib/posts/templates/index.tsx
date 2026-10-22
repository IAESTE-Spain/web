import type { ReactElement } from "react";

import type { PostData, PostFrame, PostTemplate } from "../types";
import { AnnouncementTemplate } from "./announcement";
import { EventTemplate } from "./event";
import { ExperienceTemplate } from "./experience";
import { OfferTemplate } from "./offer";
import { TestimonialTemplate } from "./testimonial";

type TemplateComponent<T extends PostTemplate> = (props: {
  data: PostData[T];
  frame: PostFrame;
}) => ReactElement;

const templates: { [T in PostTemplate]: TemplateComponent<T> } = {
  experience: ExperienceTemplate,
  testimonial: TestimonialTemplate,
  offer: OfferTemplate,
  event: EventTemplate,
  announcement: AnnouncementTemplate,
};

/** The Satori element for a post; the caller sizes it with `POST_SIZES`. */
export function renderPost<T extends PostTemplate>(
  template: T,
  data: PostData[T],
  frame: PostFrame,
): ReactElement {
  const Template: TemplateComponent<T> = templates[template];
  return <Template data={data} frame={frame} />;
}
