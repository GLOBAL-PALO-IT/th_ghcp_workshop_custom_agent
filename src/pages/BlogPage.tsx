import { BLOG_POSTS } from '../utils/blogData';
import { BlogPostCard } from '../components/BlogPostCard';
import { Pagination } from '../components/Pagination';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { Footer } from '../components/Footer';
import './BlogPage.css';

export function BlogPage() {
  return (
    <div className="blog-page">
      <Header />
      <main className="blog-main" id="main-content">
        <HeroSection />
        <div className="blog-content-wrapper">
          <div className="blog-posts-area">
            <section aria-label="Blog posts" className="blog-posts-section">
              {BLOG_POSTS.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </section>
            <Pagination />
          </div>
          <Sidebar />
        </div>
      </main>
      <FeaturesSection />
      <Footer />
    </div>
  );
}
