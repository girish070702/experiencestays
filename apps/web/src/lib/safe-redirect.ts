/**
 * Validates a post-authentication `redirect_url` query parameter against Open Redirect attacks.
 * Only permits same-origin relative paths starting with a single `/` (rejecting protocol-relative
 * `//...`, backslash `/\...`, and external scheme URLs such as `https://...` or `javascript:...`).
 */
export function getSafeRedirectUrl(
  rawUrl: string | null | undefined,
  fallback = '/explore',
): string {
  if (!rawUrl) {
    return fallback;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.startsWith('/\\')) {
    return fallback;
  }

  try {
    const parsed = new URL(trimmed, 'http://localhost');
    if (parsed.origin !== 'http://localhost') {
      return fallback;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}
