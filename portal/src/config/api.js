export const API_BASE_URL = "https://yancarz-be.azurewebsites.net";

/**
 * Builds an absolute API URL from a path like "/api/..."
 * Ensures we never rely on dev proxy behavior in production.
 */
export function apiUrl(path) {
  if (!path) return API_BASE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalized}`;
}

