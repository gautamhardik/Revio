// The site and the API share an origin, except when the site is served by
// `python -m http.server 3000` and the API by uvicorn on port 8000 (see README).
const local = ['localhost', '127.0.0.1'].includes(location.hostname) && location.port === '3000';
const BASE = local ? `http://${location.hostname}:8000` : '';
const TIMEOUT_MS = 30000;

export async function callApi(path, body) {
  const response = await fetch(`${BASE}/api/v1${path}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    ...(body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  });
  if (!response.ok) throw Object.assign(new Error(`${path} answered with status ${response.status}`), { status: response.status });
  return response.json();
}

export function explainFailure(error) {
  if (error.status === 429) return 'Too many requests. Please wait a few minutes and try again.';
  if (error.status >= 400 && error.status < 500) return 'The scoring service did not accept this input.';
  return 'The scoring service could not be reached.';
}
