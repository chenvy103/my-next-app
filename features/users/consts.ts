import { SORT_DIRECTION } from "@/constants/filters";

export const USER_FILTER_COND = {
    page: 'page',
    limit: 'limit',
    query: 'query',
    sort: 'sort',
} as const;

export type UserFilterParams = {
    [USER_FILTER_COND.page]?: string;
    [USER_FILTER_COND.limit]?: string;
    [USER_FILTER_COND.query]?: string;
    [USER_FILTER_COND.sort]?: string;
}

export const SORT_OPTIONS = [
    {
        value: 'newest',
        label: 'Newest',
        by: 'createdAt',
        direction: SORT_DIRECTION.desc,
    },
    {
        value: 'lastUpdated',
        label: 'Last Updated',
        by: 'updatedAt',
        direction: SORT_DIRECTION.desc,
    },
]

export const VALID_SORT_VALUES = SORT_OPTIONS.map(opt => opt.value)
