'use client';

import { useSearchParams } from 'next/navigation';
import TablePagination from '@/components/TablePagination';
import useHandleSearch from '@/hooks/useHandleSearch';
import { USER_FILTER_COND } from '../consts';

// ----------------------------------------------------------------------

export default function Pagination({ total }: { total?: number }) {
  const searchParams = useSearchParams();

  const handleSearch = useHandleSearch({
    resetPage: true,
  });

  const handleChangeRowsPerPage = (event: any) => {
    const limit = parseInt(event.target.value, 10);
    handleSearch(USER_FILTER_COND.limit, limit.toString())
  };

  return (
    <TablePagination
      count={total || 0}
      page={Number(searchParams.get(USER_FILTER_COND.page) || 1)}
      rowsPerPage={Number(searchParams.get(USER_FILTER_COND.limit))}
      onPageChange={(e, value) => handleSearch(USER_FILTER_COND.page, value.toString())}
      onRowsPerPageChange={handleChangeRowsPerPage}
    />
  );
}
