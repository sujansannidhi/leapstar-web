/**
 * Everything this website stores in a visitor's browser, and every outside service
 * a page contacts. The Cookie Policy page is generated from this list, so the
 * policy cannot drift from the code: add a row here whenever one is added.
 *
 * As built today the site sets no cookies, loads no analytics, no advertising
 * pixels and no embedded video, and serves its fonts from its own address.
 */
export const browserStorage: { name: string; kind: "Local storage" | "Session storage" | "Cookie"; purpose: string; lasts: string }[] = [
  { name: "leapstar-portal-v1", kind: "Local storage", purpose: "Keeps you signed in and holds your dashboard details on this device while the sign-in service is in preview.", lasts: "Until you sign out or clear your browser data" },
  { name: "ls-intro-seen", kind: "Session storage", purpose: "Remembers that the opening star animation has played, so it does not play again.", lasts: "Until you close the tab" },
];

/** Outside services a page contacts while loading. Empty today. */
export const thirdParties: { name: string; purpose: string; data: string }[] = [];
