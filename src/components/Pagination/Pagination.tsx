import './Pagination.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const TOTAL_VISIBLE_PAGES = 3;

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: Math.min(totalPages, TOTAL_VISIBLE_PAGES) }, (_, i) => i + 1);

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <nav className="pagination" aria-label="Blog pagination">
      <ul className="pagination__list" role="list">
        {pages.map((page) => (
          <li key={page}>
            <button
              type="button"
              className={`pagination__btn${page === currentPage ? ' pagination__btn--active is-active' : ''}`}
              aria-current={page === currentPage ? 'page' : undefined}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className="pagination__btn pagination__btn--next"
            aria-label="หน้าถัดไป"
            onClick={handleNext}
            disabled={currentPage >= totalPages}
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
}
