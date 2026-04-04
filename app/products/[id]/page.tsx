import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById, getProducts } from "@/lib/products";

type Props = {
  params: Promise<{ id: string }>;
};

function formatBdt(n: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(n);
}

export async function generateStaticParams() {
  return getProducts().map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const numId = Number(id);
  if (!Number.isFinite(numId)) notFound();

  const product = getProductById(numId);
  if (!product) notFound();

  const salePrice = Math.round(product.price * (1 - product.discount / 100));

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <nav className="text-sm text-zinc-500 dark:text-zinc-400">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="hover:underline">
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="text-zinc-900 dark:text-zinc-50">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl flex-1 gap-10 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-medium uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
            {product.brand}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-zinc-50">{product.name}</h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            {product.category}
            {" · "}
            <span className="text-amber-600 dark:text-amber-400">★ {product.rating}</span>
          </p>

          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              {formatBdt(salePrice)}
            </span>
            {product.discount > 0 && (
              <span className="text-lg text-zinc-400 line-through">{formatBdt(product.price)}</span>
            )}
          </div>

          <p
            className={`mt-4 text-sm font-medium ${
              product.inStock
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {product.inStock ? "In stock" : "Out of stock"}
          </p>

          <div className="mt-8 space-y-4 border-t border-zinc-200 pt-8 dark:border-zinc-800">
            <div>
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Sizes</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <li
                    key={String(s)}
                    className="rounded-lg border border-zinc-200 px-3 py-1 text-sm dark:border-zinc-700"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Colors</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <li
                    key={c}
                    className="rounded-lg border border-zinc-200 px-3 py-1 text-sm dark:border-zinc-700"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Description</h2>
              <p className="mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400">
                {product.description}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex rounded-xl border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              ← Back to products
            </Link>
            <Link
              href="/"
              className="inline-flex rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
