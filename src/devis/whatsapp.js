// Numéro WhatsApp de l'agence, au format international sans « + » ni espaces (ex. '221771234567').
// Peut être remplacé par la variable VITE_WHATSAPP_NUMERO dans un fichier .env.
export const WHATSAPP_NUMERO = import.meta.env.VITE_WHATSAPP_NUMERO || '221781318176'

export function ouvrirWhatsApp(message = '') {
  if (!WHATSAPP_NUMERO) return
  const url = `https://wa.me/${WHATSAPP_NUMERO}${message ? `?text=${encodeURIComponent(message)}` : ''}`
  window.open(url, '_blank', 'noopener')
}

export function urlWhatsApp(message = '') {
  return `https://wa.me/${WHATSAPP_NUMERO}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}
