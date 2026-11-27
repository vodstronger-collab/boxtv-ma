"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";

export function TrustBadge({ className = "" }: { className?: string }) {
  const { t } = useI18n();

  return (
    <div
      className={`inline-flex max-w-xl items-start gap-3 rounded-lg border border-[rgba(0,155,58,0.3)] bg-gradient-to-r from-[rgba(0,155,58,0.14)] to-transparent px-4 py-3 text-sm text-[#d4f5e0] ${className}`}
    >
      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#009b3a] to-[#006b2b] text-xs font-bold text-white">
        ✓
      </span>
      <span>{t.common.guarantee}</span>
    </div>
  );
}
