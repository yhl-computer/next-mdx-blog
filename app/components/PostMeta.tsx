import React from 'react';
import Tag from './Tag';

interface PostMetaProps {
  tags: string[];
}

export default function PostMeta({ tags }: PostMetaProps) {
  return (
    <div className="mt-4 mb-8">
      {tags.length > 0 && (
        <div className="flex flex-wrap">
          {tags.map(tag => (
            <Tag key={tag} tag={tag} />
          ))}
        </div>
      )}
    </div>
  );
}