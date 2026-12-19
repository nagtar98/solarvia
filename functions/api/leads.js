const MAX_BODY_BYTES = 4096;
const allowedPropertyTypes = new Set(['chalet', 'adosado', 'nave']);

function jsonResponse(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  });
}

async function readLimitedBody(request) {
  if (!request.body) return null;

  const reader = request.body.getReader();
  const chunks = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(body);
  } catch {
    return null;
  }
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) {
    return jsonResponse({ error: 'Origen no permitido.' }, 403);
  }

  const contentType = request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') {
    return jsonResponse({ error: 'Se requiere contenido JSON.' }, 415);
  }

  const contentLength = Number(request.headers.get('Content-Length'));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'La solicitud supera el tamaño permitido.' }, 413);
  }

  const rawBody = await readLimitedBody(request);
  if (rawBody === null) {
    return jsonResponse({ error: 'La solicitud supera el tamaño permitido o no es UTF-8 válido.' }, 413);
  }

  let payload;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: 'El contenido JSON no es válido.' }, 400);
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return jsonResponse({ error: 'Los datos enviados no son válidos.' }, 400);
  }

  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const emailIsValid = email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const billIsValid =
    Number.isInteger(payload.monthlyBill) &&
    payload.monthlyBill >= 50 &&
    payload.monthlyBill <= 400 &&
    payload.monthlyBill % 10 === 0;

  if (!emailIsValid || !billIsValid || !allowedPropertyTypes.has(payload.propertyType)) {
    return jsonResponse({ error: 'Revisa el correo y los datos de consumo.' }, 400);
  }

  if (!env.LEAD_WEBHOOK_URL) {
    return jsonResponse({ error: 'El destino del formulario aún no está configurado.' }, 503);
  }

  let webhookUrl;
  try {
    webhookUrl = new URL(env.LEAD_WEBHOOK_URL);
  } catch {
    return jsonResponse({ error: 'La configuración del destino no es válida.' }, 503);
  }

  if (webhookUrl.protocol !== 'https:' || webhookUrl.username || webhookUrl.password) {
    return jsonResponse({ error: 'El destino debe ser una URL HTTPS válida.' }, 503);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  let webhookResponse;

  try {
    webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        monthlyBill: payload.monthlyBill,
        propertyType: payload.propertyType,
      }),
      signal: controller.signal,
      redirect: 'error',
    });
  } catch {
    return jsonResponse({ error: 'No se pudo entregar la solicitud.' }, 502);
  } finally {
    clearTimeout(timeout);
  }

  if (!webhookResponse.ok) {
    return jsonResponse({ error: 'El destino rechazó la solicitud.' }, 502);
  }

  return jsonResponse({ accepted: true }, 200);
}
