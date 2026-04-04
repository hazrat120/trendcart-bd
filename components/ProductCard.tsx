import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

function formatBdt(n: number) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(n);
}

export function ProductCard({ product }: { product: Product }) {
  const salePrice = Math.round(product.price * (1 - product.discount / 100));

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
    >
      <div className="relative aspect-[4/5] w-full bg-zinc-100 dark:bg-zinc-900">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition group-hover:scale-[1.02]"
        />
        {product.discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-semibold text-white">
            -{product.discount}%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          {product.brand}
        </p>
        <h2 className="line-clamp-2 text-base font-semibold text-zinc-900 dark:text-zinc-50">
          {product.name}
        </h2>
        <div className="mt-auto flex flex-wrap items-baseline gap-2 pt-2">
          <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
            {formatBdt(salePrice)}
          </span>
          {product.discount > 0 && (
            <span className="text-sm text-zinc-400 line-through">
              {formatBdt(product.price)}
            </span>
          )}
        </div>
        {!product.inStock && (
          <span className="text-xs font-medium text-red-600 dark:text-red-400">
            Out of stock
          </span>
        )}
      </div>
    </Link>
  );
}
