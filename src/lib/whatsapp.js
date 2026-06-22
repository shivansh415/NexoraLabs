const WHATSAPP_NUMBER = "916265581678";

const DEFAULT_MESSAGE = "Hi, I'm interested in working with Nexora Labs. Can you tell me more?";

export function buildWhatsAppLink(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export { WHATSAPP_NUMBER, DEFAULT_MESSAGE };
