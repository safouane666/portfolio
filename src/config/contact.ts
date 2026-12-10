// Contact settings shared by the WhatsApp buttons and the chat assistant.

/**
 * WhatsApp number in international format, digits only (no +, spaces or dashes),
 * e.g. '21612345678'. While it is 'PENDING', every WhatsApp button stays hidden.
 */
export const WHATSAPP_NUMBER: string = '21650508213';

export const WHATSAPP_MESSAGE =
  "Hi Safouane, I saw your portfolio and I'm interested in a website for my business.";

/** Returns the wa.me link, or null while the number is not configured. */
export function getWhatsAppUrl(message: string = WHATSAPP_MESSAGE): string | null {
  const digits = WHATSAPP_NUMBER.trim();
  if (!/^\d{8,15}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const CONTACT_EMAIL = 'safouaneregaieg8@gmail.com';

/** Cloudflare Pages Function that proxies the AI assistant (repo: D:\Work\portfolio-assistant). */
export const CHAT_ENDPOINT = 'https://safouane-assistant.pages.dev/api/chat';
