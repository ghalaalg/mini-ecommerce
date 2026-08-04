type Product = {
  id: string;
  image: string;
  name: string;
  rating: { stars: number; count: number };
  priceCents: number;
  category: string;
};

function ProductCard({ product }: { product: Product }) {
  return (
    <div
      style={{ border: "1px solid #eee", padding: "12px", borderRadius: "8px" }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      />
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <p>
        ⭐ {product.rating.stars} ({product.rating.count})
      </p>
      <p>${(product.priceCents / 100).toFixed(2)}</p>
    </div>
  );
}

export default ProductCard;
