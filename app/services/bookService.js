export async function getBook(id) {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const res = await fetch(`${base}/api/books/${id}`, { cache: "no-store" });
  return res.json();
}
