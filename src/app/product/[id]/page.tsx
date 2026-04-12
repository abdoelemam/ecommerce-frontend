export default async function ProductDetails({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1>Product Details</h1>
      <p>Details for product ID: {params.id}</p>
      <button type="button">Add to Cart</button>
    </div>
  );
}
