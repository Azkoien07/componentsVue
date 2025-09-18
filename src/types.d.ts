export interface Column<T> {
  key: keyof T;
  header: string;
  className?: string;
  render?: (row: T) => string | number | any;
}

export interface Props<T> {
  columns: Column<T>[];
  data: T[];
  isDarkMode?: boolean;
  pageSize?: number;
  filterPlaceholder?: string;
  filterFunction?: (row: T, search: string) => boolean;
  className?: string;
  onAddClick?: () => void;
  onSearchChange?: (search: string) => void;
  onRowClick?: (row: T) => void;
}

// Card interfaces
export interface CardProps {
  className?: string;
  isDarkMode?: boolean;
}

export interface CardGridProps<T> {
  items: T[];
  pageSize?: number;
  columns?: number;
  filterPlaceholder?: string;
  filterFunction?: (item: T, filter: string) => boolean;
  isDarkMode?: boolean;
  className?: string;
}

export interface PaginatorProps {
  page: number;
  totalPages: number;
  isDarkMode?: boolean;
}
