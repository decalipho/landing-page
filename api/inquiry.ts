/**
 * Vercel Serverless Function: POST /api/inquiry
 * Handles customer consultation, device availability, and trade-in callback requests.
 * Zero hardcoded secrets: optionally forwards validated inquiries to a webhook
 * configured via process.env.INQUIRY_WEBHOOK_URL.
 */
interface InquiryPayload {
  name?: string;
  phone?: string;
  branch?: string;
  interest?: string;
  message?: string;
  website?: string; // honeypot
}

function jsonResponse(data: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let body: InquiryPayload;
  try {
    body = (await request.json()) as InquiryPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request payload.' }, 400);
  }

  // Silently accept honeypot submissions to deter automated spam
  if (body.website && body.website.trim().length > 0) {
    return jsonResponse({
      ok: true,
      message: 'Thank you! Your inquiry has been received.',
    });
  }

  const name = (body.name || '').trim();
  const phone = (body.phone || '').trim();
  const branch = (body.branch || 'Calicut (Flagship)').trim();
  const interest = (body.interest || 'General Inquiry').trim();
  const message = (body.message || '').trim().slice(0, 1200);

  if (name.length < 2 || name.length > 100) {
    return jsonResponse({ ok: false, error: 'Please enter a valid full name.' }, 400);
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    return jsonResponse(
      { ok: false, error: 'Please enter a valid phone or WhatsApp number.' },
      400
    );
  }

  const record = {
    source: 'calipho-landing',
    legalName: 'DE CALIPHO LLP',
    marketingName: 'Calipho',
    submittedAt: new Date().toISOString(),
    name,
    phone,
    branch,
    interest,
    message,
  };

  // Optional forwarding to Slack/CRM/Make/Zapier/WhatsApp webhook via Vercel env var
  const webhookUrl =
    typeof process !== 'undefined' ? process.env.INQUIRY_WEBHOOK_URL : undefined;

  if (webhookUrl) {
    try {
      const forwardRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
      if (!forwardRes.ok) {
        console.error('Webhook forwarding returned non-OK status:', forwardRes.status);
      }
    } catch (err) {
      console.error('Webhook forwarding error:', err);
    }
  } else {
    console.info('Calipho inquiry received:', record);
  }

  return jsonResponse({
    ok: true,
    message: `Thank you, ${name}. A specialist from our ${branch} boutique will contact you shortly.`,
  });
}

export function GET(): Response {
  return jsonResponse(
    { ok: false, error: 'Method not allowed. Use POST to submit an inquiry.' },
    405
  );
}
