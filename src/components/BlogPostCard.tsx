import type { BlogPost } from '../types/blog';

interface BlogPostCardProps {
  post: BlogPost;
}

export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <article className="blog-post-card">
      <div className="blog-post-card__image-wrapper">
        <img
          src={post.coverImage}
          alt={post.title}
          className="blog-post-card__image"
          loading="lazy"
        />
      </div>
      <div className="blog-post-card__body">
        <div className="blog-post-card__meta">
          <span className="blog-post-card__meta-item">
            <span className="blog-post-card__meta-icon" aria-hidden="true">👤</span>
            {post.author}
          </span>
          <span className="blog-post-card__meta-item">
            <span className="blog-post-card__meta-icon" aria-hidden="true">📂</span>
            {post.category}
          </span>
          <span className="blog-post-card__meta-item">
            <span className="blog-post-card__meta-icon" aria-hidden="true">📅</span>
            {post.date}
          </span>
        </div>
        <h2 className="blog-post-card__title">{post.title}</h2>
        <p className="blog-post-card__excerpt">{post.excerpt}</p>
        <a
          href={`/blog/${post.id}`}
          className="blog-post-card__read-more"
          aria-label={`Read more about ${post.title}`}
        >
          Read more
        </a>
      </div>
    </article>
  );
}
