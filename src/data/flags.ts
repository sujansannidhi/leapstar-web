/**
 * Feature switches. A route behind a flag that is off returns "not found" and is
 * left out of the navigation and the sitemap.
 */
export const flags = {
  /** Books and podcasts picked for students. */
  library: true,
  /** Leapstar's own podcast. Turn on when the first episodes exist. */
  podcast: false,
  /** Loyalty streak: reward after five sessions. Data model and admin view only until this is on. */
  loyalty: false,
  /** Public photo gallery. Only photos with permissionGranted: true are ever shown. */
  gallery: true,
} as const;

export type FlagName = keyof typeof flags;
