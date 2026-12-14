import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  return (
    <main className="grid grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </main>
  );
}
