import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("HomePage");

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-6 px-6 py-24">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        {t("title")}
      </h1>
      <p className="text-muted-foreground text-lg">{t("lead")}</p>
      <p className="text-sm">{t("notice")}</p>
    </main>
  );
}
