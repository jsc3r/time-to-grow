import type { APIRoute } from 'astro';

export const prerender = false;

const headers = { 'Cache-Control': 'no-store' };

export const GET: APIRoute = async ({ url }) => {
  const code = url.searchParams.get('code');
  if (!code || !/^[0-9]{5}$/.test(code)) {
    return Response.json({ error: 'Enter a five-digit German postal code.' }, { status: 400, headers });
  }

  try {
    const response = await fetch(`https://api.zippopotam.us/de/${code}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });
    if (response.status === 404) return Response.json({ places: [] }, { headers });
    if (!response.ok) throw new Error(`Postal code provider returned HTTP ${response.status}.`);

    const data: { places?: Array<{ 'place name'?: unknown } | null> } = await response.json();
    if (!Array.isArray(data?.places)) throw new Error('Postal code provider returned an invalid response.');

    const places = [...new Set(data.places
      .map((place) => place?.['place name'])
      .filter((name): name is string => typeof name === 'string' && name.trim() !== '')
      .map((name) => name.trim()))];
    if (!places.length) throw new Error('Postal code provider did not return valid place names.');
    places.sort((first, second) => first.localeCompare(second, 'de'));
    return Response.json({ places }, { headers });
  } catch {
    return Response.json({ error: 'Postal code lookup is unavailable.' }, { status: 503, headers });
  }
};
