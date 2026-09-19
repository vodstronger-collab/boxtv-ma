"use client";

import { whatsappReviews } from "@/lib/whatsapp-reviews";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { DiamondIcon } from "@/components/layout/Logo";

export function WhatsAppReviews() {
  const { t } = useI18n();
  const loop = [...whatsappReviews, ...whatsappReviews];

  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="panel overflow-hidden rounded-2xl p-3 shadow-[0_20px_50px_rgba(17,17,17,0.12)]">
        <div className="rounded-xl bg-[#0a0a0c] p-4 text-white ring-1 ring-white/10">
          <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-3">
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-black ring-1 ring-white/20">
              <DiamondIcon size={22} />
            </span>
            <div>
              <p className="font-semibold">{t.common.supportName}</p>
              <p className="text-xs text-zinc-400">{t.common.online}</p>
            </div>
          </div>
          <div className="h-80 overflow-hidden">
            <div className="chat-track space-y-4">
              {loop.map((chat, i) => (
                <div key={`${chat.name}-${i}`} className="space-y-2">
                  <p className="text-[10px] uppercase tracking-wide text-white/45">
                    {chat.name} · {chat.time}
                  </p>
                  {chat.messages.map((msg, j) => (
                    <div
                      key={`${msg}-${j}`}
                      className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm ${
                        j % 2 === 0
                          ? "bg-white/10 text-white"
                          : "ml-auto bg-gradient-to-r from-zinc-200 to-white text-black"
                      }`}
                    >
                      {msg}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
