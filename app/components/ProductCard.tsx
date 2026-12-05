
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="product-card"
    >
      <div
        className="product-art"
        style={{ backgroundColor: product.accent }}
      >
        <span className="product-emoji">{product.emoji}</span>
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h2>{product.name}</h2>

        <p>{product.tagline}</p>

        <div className="product-bottom">
          <strong>${product.price}</strong>
          <span>View details →</span>
        </div>
      </div>
    </Link>
  );
}
