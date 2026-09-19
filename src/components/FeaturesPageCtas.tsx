"use client";

import Link from "next/link";
import { whatsappUrl } from "@/lib/constants";
import { PATHS } from "@/lib/routes";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function FeaturesPageCtas() {
  const { t } = useI18n();

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={whatsappUrl(t.common.waInfo)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary"
      >
        {t.common.whatsapp}
      </a>
      <Link href={PATHS.abonnement} className="btn btn-secondary">
        {t.common.seePricing}
      </Link>
    </div>
  );
}
