import { style, categoryColors } from "../styles";

type Product = {
  id: string;
  image: string;
  name: string;
  priceCents: number;
  category: string;
};

function ProductCard({ product }: { product: Product }) {
  const categoryColor = categoryColors[product.category] || "#6b7280";

  return (
    <div style={style.card} className="product-card">
      <div style={style.cardImageWrap}>
        <img src={product.image} alt={product.name} style={style.cardImage} />
      </div>
      <p style={{ ...style.cardCategory, color: categoryColor }}>
        {product.category}
      </p>
      <h3 style={style.cardTitle}>{product.name}</h3>
      <p style={style.cardPrice}>${(product.priceCents / 100).toFixed(2)}</p>
    </div>
  );
}

export default ProductCard;
