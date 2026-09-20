"use client";

import { whatsappUrl } from "@/lib/constants";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function WhatsAppFab() {
  const { t } = useI18n();

  return (
    <a
      href={whatsappUrl(t.common.waOrder)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#075E54] px-4 py-3 text-sm font-bold text-white shadow-[0_12px_40px_rgba(7,94,84,0.5)] transition hover:scale-[1.03] hover:bg-[#064e46]"
      aria-label={t.common.fabOrder}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M20.5 3.5A11 11 0 0 0 2.1 17.3L1 23l5.9-1.5A11 11 0 1 0 20.5 3.5zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-3.5.9.9-3.4-.2-.3A9 9 0 1 1 12 20.5zm5.2-6.7c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-1 1-1 2.4 1 2.8 1.2 3 .2.3 2 3.1c2.1 2.3 2.8 2.1 3.3 2.3.4.1.7.1 1-.1.3-.2 1.2-1.1 1.4-1.4.2-.3.2-.5.1-.6l-1.1-.5z" />
      </svg>
      {t.common.fabOrder}
    </a>
  );
}
