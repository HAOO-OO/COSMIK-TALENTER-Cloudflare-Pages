const maxBodyBytes = 128 * 1024;
const emailPattern = /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)*$/i;
const formFields = ['name', 'email', 'phone', 'message', 'company', 'website'];

function reply(status, error) {
  return Response.json(error ? { ok: false, error } : { ok: true }, {
    status, headers: { Allow: 'POST, OPTIONS', 'Cache-Control': 'no-store' }
  });
}

export async function onRequest({ request, env }) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { Allow: 'POST, OPTIONS' } });
  if (request.method !== 'POST') return reply(405, 'method_not_allowed');
  const type = request.headers.get('Content-Type') || '';
  if (type.split(';')[0].trim().toLowerCase() !== 'application/json') return reply(415, 'unsupported_media_type');
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403, 'origin_not_allowed');
  if (!request.body) return reply(400, 'invalid_json');
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let textBody = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > maxBodyBytes) {
      await reader.cancel();
      return reply(413, 'payload_too_large');
    }
    textBody += decoder.decode(value, { stream: true });
  }
  textBody += decoder.decode();
  let fields;
  try {
    fields = JSON.parse(textBody);
  } catch {
    return reply(400, 'invalid_json');
  }
  if (!fields || typeof fields !== 'object' || Array.isArray(fields)
      || formFields.some(key => fields[key] !== undefined && typeof fields[key] !== 'string')) {
    return reply(400, 'invalid_fields');
  }
  const { name, email, phone, message, company, website } = Object.fromEntries(
    formFields.map(key => [key, (fields[key] ?? '').trim()])
  );
  if (!name || !message || website || email.length > 254 || !emailPattern.test(email)) {
    return reply(400, 'invalid_fields');
  }

  const apiKey = env.RESEND_API_KEY?.trim();
  const from = env.CONTACT_FROM_EMAIL?.trim();
  const to = env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !from || !to) return reply(503, 'not_configured');

  const text = [`Name: ${name}`, `Email: ${email}`];
  if (company) text.push(`Company: ${company}`);
  if (phone) text.push(`Phone: ${phone}`);
  text.push('', message);
  try {
    const delivery = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: 'Portfolio contact inquiry', text: text.join('\n') }),
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    });
    const receipt = await delivery.json();
    if (!delivery.ok || !receipt?.id) return reply(502, 'delivery_failed');
  } catch {
    return reply(502, 'delivery_failed');
  }
  console.info('contact.delivery.accepted');
  return reply(200);
}
