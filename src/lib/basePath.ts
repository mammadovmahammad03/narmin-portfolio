/**
 * Path prefix the site is served under.
 *
 * On GitHub Pages without a custom domain the site lives at
 * `<user>.github.io/narmin-portfolio/`, so the deploy workflow sets this to
 * `/narmin-portfolio`. With a custom domain (and locally) it is empty.
 *
 * `next/link` and Next's own assets get the prefix automatically; plain
 * `<a href>` and `next/image` `src` values pointing into /public do not, so
 * they go through `withBasePath`.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}
