// src/components/Pagination/Pagination.jsx
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { useLanguage } from '../../i18n/useLanguage';
import './style.css';

// At most five numbers: first, last and the ones around the current page
const getPages = (current, total) => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 2) return [1, 2, 3, '...', total];
  if (current >= total - 1) return [1, '...', total - 2, total - 1, total];
  return [1, '...', current, '...', total];
};

const Pagination = ({ startEntry, endEntry, totalEntries, currentPage, totalPages, onPageChange }) => {
  const { t } = useLanguage();

  return (
    <div className="pagination-container">
      <div className="pagination-info" role="status">
        {t('table.showing', { start: startEntry, end: endEntry, total: totalEntries })}
      </div>
      <nav className="pagination-buttons" aria-label={t('table.pagination')}>
        <button
          type="button"
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label={t('table.previous')}
        >
          <LuChevronLeft className="flip-rtl" aria-hidden="true" />
        </button>

        {getPages(currentPage, totalPages).map((page, index) =>
          page === '...' ? (
            <span key={`gap-${index}`} className="pagination-ellipsis">...</span>
          ) : (
            <button
              key={page}
              type="button"
              className={`page-btn ${page === currentPage ? 'active' : ''}`}
              aria-current={page === currentPage ? 'page' : undefined}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          ),
        )}

        <button
          type="button"
          className="page-btn"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label={t('table.next')}
        >
          <LuChevronRight className="flip-rtl" aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
};

export default Pagination;
