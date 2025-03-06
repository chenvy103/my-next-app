import { SORT_DIRECTION } from "@/constants/filters";

export type SortDirection = (typeof SORT_DIRECTION)[keyof typeof SORT_DIRECTION];
