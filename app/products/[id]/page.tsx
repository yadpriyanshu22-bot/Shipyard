
import { Suspense } from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

const Reviews = dynamic(
  () => import("../../components/Reviews"),
  {
    loading: () => <p>Loading reviews...</p>,
  }
);

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | ShipYard",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

export default function ProductPage({
  params,
}: ProductPageProps) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({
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
          <Image
            src={`/Shipyard${product.image}`}
            alt={product.name}
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            style={{ objectFit: "contain" }}
          />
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

      <Reviews productName={product.name} />
    </main>
  );
}
