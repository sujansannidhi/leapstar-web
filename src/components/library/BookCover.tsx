import Image from "next/image";
import type { Book } from "@/data/library";

/**
 * The book's real cover, as shown in the CONTI Pulse recommendation.
 * It lifts and tips slightly on hover. `mockup` covers are 3D product shots on
 * white, so they blend into light backgrounds instead of getting a shadow.
 */
export function BookCover({ book, className = "", sizes = "(min-width: 768px) 260px, 40vw" }: { book: Book; className?: string; sizes?: string }) {
  return (
    <div className={`group/book ${className}`}>
      <Image
        src={book.cover.src}
        alt={`Cover of ${book.title} by ${book.author}`}
        width={book.cover.width}
        height={book.cover.height}
        sizes={sizes}
        className={`h-auto w-full origin-bottom transition-transform duration-500 ease-out group-hover/book:-translate-y-2 group-hover/book:-rotate-2 motion-reduce:transition-none motion-reduce:group-hover/book:transform-none ${
          book.mockup ? "mix-blend-multiply" : "rounded-[3px] shadow-lift"
        }`}
      />
    </div>
  );
}
