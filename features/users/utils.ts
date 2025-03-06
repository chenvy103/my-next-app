import { DEFAULT_ROW_PER_PAGES } from "@/constants/filters";
import { SortDirection } from "@/types/filter";
import { FilterParamsDTO } from "@/modules/user/dtos/filter-user.dto";
import { SORT_OPTIONS, UserFilterParams } from "./consts";

// ----------------------------------------------------------------------

export function convertSearchParams(searchParams: UserFilterParams): FilterParamsDTO {
    let params: FilterParamsDTO = {};
    const { page, limit, query, sort } = searchParams ?? {}

    params.page = Number(page) || 1;
    params.limit = Number(limit) || DEFAULT_ROW_PER_PAGES[0];
    params.query = query;

    const sortOption = sort ? SORT_OPTIONS.find(option => option.value === sort) : null;
    if (sortOption) {
        params.sortBy = sortOption.by
        params.sortDirection = sortOption.direction as SortDirection
    }

    return params;
}
