"use client";

import Link from "next/link";
import { useState } from "react";
import { categories } from "@/constants/categories";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const { t } = useLanguage();

  const toggleCategory = (categoryId: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (expandedCategory === categoryId) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(categoryId);
    }
  };

  return (
    <div className="h-full w-full flex-shrink-0 overflow-y-auto border-r border-border md:w-64">
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-bold">{t('categories')}</h2>
          <button 
            className="md:hidden text-gray-500 hover:text-gray-700"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>
        
        <div className={`space-y-0.5 ${isExpanded ? 'block' : 'hidden md:block'}`}>
          {categories && categories.map((category) => (
            category && (
              <div key={category.id || `category-${Math.random()}`} className="mb-0.5">
                <button
                  onClick={(e) => toggleCategory(category.id || '', e)}
                  className="w-full flex items-center justify-between min-h-11 px-3 text-base font-medium rounded-xl hover:bg-surface-muted"
                >
                  <span>{t(category.id)}</span>
                  <span className="text-gray-400">
                    {expandedCategory === category.id ? (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    ) : (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </span>
                </button>
                
                {expandedCategory === category.id && category.subcategories && (
                  <div className="ml-4 mt-1 pl-2 border-l border-gray-200">
                    {category.subcategories.map((subcategory) => (
                      subcategory && (
                        <Link
                          key={subcategory.id || `subcategory-${Math.random()}`}
                          href={subcategory.href}
                          className="flex min-h-10 items-center px-3 text-[15px] text-muted rounded-xl hover:text-foreground hover:bg-surface-muted"
                        >
                          {t(subcategory.id)}
                        </Link>
                      )
                    ))}
                  </div>
                )}
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
} 