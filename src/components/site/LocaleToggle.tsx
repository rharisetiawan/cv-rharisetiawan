"use client";

import { useLocale } from "@/lib/i18n/LocaleProvider";

export function LocaleToggle() {
  const { locale, toggleLocale, t } = useLocale();

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t("locale.toggle")}
      className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-surface px-3 text-xs font-semibold uppercase tracking-wider text-foreground transition-all hover:bg-surface-hover"
    >
      <span
        className={
          locale === "id" ? "text-brand-blue" : "text-foreground-soft"
        }
      >
        ID
      </span>
      <span className="mx-1.5 text-foreground-soft">/</span>
      <span
        className={
          locale === "en" ? "text-brand-blue" : "text-foreground-soft"
        }
      >
        EN
      </span>
    </button>
  );
}
