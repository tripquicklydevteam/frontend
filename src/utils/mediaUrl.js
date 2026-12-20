import { env } from '@/config/env';

// Uploads come back with the API server's own host. When VITE_MEDIA_BASE_URL is set,
// load them from there instead. Works for single URLs and for srcset strings.
export function mediaUrl(value, baseUrl = env.mediaBaseUrl) {
  if (!value) return undefined;
  if (!baseUrl) return value;
  return value.replace(
    /(^|,\s*)(?:https?:\/\/[^/\s,]+)?(?=\/uploads\/)/g,
    (_, separator) => separator + baseUrl.replace(/\/+$/, ''),
  );
}
