/**
 * Session photos for the gallery (/moments) and the home page strip.
 *
 * Every photo shows students, parents or speakers, so every photo starts hidden.
 * A photo is published only when BOTH are true:
 *   1. permissionGranted is true (everyone in it, or their parent, has agreed in writing), and
 *   2. the file has been copied from content-hold/photos/ into public/photos/gallery/.
 * Until then the file is not on the website at all, not even by direct link.
 *
 * TODO(content): collect permission, then flip the flag photo by photo. The photos that
 * are only in the WhatsApp groups can be added to this list the same way.
 */
export interface GalleryPhoto {
  /** File name inside public/photos/gallery/ once it is published. */
  file: string;
  /** Where the original is kept until permission arrives. */
  heldAt: string;
  /** What the photo is of. Never a student's name. */
  alt: string;
  session: string;
  permissionGranted: boolean;
}

export const gallery: GalleryPhoto[] = [];

export const publishedPhotos = gallery.filter((p) => p.permissionGranted).map((p) => ({ src: `/photos/gallery/${p.file}`, alt: p.alt, credit: p.session }));
