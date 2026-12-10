// The number itself lives only in src/content/site.js (contact.whatsappNumber) and the Admin.
// It is used in links, never shown as text.
export function whatsappUrl(number, message) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
