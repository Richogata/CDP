const DEFAULT_WHATSAPP_NUMBER = "22893236428";

export function getWhatsAppNumber() {
  return process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER;
}

export function buildWhatsAppLink(message: string, number?: string) {
  const to = (number || getWhatsAppNumber()).replace(/[^\d]/g, "");
  const text = encodeURIComponent(message);
  return `https://wa.me/${to}?text=${text}`;
}

