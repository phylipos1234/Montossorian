import React from 'react';
import {
  Pagination,
  PaginationItem,
  Select,
  MenuItem,
  Stack,
  Typography,
  IconButton,
} from '@mui/material';
import {
  FirstPage,
  LastPage,
  NavigateBefore,
  NavigateNext
} from '@mui/icons-material';



export function ClientTablePagination({
  table,
  pageSizeOptions = [10, 20, 30, 40, 50],
  showPageRange = true,
  showPageSizeOptions = true,
  className = ''
}) {
  return (
    <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 px-2 ${className}`}>
      {/* Page Size Options */}
      {showPageSizeOptions && (
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" className="text-gray-600">
            Rows per page:
          </Typography>
          <Select
            size="small"
            value={table.getState().pagination.pageSize}
            onChange={(e) => {
              table.setPageSize(Number(e.target.value));
            }}
            className="h-9"
            sx={{
              '& .MuiSelect-select': {
                py: 1,
                px: 1.5,
              },
            }}
          >
            {pageSizeOptions.map((size) => (
              <MenuItem key={size} value={size}>
                {size}
              </MenuItem>
            ))}
          </Select>
        </Stack>
      )}

      {/* Pagination Controls */}
      <Stack direction="row" alignItems="center" spacing={1}>
        <IconButton
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
          size="small"
          className="text-gray-600 hover:bg-gray-100"
          aria-label="First page"
        >
          <FirstPage fontSize="small" />
        </IconButton>
        <IconButton
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          size="small"
          className="text-gray-600 hover:bg-gray-100"
          aria-label="Previous page"
        >
          <NavigateBefore fontSize="small" />
        </IconButton>

        <Pagination
          count={table.getPageCount()}
          page={table.getState().pagination.pageIndex + 1}
          onChange={(_, page) => table.setPageIndex(page - 1)}
          shape="rounded"
          size="small"
          siblingCount={1}
          boundaryCount={1}
          renderItem={(item) => (
            <PaginationItem
              {...item}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: '#2563eb',
                  },
                },
              }}
            />
          )}
        />

        <IconButton
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          size="small"
          className="text-gray-600 hover:bg-gray-100"
          aria-label="Next page"
        >
          <NavigateNext fontSize="small" />
        </IconButton>
        <IconButton
          onClick={() => table.setPageIndex(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
          size="small"
          className="text-gray-600 hover:bg-gray-100"
          aria-label="Last page"
        >
          <LastPage fontSize="small" />
        </IconButton>
      </Stack>

      {/* Page Range Display */}
      {showPageRange && (
        <Typography variant="body2" className="text-gray-600">
          Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1}-
          {Math.min(
            (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
            table.getFilteredRowModel().rows.length
          )} of {table.getFilteredRowModel().rows.length}
        </Typography>
      )}
    </div>
  );
}