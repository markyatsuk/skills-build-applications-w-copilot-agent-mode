const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();

export const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

export function resourceUrl(resource) {
  return `${apiBaseUrl}/api/${resource}/`;
}

function extractItems(payload) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== 'object') return [];
  if (Array.isArray(payload.data)) return payload.data;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload.results)) return payload.results;
  if (payload.data && typeof payload.data === 'object') return extractItems(payload.data);
  return [];
}

export async function fetchResource(resource, signal) {
  const response = await fetch(resourceUrl(resource), { signal });
  if (!response.ok) {
    throw new Error(`Unable to load ${resource} (${response.status})`);
  }
  return extractItems(await response.json());
}
