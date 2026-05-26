// components/layout/Breadcrumbs.tsx
// Renders visible breadcrumb nav + embedded BreadcrumbList JSON-LD.
// Both are needed: visible nav for UX, JSON-LD for search engine rich results.

import Link from 'next/link';
import { TbChevronRight } from 'react-icons/tb';

export interface BreadcrumbItem {
  label: string;
  href?: string; // omit for the current (last) item
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  baseUrl?: string;
}

export function Breadcrumbs({
  items,
  baseUrl = 'https://workfrom.vercel.app',
}: BreadcrumbsProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${baseUrl}${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol className="breadcrumbs__list">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="breadcrumbs__item">
                {item.href && !isLast ? (
                  <Link href={item.href} className="breadcrumbs__link">
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className="breadcrumbs__current"
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                )}
                {!isLast && (
                  <TbChevronRight
                    className="breadcrumbs__separator"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
