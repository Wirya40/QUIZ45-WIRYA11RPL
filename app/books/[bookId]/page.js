import BookDetailClient from "./BookDetailClient";

export const dynamic = "force-dynamic";

async function getBook(bookId) {
  const res = await fetch(`https://dummyjson.com/products/${bookId}`);

  if (!res.ok) return null;

  return res.json();
}

export default async function BookDetailPage({ params }) {
  // ⭐ FIX: unwrap params Promise
  const resolvedParams = await params;
  const bookId = resolvedParams.bookId;

  if (!bookId) {
    console.error("❌ PARAMS MISSING");
    return <div>Invalid Book ID</div>;
  }

  const book = await getBook(bookId);

  if (!book) return <div>Book not found</div>;

  return <BookDetailClient book={book} />;
}
