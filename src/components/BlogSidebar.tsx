import { CATEGORIES, RECENT_POSTS } from '../utils/blogData';

export function BlogSidebar() {
  return (
    <aside className="blog-sidebar" aria-label="Blog sidebar">
      <div className="blog-sidebar__card">
        <h3 className="blog-sidebar__card-title">Categories</h3>
        <ul className="blog-sidebar__categories">
          {CATEGORIES.map((cat) => (
            <li key={cat.name} className="blog-sidebar__category-item">
              <a href={`/category/${cat.name.toLowerCase()}`} className="blog-sidebar__category-link">
                {cat.name}
              </a>
              <span className="blog-sidebar__category-count">{cat.count}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="blog-sidebar__card">
        <h3 className="blog-sidebar__card-title">Recent Posts</h3>
        <ul className="blog-sidebar__recent-posts">
          {RECENT_POSTS.map((post) => (
            <li key={post.id} className="blog-sidebar__recent-post">
              <a href={`/blog/${post.id}`} className="blog-sidebar__recent-post-link" aria-label={post.title}>
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  className="blog-sidebar__recent-post-thumb"
                  loading="lazy"
                />
                <div className="blog-sidebar__recent-post-info">
                  <span className="blog-sidebar__recent-post-title">{post.title}</span>
                  <span className="blog-sidebar__recent-post-date">{post.date}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
