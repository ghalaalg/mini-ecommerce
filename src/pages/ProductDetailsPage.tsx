// specific fetching for prodect details  by the page params
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

type Product = {
  id: string;
  image: string;
  name: string;
  rating: { stars: number; count: number };
  priceCents: number;
  category: string;
  description: string;
};

function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    fetch(
      "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json",
    )
      .then((response) => response.json())
      .then((data: Product[]) => {
        const found = data.find((p) => p.id === id);
        if (found) {
          setProduct(found);
        } else {
          setError(true);
        }
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);
  if (loading) {
    return <p>Loading...</p>;
  }

  if (error || !product) {
    return <p>Something went wrong</p>;
  }

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "24px" }}>
      <Link to="/">Back to Products</Link>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", height: "300px", objectFit: "cover" }}
      />
      <h1>{product.name}</h1>
      <p>{product.category}</p>
      <p>
        ⭐ {product.rating.stars} ({product.rating.count})
      </p>
      <p>${(product.priceCents / 100).toFixed(2)}</p>
      <p>{product.description}</p>
    </div>
  );
}

export default ProductDetailsPage;
