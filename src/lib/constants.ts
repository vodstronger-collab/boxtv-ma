export const SITE_NAME = "Boxtv.ma";
export const SITE_DOMAIN = "boxtv.ma";
export const SITE_URL = "https://boxtv.ma";
export const WHATSAPP_NUMBER = "212664140211";
export const WHATSAPP_DISPLAY = "+212 664-140211";
export const CONTACT_EMAIL = "support@boxtv.ma";

export const GUARANTEE_TEXT =
  "Satisfait ou remboursé sous 45 jours — serveurs garantis durant toute la période de l'abonnement";

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
