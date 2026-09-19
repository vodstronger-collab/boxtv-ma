"use client";

import { FormEvent, useState } from "react";
import { pricingPlans } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/constants";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function TrialForm() {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState(pricingPlans[1]?.id ?? "ultra");
  const [device, setDevice] = useState(t.form.devices[0]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const selected = t.pricing.plans[plan as keyof typeof t.pricing.plans];
    const message = [
      t.form.waPrefix,
      `${t.form.waName}: ${name || "—"}`,
      `${t.form.waPhone}: ${phone || "—"}`,
      `${t.form.waPlan}: ${selected?.name ?? plan}`,
      `${t.form.waDevice}: ${device}`,
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="commander" className="section scroll-mt-24 border-y border-[var(--border)]">
      <div className="container-page grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="section-title">{t.form.title}</h2>
          <p className="section-lead">{t.form.lead}</p>
        </div>
        <form onSubmit={onSubmit} className="panel space-y-4 p-6">
          <label className="block text-sm">
            <span className="mb-1.5 block text-[var(--text-muted)]">{t.form.name}</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-black/40 px-3 py-2.5 outline-none focus:border-red-400/50"
              placeholder={t.form.namePh}
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block text-[var(--text-muted)]">{t.form.phone}</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-black/40 px-3 py-2.5 outline-none focus:border-red-400/50"
              placeholder={t.form.phonePh}
              required
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block text-[var(--text-muted)]">{t.form.plan}</span>
            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-black/40 px-3 py-2.5 outline-none focus:border-red-400/50"
            >
              {pricingPlans.map((p) => (
                <option key={p.id} value={p.id}>
                  {t.pricing.plans[p.id as keyof typeof t.pricing.plans].name} — {p.price} dhs/an
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block text-[var(--text-muted)]">{t.form.device}</span>
            <select
              value={device}
              onChange={(e) => setDevice(e.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-black/40 px-3 py-2.5 outline-none focus:border-red-400/50"
            >
              {t.form.devices.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn btn-primary w-full">
            {t.form.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
