import type { BlogPost } from '../../types/blog';
import './BlogCard.css';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const { id, title, excerpt, author, category, date, imageUrl } = post;

  return (
    <article className="blog-card" aria-labelledby={`blog-title-${id}`}>
      <img
        src={imageUrl}
        alt={title}
        className="blog-card__image"
        loading="lazy"
      />
      <div className="blog-card__body">
        <div className="blog-card__meta">
          <span className="blog-card__author">{author}</span>
          <span className="blog-card__meta-sep" aria-hidden="true">|</span>
          <span className="blog-card__category">{category}</span>
          <span className="blog-card__meta-sep" aria-hidden="true">|</span>
          <time className="blog-card__date">{date}</time>
        </div>
        <h2 id={`blog-title-${id}`} className="blog-card__title">{title}</h2>
        <p className="blog-card__excerpt">{excerpt}</p>
        <a href={`/blog/${id}`} className="blog-card__read-more">
          Read more
        </a>
      </div>
    </article>
  );
}
