import { SortDirection } from "@/types/filter";

export interface GetUserParamsDTO {
  query?: string;
  name?: string;
  username?: string;
  email?: string;
  sortBy?: string;
  sortDirection?: SortDirection;
}

export interface FilterParamsDTO extends GetUserParamsDTO {
  page?: number;
  limit?: number;
}
