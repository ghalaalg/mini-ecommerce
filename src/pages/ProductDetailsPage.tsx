// specific fetching for prodect details  by the page params
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { style } from "../styles";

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
    return <p style={style.centered}>Loading...</p>;
  }

  if (error || !product) {
    return <p style={style.centered}>Something went wrong</p>;
  }

  return (
    <div style={style.detailsWrapper}>
      <Link to="/" style={style.backLink}>
        Back to Products
      </Link>
      <img src={product.image} alt={product.name} style={style.detailsImage} />
      <p style={style.detailsCategory}>{product.category}</p>

      <h1 style={style.detailsTitle}>{product.name}</h1>
      <p style={style.cardRating}>
        ⭐ {product.rating.stars} ({product.rating.count})
      </p>
      <p style={style.detailsPrice}>${(product.priceCents / 100).toFixed(2)}</p>
      <p style={style.detailsDescription}>{product.description}</p>
    </div>
  );
}

export default ProductDetailsPage;
