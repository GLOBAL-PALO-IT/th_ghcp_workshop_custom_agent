import './Pagination.css';

const TOTAL_PAGES = 3;
const ACTIVE_PAGE = 1;

export function Pagination() {
  return (
    <nav aria-label="Post pagination" className="pagination">
      <ul className="pagination-list" role="list">
        {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((page) => (
          <li key={page} className="pagination-item">
            <a
              href={`/blog?page=${page}`}
              className={`pagination-link${page === ACTIVE_PAGE ? ' is-active' : ''}`}
              aria-current={page === ACTIVE_PAGE ? 'page' : undefined}
              aria-label={`Page ${page}`}
            >
              {page}
            </a>
          </li>
        ))}
        <li className="pagination-item">
          <a
            href="/blog?page=2"
            className="pagination-link pagination-link--next"
            aria-label="หน้าถัดไป"
          >
            Next
          </a>
        </li>
      </ul>
    </nav>
  );
}
