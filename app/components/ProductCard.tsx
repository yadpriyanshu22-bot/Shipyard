
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <div className="product-art">
        <Image
          src={`/Shipyard${product.image}`}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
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
