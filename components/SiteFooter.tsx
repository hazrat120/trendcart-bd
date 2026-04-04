import Link from "next/link";
import { mainNav } from "@/lib/navigation";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold text-zinc-900 dark:text-zinc-50">TrendCart BD</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Fashion & lifestyle, curated for Bangladesh.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {mainNav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-zinc-200/80 px-4 py-4 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        © {new Date().getFullYear()} TrendCart BD
      </div>
    </footer>
  );
}
