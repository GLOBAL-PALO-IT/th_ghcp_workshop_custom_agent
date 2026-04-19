import type { BlogCategory, RecentPost } from '../../types/blog';
import './Sidebar.css';

interface SidebarProps {
  categories: BlogCategory[];
  recentPosts: RecentPost[];
}

export function Sidebar({ categories, recentPosts }: SidebarProps) {
  return (
    <aside className="blog-sidebar" aria-label="Blog sidebar">
      <div className="blog-sidebar__card">
        <h2 className="blog-sidebar__heading">Categories</h2>
        <ul className="blog-sidebar__category-list" role="list">
          {categories.map(({ name, count }) => (
            <li key={name} className="blog-sidebar__category-item">
              <span className="blog-sidebar__category-name">{name}</span>
              <span className="blog-sidebar__category-count">{count}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="blog-sidebar__card">
        <h2 className="blog-sidebar__heading">Recent Posts</h2>
        <ul className="blog-sidebar__recent-list" role="list">
          {recentPosts.map(({ id, title, date, thumbnailUrl }) => (
            <li key={id} className="blog-sidebar__recent-item">
              <img
                src={thumbnailUrl}
                alt={title}
                className="blog-sidebar__recent-thumb"
                loading="lazy"
              />
              <div className="blog-sidebar__recent-info">
                <p className="blog-sidebar__recent-title">{title}</p>
                <time className="blog-sidebar__recent-date">{date}</time>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
