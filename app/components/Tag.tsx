import React from 'react';
import Link from 'next/link';

interface TagProps {
  tag: string;
}

export default function Tag({ tag }: TagProps) {
  return (
    <Link
      href={`/tags?tag=${encodeURIComponent(tag)}`}
      className="inline-block bg-gray-100 dark:bg-zinc-800 text-gray-800 dark:text-zinc-200 text-xs px-3 py-1 rounded-full mr-2 mb-2 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors duration-200"
    >
      {tag}
    </Link>
  );
}