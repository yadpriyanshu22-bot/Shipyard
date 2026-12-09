
import type { Metadata } from "next";
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

export const metadata: Metadata = {
  title: "ShipYard | Product Catalog",
  description: "Explore our collection of stylish everyday products.",
};

export default function Home() {
  return (
    <main className="home">
      <header className="hero">
        <p className="hero-label">WELCOME TO SHIPYARD</p>

        <h1>
          Find your next
          <br />
          favorite thing.
        </h1>

        <p className="hero-description">
          Discover products designed for your everyday life.
          Simple, stylish, and made for you.
        </p>
      </header>

      <section className="catalog">
        <div className="catalog-heading">
          <div>
            <p className="section-label">OUR COLLECTION</p>
            <h2>Explore Products</h2>
          </div>

          <span>{products.length} Products</span>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index === 0}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
