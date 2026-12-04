import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/data/blog/blogData';

export interface BlogCardProps {
  post: BlogPost;
  href?: string;
  className?: string;
}

export function BlogCard({ post, href, className = '' }: BlogCardProps) {
  const cardContent = (
    <>
      <div className="blog-card-image-wrap">
        <Image
          src={post.thumbnail}
          alt={post.title}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
          className="blog-card-image"
        />
      </div>

      <div className="blog-card-body">
        <span className="blog-card-badge">{post.category}</span>

        <h3 className="blog-card-title">{post.title}</h3>

        <p className="blog-card-meta">
          <span>{post.publishedAt}</span>
          <span className="blog-card-meta-sep" aria-hidden="true">
            |
          </span>
          <span>{post.category}</span>
        </p>

        <p className="blog-card-excerpt">{post.excerpt}</p>
      </div>
    </>
  );

  return (
    <article className={['blog-card', className].filter(Boolean).join(' ')}>
      {href ? (
        <Link href={href} className="blog-card-link">
          {cardContent}
        </Link>
      ) : (
        cardContent
      )}
    </article>
  );
}
