import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import TableOfContents from './components/TableOfContents';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://next-mdx-blog.vercel.app'),
  alternates: {
    canonical: '/'
  },
  title: {
    default: 'John Smith',
    template: '%s | John Smith'
  },
  description: 'My portfolio, blog, and personal website.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className}`}>
      <body className="antialiased tracking-tight">
        <div className="min-h-screen flex flex-col justify-between pt-0 md:pt-8 p-8 dark:bg-zinc-950 bg-white text-gray-900 dark:text-zinc-200">
          <main className="max-w-[100ch] mx-auto w-full">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-6">
                {children}
              </div>
              <aside className="hidden md:block w-64 flex-shrink-0">
                <TableOfContents />
              </aside>
            </div>
          </main>
          <Footer />
          <Analytics />
        </div>
      </body>
    </html>
  );
}

function Footer() {
  const links = [
    { name: '@johnsmith', url: 'https://x.com/johnsmith' },
    { name: 'youtube', url: 'https://www.youtube.com/@johnsmith' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/johnsmith' },
    { name: 'github', url: 'https://github.com/johnsmith' }
  ];

  return (
    <footer className="mt-12 text-center">
      <div className="flex justify-center space-x-4 tracking-tight">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 dark:text-gray-500 hover:text-blue-500 transition-colors duration-200"
          >
            {link.name}
          </a>
        ))}
      </div>
    </footer>
  );
}
