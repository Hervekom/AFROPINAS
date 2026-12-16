// The built-in photos exist as WebP (about ten times lighter) and as JPEG.
// Entries saved before the switch still name the JPEG: they get the WebP.
const LOCAL_JPEG = /^(\/src\/assets\/images\/[\w-]+)\.jpe?g$/;

export function preferWebp<T>(value: T): T {
  if (typeof value === 'string') {
    return value.replace(LOCAL_JPEG, '$1.webp') as T;
  }
  if (Array.isArray(value)) return value.map(preferWebp) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, preferWebp(item)]),
    ) as T;
  }
  return value;
}
