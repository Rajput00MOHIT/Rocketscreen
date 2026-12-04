export interface BlogPaginationProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  className?: string;
}

/**
 * Architectural placeholder for Blog Pagination controls.
 * Visual UI will be implemented in a subsequent step.
 */
export function BlogPagination(_props: BlogPaginationProps) {
  return null;
}
