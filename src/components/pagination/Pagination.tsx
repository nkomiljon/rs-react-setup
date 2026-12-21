interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const handlePrevBtn = () => {
    onPageChange(currentPage - 1);
  };
  const handleNextBtn = () => {
    onPageChange(currentPage + 1);
  };
  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="btn btn--ghost"
        onClick={handlePrevBtn}
        disabled={currentPage <= 1}
      >
        Prev
      </button>
      <span className="pagination__info" aria-live="polite">
        Page {currentPage} of {totalPages}
      </span>
      <button
        type="button"
        className="btn btn--ghost"
        onClick={handleNextBtn}
        disabled={currentPage >= totalPages}
      >
        Next
      </button>
    </nav>
  );
};
