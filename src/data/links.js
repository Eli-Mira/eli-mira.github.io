/**
 * Guards data-driven links before they reach an anchor.
 *
 * Every link on the page comes from local data, but a value that is not a
 * plain web or mail address should be dropped rather than rendered as an
 * href, where a `javascript:` value would become script.
 */
const ALLOWED_PROTOCOLS = new Set(['http:', 'https:', 'mailto:']);

export function safeHref(href) {
  if (typeof href !== 'string') return null;
  let url;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  return ALLOWED_PROTOCOLS.has(url.protocol) ? href : null;
}
