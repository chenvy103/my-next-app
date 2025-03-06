'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { MenuItem, TextField } from '@mui/material';
import SearchField from '@/components/SearchField';
import useHandleSearch from '@/hooks/useHandleSearch';
import { getValidValue } from '@/utils/value';
import { SORT_OPTIONS, USER_FILTER_COND, VALID_SORT_VALUES } from '../consts';

// ----------------------------------------------------------------------

export default function UserToolbar() {
  const searchParams = useSearchParams();

  const handleSearch = useHandleSearch({
    resetPage: true,
  });

  const sortValue = useMemo(() => {
    return getValidValue(searchParams.get(USER_FILTER_COND.sort), VALID_SORT_VALUES, 'newest')
  }, [searchParams.get(USER_FILTER_COND.sort)])

  return (
    <div className="mb-6 relative flex flex-1 flex-shrink-0 gap-2">
      <SearchField
        text={searchParams.get(USER_FILTER_COND.query)?.toString()}
        onSearch={(newQuery) => handleSearch(USER_FILTER_COND.query, newQuery)}
      />
      <TextField
        size='small'
        select
        label="Sort"
        value={sortValue}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          const newSort = event.target.value;
          if (VALID_SORT_VALUES.includes(newSort)) {
            handleSearch(USER_FILTER_COND.sort, newSort);
          }
        }}
      >
        {SORT_OPTIONS.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    </div>
  );
}
