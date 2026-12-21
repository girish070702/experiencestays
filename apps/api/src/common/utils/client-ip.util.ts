import { Request } from 'express';

const PRIVATE_PROXY_REGEX =
  /^(::1|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::ffff:(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.))/;

/**
 * Extracts the client IP safely. Only trusts X-Forwarded-For when the immediate
 * peer socket address is a local or private reverse proxy (e.g., Nginx/Docker),
 * preventing external clients from spoofing X-Forwarded-For directly.
 */
export function extractTrustedClientIp(req: Request | any): string | null {
  const socketIp = (
    req?.socket?.remoteAddress ||
    req?.ip ||
    ''
  )
    .toString()
    .trim();

  if (socketIp && PRIVATE_PROXY_REGEX.test(socketIp)) {
    const forwarded = req?.headers?.['x-forwarded-for'];
    const rawForwarded = Array.isArray(forwarded)
      ? forwarded[forwarded.length - 1]
      : typeof forwarded === 'string'
        ? forwarded
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
            .pop()
        : undefined;
    if (rawForwarded) {
      return rawForwarded;
    }
  }

  return socketIp || null;
}
