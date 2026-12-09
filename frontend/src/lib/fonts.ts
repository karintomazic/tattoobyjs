import { Merriweather } from "next/font/google";

/**
 * The heading font. Defined once here and imported where it's needed:
 * every call to Merriweather() would set up the font again.
 */
export const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
});
