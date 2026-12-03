export const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3045';

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('ginopas_admin_token');
}

/** Fetch wrapper that always attaches the admin Bearer token when present. */
export async function authFetch(input: string, init: RequestInit = {}) {
  const token = getAuthToken();
  const headers = new Headers(init.headers || {});
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (init.body && !headers.has('Content-Type') && !(init.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  const url = input.startsWith('http')
    ? input
    : `${API_BASE.replace(/\/$/, '')}/${input.replace(/^\//, '')}`;
  return fetch(url, { ...init, headers });
}
