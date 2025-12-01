export async function GET() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=0"); 

    const data = await res.json();

    return Response.json(data.products); // array of books/products
  } catch (error) {
    return Response.json({ error: "Failed to fetch books" }, { status: 500 });
  }
}
