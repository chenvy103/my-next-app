import { DEFAULT_ROW_PER_PAGES } from '@/constants/filters'
import { Pagination, TablePagination as MUITablePagination, SxProps } from '@mui/material'

export default function TablePagination({
  count,
  page = 0,
  rowsPerPage,
  rowsPerPageOptions,
  onPageChange,
  onRowsPerPageChange,
  sxStyles,
  ...others
}: {
  count: number,
  page: number,
  rowsPerPage?: number,
  rowsPerPageOptions?: Array<number>,
  onPageChange: (event: React.MouseEvent<HTMLButtonElement> | null, page: number) => void,
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | undefined) => void,
  sxStyles?: SxProps,
}) {

  return (
    <MUITablePagination
      component="div"
      sx={{
        borderTop: 'none',
        overflow: 'unset',
        '& .MuiTablePagination-toolbar': {
          height: 40,
          minHeight: 30,
          py: 3.5
        },
        ...sxStyles
      }}
      count={count}
      rowsPerPageOptions={rowsPerPageOptions || DEFAULT_ROW_PER_PAGES}
      rowsPerPage={rowsPerPage || DEFAULT_ROW_PER_PAGES[0]}
      page={page ? page - 1 : 0}
      onPageChange={onPageChange}
      onRowsPerPageChange={onRowsPerPageChange}
      labelRowsPerPage={"Row per page:"}
      // labelDisplayedRows={() => { }}
      {...others}
      ActionsComponent={({ page, count, rowsPerPage, onPageChange }) =>
        <Pagination
          shape="rounded"
          color='primary'
          page={page + 1}
          count={Math.ceil(count / rowsPerPage)}
          onChange={(event: any, page: number) => onPageChange(null, page)}
          siblingCount={0}
          sx={{ flexShrink: 0 }}
        />
      }
    />
  )
}
