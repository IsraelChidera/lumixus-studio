// High-resolution captures of each project's live site, used by the homepage
// showcase and the case-study pages. Regenerate with:
//   npm run capture:screens
// (see scripts/capture-screens.mjs). Projects missing here fall back to their
// `image` in projects.ts.
export type ProjectScreens = { desktop?: string; mobile?: string };

export const screens: Record<string, ProjectScreens> = {
  "clwcf": { desktop: "/work/clwcf.jpg", mobile: "/work/clwcf-mobile.jpg" },
  "najec-fmcg": { desktop: "/work/najec-fmcg.jpg", mobile: "/work/najec-fmcg-mobile.jpg" },
  "werunam": { desktop: "/work/werunam.jpg", mobile: "/work/werunam-mobile.jpg" },
  "scris-enterprise": { desktop: "/work/scris-enterprise.jpg", mobile: "/work/scris-enterprise-mobile.jpg" },
  "chris-global": { desktop: "/work/chris-global.jpg", mobile: "/work/chris-global-mobile.jpg" },
};
