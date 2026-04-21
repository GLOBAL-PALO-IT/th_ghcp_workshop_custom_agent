import { PAGINATION_PAGES } from '../utils/blogData';

interface BlogPaginationProps {
  activePage: number;
  onPageChange: (page: number) => void;
}

export function BlogPagination({ activePage, onPageChange }: BlogPaginationProps) {
  const handleNext = () => {
    const lastPage = PAGINATION_PAGES[PAGINATION_PAGES.length - 1];
    if (activePage < lastPage) {
      onPageChange(activePage + 1);
    }
  };

  return (
    <nav className="blog-pagination" aria-label="Blog pagination">
      <ul className="blog-pagination__list">
        {PAGINATION_PAGES.map((page) => (
          <li key={page}>
            <button
              className={`blog-pagination__btn${activePage === page ? ' is-active' : ''}`}
              aria-label={`Page ${page}`}
              aria-current={activePage === page ? 'page' : undefined}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          </li>
        ))}
        <li>
          <button
            className="blog-pagination__btn blog-pagination__btn--next"
            aria-label="หน้าถัดไป"
            onClick={handleNext}
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
}
