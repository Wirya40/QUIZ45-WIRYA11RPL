export async function GET(req, { params }) {
  const { id } = params;

  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await res.json();

    return Response.json(data); // single product
  } catch (error) {
    return Response.json({ error: "Failed to fetch book" }, { status: 500 });
  }
}
