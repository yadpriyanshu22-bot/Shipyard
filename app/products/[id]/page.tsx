
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-page">
      <Link href="/" className="back-link">
        ← Back to products
      </Link>

      <article className="detail-card">
        <div
          className="detail-art"
          style={{ backgroundColor: product.accent }}
        >
          <span>{product.emoji}</span>
        </div>

        <div className="detail-info">
          <p className="product-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <p className="detail-tagline">
            {product.tagline}
          </p>

          <p>{product.description}</p>

          <strong className="detail-price">
            ${product.price}
          </strong>

          <h2>Specifications</h2>

          <ul>
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </article>
    </main>
  );
}
