import { CATEGORIES, RECENT_POSTS } from '../utils/blogData';
import './Sidebar.css';

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Blog sidebar">
      <section className="sidebar-card" aria-labelledby="categories-heading">
        <h3 id="categories-heading" className="sidebar-card__title">Categories</h3>
        <ul className="sidebar-categories-list" role="list">
          {CATEGORIES.map((cat) => (
            <li key={cat.name} className="sidebar-categories-item">
              <a
                href={`/blog/category/${cat.name.toLowerCase()}`}
                className="sidebar-categories-link"
              >
                <span className="sidebar-categories-name">{cat.name}</span>
                <span className="sidebar-categories-count">{cat.count}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sidebar-card" aria-labelledby="recent-posts-heading">
        <h3 id="recent-posts-heading" className="sidebar-card__title">Recent Posts</h3>
        <ul className="sidebar-recent-list" role="list">
          {RECENT_POSTS.map((post) => (
            <li key={post.id} className="sidebar-recent-item">
              <a href={`/blog/${post.id}`} className="sidebar-recent-link">
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  className="sidebar-recent-thumbnail"
                  loading="lazy"
                />
                <div className="sidebar-recent-info">
                  <span className="sidebar-recent-title">{post.title}</span>
                  <span className="sidebar-recent-date">{post.date}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
