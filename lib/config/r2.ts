/**
 * Cloudflare R2 Storage Configuration & URL Resolver
 *
 * Provides a centralized delivery URL resolver for all portfolio, highlight,
 * and project videos streamed directly from Cloudflare R2 / Custom CDN domain.
 *
 * Constraints:
 * - Read-only streaming client side (Browser -> Cloudflare R2 / CDN)
 * - Zero secrets / credentials exposed in client-side code
 */

export const R2_PUBLIC_URL = (
  process.env.NEXT_PUBLIC_R2_PUBLIC_URL ||
  process.env.NEXT_PUBLIC_R2_VIDEO_URL ||
  ""
).replace(/\/+$/, "");

/**
 * Resolves a video path to its public Cloudflare R2 delivery URL.
 * - Absolute URLs (starting with http:// or https://) remain unchanged.
 * - Relative paths are prefixed with NEXT_PUBLIC_R2_PUBLIC_URL when configured.
 * - If NEXT_PUBLIC_R2_PUBLIC_URL is not defined, returns normalized relative path.
 */
export function getR2VideoUrl(path?: string): string {
  if (!path) return "";

  // If already absolute URL, return directly
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  if (R2_PUBLIC_URL) {
    return `${R2_PUBLIC_URL}${normalizedPath}`;
  }

  return normalizedPath;
}
