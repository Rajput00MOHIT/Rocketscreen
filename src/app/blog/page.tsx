import type { Metadata } from 'next';
import React from 'react';
import { BlogHero, BlogListingSection } from '@/components/blog';
import { Footer, FixedBottomCTA } from '@/components/layout';
import { BLOG_CATEGORIES } from '@/data/blog/blogData';
import { getAllCmsBlogPosts } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'RocketScreens Blog: Dashboards, Workplace Screens & Digital Signage',
  description:
    'Guides on showing Power BI, Salesforce and other dashboards on TVs, keeping teams informed and choosing the right digital signage software.',
  openGraph: {
    title: 'RocketScreens blog',
    description: 'Practical guides for business screens.',
    type: 'website',
  },
};

export default async function BlogPage() {
  const posts = await getAllCmsBlogPosts();

  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        <BlogHero />
        <BlogListingSection posts={posts} categories={BLOG_CATEGORIES} />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
