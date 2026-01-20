import { SortDirection } from "@/types/filter";

interface FilterParamsBase {
  query?: string;
  title?: string;
  published?: boolean;
  authorId?: number;
  sortBy?: string;
  sortDirection?: SortDirection;
}

export interface FilterParamsWithAuthorDTO extends FilterParamsBase {
  includeAuthor: true;
}

export interface FilterParamsWithoutAuthorDTO extends FilterParamsBase {
  includeAuthor?: false;
}

export type FilterParamsDTO = FilterParamsWithAuthorDTO | FilterParamsWithoutAuthorDTO;
