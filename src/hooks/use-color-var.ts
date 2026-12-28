import { useUnstableNativeVariable } from "nativewind";

// TypeScript picks the web type of the hook here (no arguments), but on a
// native platform it takes a variable name and returns its value.
const useNativeColorVar = useUnstableNativeVariable as unknown as (
  name: string,
) => unknown;

/**
 * Resolves a color token from global.css (for example "--color-ink") to a real
 * color string. Use it for props that cannot take a className, such as the
 * `color` prop of an SVG icon. It follows the dark mode preference.
 */
export const useColorVar = (name: `--color-${string}`): string => {
  const value = useNativeColorVar(name);
  return typeof value === "string" ? value : "transparent";
};
