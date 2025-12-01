export const revalidate = 86400;

export async function GET() {
  const res = await fetch("https://dummyjson.com/products/categories");
  const categories = await res.json();
  return new Response(JSON.stringify(categories), {
    headers: { "Content-Type": "application/json" },
  });
}
