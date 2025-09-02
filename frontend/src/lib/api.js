// src/lib/api.js
const ROOT = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001').replace(/\/$/, '');
const V1_PREFIX = (import.meta.env.VITE_API_PREFIX || '/api/v1').replace(/^\/?/, '/').replace(/\/$/, '');
const V1 = `${ROOT}${V1_PREFIX}`;

// ---- helper genérico ----
async function fetchJSON(url, init = {}) {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(init.headers || {}) },
    ...init,
  });

  const ct = res.headers.get('content-type') || '';
  let data = null;
  if (ct.includes('application/json')) {
    try { data = await res.json(); } catch { /* ignore */ }
  }

  if (!res.ok) {
    const message = data?.error || data?.message || `HTTP ${res.status}`;
    throw new Error(message);
  }
  return data;
}

// ---- auth (root, no /api/v1) ----
export async function signIn({ email, password }) {
  return fetchJSON(`${ROOT}/users/sign_in`, {
    method: 'POST',
    body: JSON.stringify({ user: { email, password } }),
  });
}

export async function signOut() {
  await fetchJSON(`${ROOT}/users/sign_out`, { method: 'DELETE' });
  return { status: 'logged_out' };
}

// ---- endpoints de la entrega 1.2 (sí usan /api/v1) ----
export const getTrips = () => fetchJSON(`${V1}/trips`);

export const getTripLocations = (tripId) =>
  fetchJSON(`${V1}/trips/${encodeURIComponent(tripId)}/trip_locations`);

export const getPostsForTripLocation = (tripLocationId) =>
  fetchJSON(`${V1}/trip_locations/${encodeURIComponent(tripLocationId)}/posts`);
