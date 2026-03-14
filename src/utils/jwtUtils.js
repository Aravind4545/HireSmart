import { jwtDecode } from 'jwt-decode';

/**
 * Decode a JWT token and return its payload.
 * @param {string} token
 * @returns {object|null}
 */
export function decodeToken(token) {
  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
}

/**
 * Check if a JWT token is expired.
 * @param {string} token
 * @returns {boolean}
 */
export function isTokenExpired(token) {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) return true;
  return decoded.exp * 1000 < Date.now();
}
