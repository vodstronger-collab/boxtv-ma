"use client";

import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { AmbientBackground } from "./AmbientBackground";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";

export function SiteShell({
  children,
  showFab = true,
}: {
  children: React.ReactNode;
  showFab?: boolean;
}) {
  return (
    <LanguageProvider>
      <AmbientBackground />
      <Header />
      <main>{children}</main>
      <Footer />
      {showFab ? <WhatsAppFab /> : null}
    </LanguageProvider>
  );
}
