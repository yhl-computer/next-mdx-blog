'use client';
import React, { useEffect, useState } from 'react';
import slugify from 'slugify';

interface Heading {
  id: string;
  text: string;
  level: number;
}

const TableOfContents: React.FC = () => {
  const [headings, setHeadings] = useState<Heading[]>([]);

  useEffect(() => {
    const headingElements = document.querySelectorAll('h2, h3, h4');
    const extractedHeadings: Heading[] = Array.from(headingElements).map((heading) => ({
      id: heading.id || heading.textContent?.toLowerCase().replace(/[^\w]+/g, '-') || '',
      text: heading.textContent || '',
      level: parseInt(heading.tagName.charAt(1)),
    }));
    setHeadings(extractedHeadings);

    // Add IDs to headings if they don't have them
    headingElements.forEach((heading, index) => {
      if (!heading.id) {
        heading.id = extractedHeadings[index].id;
      }
    });
  }, []);

  if (headings.length === 0) {
    return null;
  }

  return (
    <div className="sticky top-8 space-y-2 text-sm">
      <h3 className="font-medium text-gray-800 dark:text-zinc-200 mb-3">Table of Contents</h3>
      <nav className="space-y-1">
        {headings.map((heading) => (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            className={`block text-gray-600 dark:text-zinc-400 hover:text-blue-500 transition-colors duration-200 ${heading.level === 2 ? 'pl-0' : heading.level === 3 ? 'pl-4' : 'pl-8'}`}
          >
            {heading.text}
          </a>
        ))}
      </nav>
    </div>
  );
};

export default TableOfContents;