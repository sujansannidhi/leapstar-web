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

export const gallery: GalleryPhoto[] = [
  { file: "abid-abedi-1.jpg", heldAt: "content-hold/photos/sessions/abid-abedi-1.jpg", alt: "Photo from Secret for Success, with Abid Abedi", session: "Secret for Success, with Abid Abedi", permissionGranted: false },
  { file: "abid-abedi-2.jpg", heldAt: "content-hold/photos/sessions/abid-abedi-2.jpg", alt: "Photo from Secret for Success, with Abid Abedi", session: "Secret for Success, with Abid Abedi", permissionGranted: false },
  { file: "abid-abedi-3.jpg", heldAt: "content-hold/photos/sessions/abid-abedi-3.jpg", alt: "Photo from Secret for Success, with Abid Abedi", session: "Secret for Success, with Abid Abedi", permissionGranted: false },
  { file: "abid-abedi-4.jpg", heldAt: "content-hold/photos/sessions/abid-abedi-4.jpg", alt: "Photo from Secret for Success, with Abid Abedi", session: "Secret for Success, with Abid Abedi", permissionGranted: false },
  { file: "andy-kumar-1.jpg", heldAt: "content-hold/photos/sessions/andy-kumar-1.jpg", alt: "Photo from Entrepreneurship, with Andy Kumar", session: "Entrepreneurship, with Andy Kumar", permissionGranted: false },
  { file: "andy-kumar-2.jpg", heldAt: "content-hold/photos/sessions/andy-kumar-2.jpg", alt: "Photo from Entrepreneurship, with Andy Kumar", session: "Entrepreneurship, with Andy Kumar", permissionGranted: false },
  { file: "andy-kumar-3.jpg", heldAt: "content-hold/photos/sessions/andy-kumar-3.jpg", alt: "Photo from Entrepreneurship, with Andy Kumar", session: "Entrepreneurship, with Andy Kumar", permissionGranted: false },
  { file: "andy-kumar-4.jpg", heldAt: "content-hold/photos/sessions/andy-kumar-4.jpg", alt: "Photo from Entrepreneurship, with Andy Kumar", session: "Entrepreneurship, with Andy Kumar", permissionGranted: false },
  { file: "andy-kumar-5.jpg", heldAt: "content-hold/photos/sessions/andy-kumar-5.jpg", alt: "Photo from Entrepreneurship, with Andy Kumar", session: "Entrepreneurship, with Andy Kumar", permissionGranted: false },
  { file: "christyl-johnson-1.jpg", heldAt: "content-hold/photos/sessions/christyl-johnson-1.jpg", alt: "Photo from Space & Innovation, with Dr. Christyl Johnson", session: "Space & Innovation, with Dr. Christyl Johnson", permissionGranted: false },
  { file: "christyl-johnson-2.jpg", heldAt: "content-hold/photos/sessions/christyl-johnson-2.jpg", alt: "Photo from Space & Innovation, with Dr. Christyl Johnson", session: "Space & Innovation, with Dr. Christyl Johnson", permissionGranted: false },
  { file: "das-nobel-1.jpg", heldAt: "content-hold/photos/sessions/das-nobel-1.jpg", alt: "Photo from Dream Big, with Das Nobel", session: "Dream Big, with Das Nobel", permissionGranted: false },
  { file: "das-nobel-2.jpg", heldAt: "content-hold/photos/sessions/das-nobel-2.jpg", alt: "Photo from Dream Big, with Das Nobel", session: "Dream Big, with Das Nobel", permissionGranted: false },
  { file: "das-nobel-3.jpg", heldAt: "content-hold/photos/sessions/das-nobel-3.jpg", alt: "Photo from Dream Big, with Das Nobel", session: "Dream Big, with Das Nobel", permissionGranted: false },
  { file: "das-nobel-4.jpg", heldAt: "content-hold/photos/sessions/das-nobel-4.jpg", alt: "Photo from Dream Big, with Das Nobel", session: "Dream Big, with Das Nobel", permissionGranted: false },
  { file: "david-shilson-1.jpg", heldAt: "content-hold/photos/sessions/david-shilson-1.jpg", alt: "Photo from Stress, Teamwork & Resilience, with Chief David Shilson", session: "Stress, Teamwork & Resilience, with Chief David Shilson", permissionGranted: false },
  { file: "david-shilson-2.jpg", heldAt: "content-hold/photos/sessions/david-shilson-2.jpg", alt: "Photo from Stress, Teamwork & Resilience, with Chief David Shilson", session: "Stress, Teamwork & Resilience, with Chief David Shilson", permissionGranted: false },
  { file: "kevin-haines-1.jpg", heldAt: "content-hold/photos/sessions/kevin-haines-1.jpg", alt: "Photo from Teamwork & Communication, with Battalion Chief Kevin Haines", session: "Teamwork & Communication, with Battalion Chief Kevin Haines", permissionGranted: false },
  { file: "kevin-haines-2.jpg", heldAt: "content-hold/photos/sessions/kevin-haines-2.jpg", alt: "Photo from Teamwork & Communication, with Battalion Chief Kevin Haines", session: "Teamwork & Communication, with Battalion Chief Kevin Haines", permissionGranted: false },
  { file: "meridan-zerner-1.jpg", heldAt: "content-hold/photos/sessions/meridan-zerner-1.jpg", alt: "Photo from Nourishing for Life, with Meridan Zerner", session: "Nourishing for Life, with Meridan Zerner", permissionGranted: false },
  { file: "meridan-zerner-2.jpg", heldAt: "content-hold/photos/sessions/meridan-zerner-2.jpg", alt: "Photo from Nourishing for Life, with Meridan Zerner", session: "Nourishing for Life, with Meridan Zerner", permissionGranted: false },
  { file: "rohan-kumar-1.jpg", heldAt: "content-hold/photos/sessions/rohan-kumar-1.jpg", alt: "Photo from The Entrepreneur Mindset, with Rohan Kumar", session: "The Entrepreneur Mindset, with Rohan Kumar", permissionGranted: false },
  { file: "saman-samii-1.jpg", heldAt: "content-hold/photos/sessions/saman-samii-1.jpg", alt: "Photo from Wealth Management at UBS, with Saman Samii", session: "Wealth Management at UBS, with Saman Samii", permissionGranted: false },
  { file: "saman-samii-2.jpg", heldAt: "content-hold/photos/sessions/saman-samii-2.jpg", alt: "Photo from Wealth Management at UBS, with Saman Samii", session: "Wealth Management at UBS, with Saman Samii", permissionGranted: false },
  { file: "saman-samii-3.jpg", heldAt: "content-hold/photos/sessions/saman-samii-3.jpg", alt: "Photo from Wealth Management at UBS, with Saman Samii", session: "Wealth Management at UBS, with Saman Samii", permissionGranted: false },
  { file: "ubs-trip-group.jpg", heldAt: "content-hold/photos/sessions/ubs-trip-group.jpg", alt: "Photo from UBS office visit", session: "UBS office visit", permissionGranted: false },
  { file: "ubs-trip-talk.jpg", heldAt: "content-hold/photos/sessions/ubs-trip-talk.jpg", alt: "Photo from UBS office visit", session: "UBS office visit", permissionGranted: false },
  { file: "att-stadium.jpg", heldAt: "content-hold/photos/programs/att-stadium.jpg", alt: "Photo from AT&T Stadium tour", session: "AT&T Stadium tour", permissionGranted: false },
  { file: "book-club.jpg", heldAt: "content-hold/photos/programs/book-club.jpg", alt: "Photo from Book Reading Club", session: "Book Reading Club", permissionGranted: false },
  { file: "mcdonalds.jpg", heldAt: "content-hold/photos/programs/mcdonalds.jpg", alt: "Photo from Inside McDonald's", session: "Inside McDonald's", permissionGranted: false },
  { file: "networking-club.jpg", heldAt: "content-hold/photos/programs/networking-club.jpg", alt: "Photo from Networking Club", session: "Networking Club", permissionGranted: false },
  { file: "ut-austin.jpg", heldAt: "content-hold/photos/programs/ut-austin.jpg", alt: "Photo from STEM Day at UT Austin", session: "STEM Day at UT Austin", permissionGranted: false },
];

export const publishedPhotos = gallery.filter((p) => p.permissionGranted).map((p) => ({ src: `/photos/gallery/${p.file}`, alt: p.alt, credit: p.session }));
