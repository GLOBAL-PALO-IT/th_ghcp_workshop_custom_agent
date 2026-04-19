import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../../components/Header/Header';
import { Footer } from '../../components/Footer/Footer';
import { Features } from '../../components/Features/Features';
import { Sidebar } from '../../components/Sidebar/Sidebar';
import { BlogCard } from '../../components/BlogCard/BlogCard';
import { Pagination } from '../../components/Pagination/Pagination';
import type { BlogPost, BlogCategory, RecentPost } from '../../types/blog';
import './BlogPage.css';

const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Going all-in with millennial design',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    author: 'Admin',
    category: 'Wood',
    date: '03 Aug 2022',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
  },
  {
    id: '2',
    title: 'Exploring new ways of decorating',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    author: 'Admin',
    category: 'Handmade',
    date: '09 Aug 2022',
    imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
  },
  {
    id: '3',
    title: 'Handmade pieces that took time to make',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    author: 'Admin',
    category: 'Crafts',
    date: '17 Aug 2022',
    imageUrl: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
  },
];

const CATEGORIES: BlogCategory[] = [
  { name: 'Crafts', count: 2 },
  { name: 'Design', count: 8 },
  { name: 'Handmade', count: 7 },
  { name: 'Interior', count: 1 },
  { name: 'Wood', count: 6 },
];

const RECENT_POSTS: RecentPost[] = [
  {
    id: 'r1',
    title: 'Going all-in with millennial design',
    date: '03 Aug 2022',
    thumbnailUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=160&q=80',
  },
  {
    id: 'r2',
    title: 'Exploring new ways of decorating',
    date: '09 Aug 2022',
    thumbnailUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=160&q=80',
  },
  {
    id: 'r3',
    title: 'Handmade pieces that took time to make',
    date: '17 Aug 2022',
    thumbnailUrl: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=160&q=80',
  },
  {
    id: 'r4',
    title: 'Modern home design tips for 2023',
    date: '22 Aug 2022',
    thumbnailUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=160&q=80',
  },
  {
    id: 'r5',
    title: 'The beauty of wooden furniture',
    date: '28 Aug 2022',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=160&q=80',
  },
];

const TOTAL_PAGES = 3;

export function BlogPage() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="blog-page">
      <Header />

      {/* Hero Section */}
      <section className="blog-hero" aria-label="Blog hero">
        <div className="blog-hero__overlay">
          <span className="blog-hero__logo" aria-hidden="true">Ψ</span>
          <h1 className="blog-hero__heading">Blog</h1>
          <nav aria-label="Breadcrumb" className="blog-hero__breadcrumb">
            <ol className="blog-hero__breadcrumb-list">
              <li>
                <Link to="/" className="blog-hero__breadcrumb-link">Home</Link>
              </li>
              <li aria-hidden="true" className="blog-hero__breadcrumb-sep">›</li>
              <li>
                <span aria-current="page">Blog</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <main className="blog-main" id="main-content">
        <div className="blog-main__inner">
          {/* Blog Posts */}
          <section aria-label="Blog posts" className="blog-posts">
            <div className="blog-posts__grid">
              {BLOG_POSTS.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={TOTAL_PAGES}
              onPageChange={setCurrentPage}
            />
          </section>

          {/* Sidebar */}
          <Sidebar categories={CATEGORIES} recentPosts={RECENT_POSTS} />
        </div>
      </main>

      <Features />
      <Footer />
    </div>
  );
}
