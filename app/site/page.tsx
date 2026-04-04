import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About TrendCart BD and how to use this demo storefront.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <div className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <nav className="text-sm text-zinc-500 dark:text-zinc-400">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-900 dark:text-zinc-50">About</span>
        </nav>

        <h1 className="mt-6 text-3xl font-bold text-zinc-900 dark:text-zinc-50">About TrendCart BD</h1>
        <p className="mt-4 text-zinc-600 leading-relaxed dark:text-zinc-400">
          এটি একটি ডেমো স্টোরফ্রন্ট: হোম থেকে ফিচার্ড পণ্য, <strong>Products</strong> পেজে সম্পূর্ণ
          ক্যাটালগ, এবং প্রতিটি কার্ড <strong>ডিটেইল পেজে</strong> লিংক করা। ডাটা{" "}
          <code className="rounded bg-zinc-200 px-1.5 py-0.5 text-sm dark:bg-zinc-800">data/products.json</code>{" "}
          থেকে আসে; টাইপগুলো <code className="rounded bg-zinc-200 px-1.5 py-0.5 text-sm dark:bg-zinc-800">lib/types.ts</code> এ আছে।
        </p>

        <ul className="mt-8 list-inside list-disc space-y-2 text-zinc-700 dark:text-zinc-300">
          <li>
            <Link href="/" className="font-medium text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400">
              Home
            </Link>
            — ল্যান্ডিং ও ফিচার্ড আইটেম।
          </li>
          <li>
            <Link
              href="/products"
              className="font-medium text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
            >
              Products
            </Link>
            — সব পণ্যের গ্রিড।
          </li>
          <li>যেকোনো কার্ড ক্লিক করলে সেই পণ্যের ডিটেইল URL খুলবে।</li>
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="inline-flex rounded-xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Browse products
          </Link>
          <Link
            href="/"
            className="inline-flex rounded-xl border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
