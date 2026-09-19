"use client";

import { whatsappUrl } from "@/lib/constants";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function GuidePageAssist() {
  const { t } = useI18n();

  return (
    <div className="panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[var(--text-muted)]">{t.pages.guide.help}</p>
      <a
        href={whatsappUrl(t.common.waSupport)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary"
      >
        {t.pages.guide.assist}
      </a>
    </div>
  );
}
