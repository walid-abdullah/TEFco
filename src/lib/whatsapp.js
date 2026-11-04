const API_VERSION = process.env.WHATSAPP_API_VERSION || 'v23.0';

// Returns true only when Meta accepted the message. Accepted does not always mean delivered:
// plain text to someone who has not written in the last 24 hours is accepted, then dropped.
async function sendMessage(to, message) {
  if (!process.env.WHATSAPP_API_TOKEN || !process.env.WHATSAPP_PHONE_NUMBER_ID || !to) return false;
  try {
    const res = await fetch(`https://graph.facebook.com/${API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.WHATSAPP_API_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ messaging_product: 'whatsapp', recipient_type: 'individual', to, ...message }),
    });
    if (!res.ok) console.error('WhatsApp rejected message:', res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error('WhatsApp request failed:', error);
    return false;
  }
}

export function sendWhatsAppText(to, body) {
  return sendMessage(to, { type: 'text', text: { preview_url: false, body } });
}

// Meta refuses template values that are empty or contain line breaks, tabs or long runs of spaces.
const templateValue = ([value, maxLength = 80]) =>
  String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, maxLength) || 'N/A';

// An approved template reaches people outside the 24-hour window. Each value is [text, maxLength?].
export function sendWhatsAppTemplate(to, name, values, language = 'en') {
  return sendMessage(to, {
    type: 'template',
    template: {
      name,
      language: { code: language },
      components: [{
        type: 'body',
        parameters: values.map((value) => ({ type: 'text', text: templateValue(value) })),
      }],
    },
  });
}
