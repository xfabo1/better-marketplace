"use client";

import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import { categories } from "@/constants/categories";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="flex-grow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-medium text-gray-900 sm:text-5xl">
            {t('find_anything')}
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            {t('buy_sell_easily')}
          </p>
        </div>

        <SearchBar />

        <nav aria-label={t('categories')}>
          <ul className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={category.href}
                  className="inline-flex min-h-11 items-center rounded-full bg-surface-muted px-4 font-medium hover:bg-primary hover:text-white"
                >
                  {t(category.id)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
