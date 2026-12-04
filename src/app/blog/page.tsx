import type { Metadata } from 'next';
import React from 'react';
import { BlogHero, BlogListingSection } from '@/components/blog';
import { Footer, FixedBottomCTA } from '@/components/layout';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blog/blogData';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Insights, product updates, and smarter communication strategies from RocketScreens.',
};

export default function BlogPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        <BlogHero />
        <BlogListingSection posts={BLOG_POSTS} categories={BLOG_CATEGORIES} />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
