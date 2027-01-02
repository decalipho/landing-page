/**
 * Vercel Serverless Function: GET /api/health
 * Provides lightweight health status and public business identity metadata
 * useful for uptime monitoring and Meta Business verification checks.
 */
export default function handler(_req: Request): Response {
  const payload = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    brand: {
      legalName: 'DE CALIPHO LLP',
      marketingName: 'Calipho',
      gstin: '32AAYFD2113M1ZB',
      website: 'https://www.calipho.in',
      branches: ['Calicut', 'Nadapuram', 'Perinthalmanna'],
    },
  };

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
