import React, { useState } from 'react';
import Link from 'next/link';
import { readdirSync, readFileSync } from 'fs';
import path from 'path';

interface BlogPost {
  id: number;
  title: string;
  tags: string[];
  slug: string;
}

interface TagCount {
  tag: string;
  count: number;
}

export default function TagsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  
  // 获取所有博客文章
  const postsDirectory = path.join(process.cwd(), 'app', 'n');
  const postIds = readdirSync(postsDirectory)
    .filter(id => !isNaN(Number(id)))
    .map(Number)
    .sort((a, b) => a - b);

  // 解析每篇文章的metadata
  const posts: BlogPost[] = postIds.map(id => {
    const filePath = path.join(postsDirectory, String(id), 'page.mdx');
    const fileContent = readFileSync(filePath, 'utf-8');
    
    // 提取metadata中的标题和标签
    const titleMatch = fileContent.match(/title: '(.*?)'/);
    const tagsMatch = fileContent.match(/tags: \[(.*?)\]/);
    
    return {
      id,
      title: titleMatch ? titleMatch[1] : `Post ${id}`,
      tags: tagsMatch ? tagsMatch[1].split(',').map(tag => tag.trim().replace(/'/g, '')) : [],
      slug: `/n/${id}`
    };
  });

  // 统计每个标签的使用次数
  const tagCounts: TagCount[] = posts
    .flatMap(post => post.tags)
    .reduce((acc, tag) => {
      const existingTag = acc.find(t => t.tag === tag);
      if (existingTag) {
        existingTag.count += 1;
      } else {
        acc.push({ tag, count: 1 });
      }
      return acc;
    }, [] as TagCount[])
    .sort((a, b) => a.tag.localeCompare(b.tag));

  // 过滤文章
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;
    
    return matchesSearch && matchesTag;
  });

  return (
    <div>
      <h1 className="font-medium pt-12 mb-8">Tags</h1>
      
      {/* 搜索框 */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search by title or tag..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-zinc-700 rounded-md bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* 标签云 */}
      <div className="mb-8">
        <h2 className="text-xl font-medium mb-4">Tag Cloud</h2>
        <div className="flex flex-wrap">
          {tagCounts.map(({ tag, count }) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className={`inline-block px-4 py-2 rounded-full mr-2 mb-2 text-sm font-medium transition-colors duration-200 ${selectedTag === tag ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-zinc-800 text-gray-800 dark:text-zinc-200 hover:bg-gray-200 dark:hover:bg-zinc-700'}`}
            >
              {tag} ({count})
            </button>
          ))}
        </div>
        
        {selectedTag && (
          <button
            onClick={() => setSelectedTag(null)}
            className="mt-4 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
          >
            Clear filter
          </button>
        )}
      </div>

      {/* 文章列表 */}
      <div>
        <h2 className="text-xl font-medium mb-4">
          {selectedTag ? `Posts tagged with "${selectedTag}"` : 'All Posts'}
        </h2>
        
        {filteredPosts.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No posts found.</p>
        ) : (
          <ul className="space-y-4">
            {filteredPosts.map(post => (
              <li key={post.id}>
                <Link href={post.slug} className="text-xl font-medium hover:text-blue-500 dark:hover:text-gray-300">
                  {post.title}
                </Link>
                <div className="mt-2 flex flex-wrap">
                  {post.tags.map(tag => (
                    <Link
                      key={tag}
                      href={`/tags?tag=${encodeURIComponent(tag)}`}
                      className="inline-block bg-gray-100 dark:bg-zinc-800 text-gray-800 dark:text-zinc-200 text-xs px-3 py-1 rounded-full mr-2 mb-2 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors duration-200"
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedTag(tag);
                        setSearchTerm('');
                      }}
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}