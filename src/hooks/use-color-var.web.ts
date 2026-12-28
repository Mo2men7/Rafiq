/**
 * Web version of useColorVar. Returns a CSS variable reference, which the
 * browser resolves in SVG props. The native hook is not supported on web.
 */
export const useColorVar = (name: `--color-${string}`): string => `var(${name})`;
