import { useState } from 'react';
import { BlogHeader } from '../components/BlogHeader';
import { BlogHero } from '../components/BlogHero';
import { BlogPostCard } from '../components/BlogPostCard';
import { BlogPagination } from '../components/BlogPagination';
import { BlogSidebar } from '../components/BlogSidebar';
import { BlogFeatures } from '../components/BlogFeatures';
import { BlogFooter } from '../components/BlogFooter';
import { BLOG_POSTS } from '../utils/blogData';
import './BlogPage.css';

export function BlogPage() {
  const [activePage, setActivePage] = useState(1);

  return (
    <div className="blog-page">
      <BlogHeader />
      <BlogHero />

      <main className="blog-main" aria-label="Blog content">
        <section className="blog-posts" aria-label="Blog posts">
          {BLOG_POSTS.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
          <BlogPagination activePage={activePage} onPageChange={setActivePage} />
        </section>

        <BlogSidebar />
      </main>

      <BlogFeatures />
      <BlogFooter />
    </div>
  );
}
