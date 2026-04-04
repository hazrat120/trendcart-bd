import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getCategories, getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse all products on TrendCart BD.",
};

export default function ProductsPage() {
  const products = getProducts();
  const categories = getCategories();

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <nav className="text-sm text-zinc-500 dark:text-zinc-400">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-zinc-900 dark:text-zinc-50">Products</span>
          </nav>
          <h1 className="mt-4 text-3xl font-bold text-zinc-900 dark:text-zinc-50">All products</h1>
          <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
            {products.length} items across {categories.length} categories. Click a card to see
            sizes, colors, and description.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
