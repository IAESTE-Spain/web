import type { ContentSource, Locale, StaticPage } from "@/lib/content";

/**
 * The students page with the join texts after its own: life in a committee,
 * and what to do without one.
 */
export async function studentsPage(
  content: ContentSource,
  locale: Locale,
): Promise<StaticPage> {
  const [page, join] = await Promise.all([
    content.getStaticPage("students", locale),
    content.getStaticPage("get-involved", locale),
  ]);
  return { ...page, sections: [...page.sections, ...join.sections] };
}

/** The join texts' «life in a committee», which the home page also shows. */
export async function committeeLife(content: ContentSource, locale: Locale) {
  const join = await content.getStaticPage("get-involved", locale);
  return join.sections.find((section) => section.id === "volunteer");
}
