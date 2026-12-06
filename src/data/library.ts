/**
 * The Library: books and podcasts for students and families.
 * BOOKS are real: each one is a weekly "Book Recommendation" from The CONTI Pulse,
 * the LinkedIn newsletter of Carlos Vaz, founder and CEO of CONTI Capital
 * (read on LinkedIn, 2026-11-29). Add new weeks at the top.
 * CONTENT-NEEDED: the PODCASTS are still sample picks. Replace them with the team's
 * real list, then set `podcastsSample` to false to remove the "Sample picks" chip.
 */
export const podcastsSample = true;

export const bookSponsor = { name: "CONTI Capital", logo: "/logos/conti-capital.png", picker: "Carlos Vaz", pickerRole: "founder and CEO of CONTI Capital", source: "The CONTI Pulse" };

export type Shelf = "Mindset" | "Money" | "Building things" | "Science & space" | "People skills" | "Leadership";

export interface Book {
  id: string;
  title: string;
  author: string;
  shelf: Shelf;
  /** Carlos Vaz's take from his post, paraphrased (his exact words are at `url`). */
  take: string;
  /** The week it was recommended in The CONTI Pulse. */
  week: string;
  /** His full recommendation on LinkedIn. */
  url: string;
  /** The cover as shown in his post, in /public/books. */
  cover: { src: string; width: number; height: number };
  /** True when the cover image is a 3D product shot on white rather than a flat cover. */
  mockup?: boolean;
}

const pulse = (slug: string) => `https://www.linkedin.com/pulse/${slug}/`;

export const books: Book[] = [
  { id: "seven-primal-questions", title: "The Seven Primal Questions", author: "Mike Foster", shelf: "Mindset", week: "November 27, 2026",
    take: "A practical look at the one question that drives how each of us reacts and leads. Carlos recommends it to anyone who wants to understand why they react the way they do.",
    url: pulse("book-recommendation-november-27-2026-seven-primal-questions-vaz-6n2wc"), cover: { src: "/books/seven-primal-questions.jpg", width: 520, height: 694 } },
  { id: "made-in-america", title: "Sam Walton: Made in America", author: "Sam Walton with John Huey", shelf: "Building things", week: "November 20, 2026",
    take: "Sam Walton's own story of going from a small-town variety store to building Walmart. Carlos calls it an incredible journey.",
    url: pulse("book-recommendation-november-20-2026-sam-walton-made-carlos-vaz-rv8vc"), cover: { src: "/books/made-in-america.jpg", width: 398, height: 606 } },
  { id: "the-knot", title: "The Knot", author: "Seth Godin", shelf: "Mindset", week: "November 13, 2026",
    take: "A short read on telling the problems we can solve from the situations we have to accept. Carlos also recommends anything else Seth Godin has written.",
    url: pulse("book-recommendation-november-13-2026-knot-seth-godin-carlos-vaz-b8mvc"), cover: { src: "/books/the-knot.jpg", width: 415, height: 606 } },
  { id: "principle-driven-leader", title: "Becoming a Principle-Driven Leader", author: "Charles Koch and Chase Koch", shelf: "Leadership", week: "November 6, 2026",
    take: "Charles Koch credits 41 principles tested over more than sixty years. The idea that stayed with Carlos: past success is no reason to stop reinventing.",
    url: pulse("book-recommendation-november-6-2026-becoming-leader-carlos-vaz-xyqic"), cover: { src: "/books/principle-driven-leader.jpg", width: 410, height: 650 }, mockup: true },
  { id: "five-types-of-wealth", title: "The 5 Types of Wealth", author: "Sahil Bloom", shelf: "Money", week: "October 30, 2026",
    take: "A friend's math showed Sahil Bloom he might see his parents only fifteen more times, so he moved across the country to be near them. Carlos's lesson: the future means little if you miss the present.",
    url: pulse("book-recommendation-october-30-2026-5-types-wealth-sahil-carlos-vaz-ntifc"), cover: { src: "/books/five-types-of-wealth.jpg", width: 424, height: 619 } },
  { id: "way-of-the-shepherd", title: "The Way of the Shepherd", author: "Kevin Leman and William Pentak", shelf: "Leadership", week: "October 23, 2026",
    take: "Seven secrets for leading people one at a time, drawn from Psalm 23 and a shepherd's field. The hardest, Carlos says: someone always pays for leadership, either the leader or the people.",
    url: pulse("book-recommendation-october-23-2026-way-shepherd-kevin-carlos-vaz-gfs6c"), cover: { src: "/books/way-of-the-shepherd.jpg", width: 447, height: 620 } },
  { id: "learned-excellence", title: "Learned Excellence", author: "Eric Potterat and Alan Eagle", shelf: "Mindset", week: "October 17, 2026",
    take: "Carlos met Eric Potterat at the National Medal of Honor Museum. The book makes a point he believes: excellence is learned, and anyone can learn it.",
    url: pulse("book-recommendation-october-17-2026-learned-excellence-carlos-vaz-wuy1c"), cover: { src: "/books/learned-excellence.jpg", width: 423, height: 619 } },
  { id: "perennial-seller", title: "Perennial Seller", author: "Ryan Holiday", shelf: "Building things", week: "October 9, 2026",
    take: "Work lasts when the making comes first, the maker does the marketing, and the audience is one you can reach yourself.",
    url: pulse("book-recommendation-october-9-2026-perennial-seller-carlos-vaz-hvdwc"), cover: { src: "/books/perennial-seller.jpg", width: 425, height: 620 } },
  { id: "be-a-people-person", title: "Be a People Person", author: "John C. Maxwell", shelf: "People skills", week: "October 2, 2026",
    take: "Written in 1989 and built on the Golden Rule: treat people the way you want to be treated. Carlos says a lot has changed since then, but the values are timeless.",
    url: pulse("book-recommendation-october-2-2026-people-person-john-carlos-vaz-rcz1f"), cover: { src: "/books/be-a-people-person.jpg", width: 443, height: 620 } },
];

export interface Podcast {
  id: string;
  name: string;
  by: string;
  topic: Shelf;
  why: string;
  tone: "blue" | "teal" | "green" | "navy";
}

export const podcasts: Podcast[] = [
  { id: "hibt", name: "How I Built This", by: "Guy Raz", topic: "Building things", why: "Founders tell the story of how their companies started.", tone: "blue" },
  { id: "planet-money", name: "Planet Money", by: "NPR", topic: "Money", why: "How the economy works, one short story at a time.", tone: "green" },
  { id: "million-bazillion", name: "Million Bazillion", by: "Marketplace", topic: "Money", why: "Money questions answered for kids and their families.", tone: "teal" },
  { id: "short-wave", name: "Short Wave", by: "NPR", topic: "Science & space", why: "New science explained in about fifteen minutes.", tone: "navy" },
  { id: "startalk", name: "StarTalk Radio", by: "Neil deGrasse Tyson", topic: "Science & space", why: "Space and science, with an astrophysicist and guests.", tone: "blue" },
  { id: "hidden-brain", name: "Hidden Brain", by: "Shankar Vedantam", topic: "Mindset", why: "Why people think and act the way they do.", tone: "teal" },
];

/** Search links, so no storefront is endorsed and no link can go stale. */
export const findBook = (b: Book) => `https://search.worldcat.org/search?q=${encodeURIComponent(`${b.title} ${b.author}`)}`;
export const findPodcast = (p: Podcast) => `https://podcasts.apple.com/us/search?term=${encodeURIComponent(p.name)}`;
