"use client";

import { whatsappUrl } from "@/lib/constants";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function Support() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container-page panel overflow-hidden p-8 md:p-10">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <h2 className="section-title">{t.support.title}</h2>
            <p className="section-lead !mb-6">{t.support.lead}</p>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              {t.support.perks.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-zinc-300">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="text-center md:text-right">
            <a
              href={whatsappUrl(t.common.waSupport)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {t.common.contactWhatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
