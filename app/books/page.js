import BooksClient from "./BooksClient";

async function fetchBooks() {
  const res = await fetch("http://localhost:3000/api/books", {
    cache: "no-store",
  });

  return res.json();
}

export default async function BooksPage() {
  const books = await fetchBooks();
  return <BooksClient initialBooks={books} />;
}
