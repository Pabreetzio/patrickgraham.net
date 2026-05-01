export function withBase(path = '') {
  const configuredBase = import.meta.env.PUBLIC_LINK_BASE || import.meta.env.BASE_URL;
  const base = configuredBase.endsWith('/') ? configuredBase : `${configuredBase}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;

  return `${base}${normalizedPath}`;
}
