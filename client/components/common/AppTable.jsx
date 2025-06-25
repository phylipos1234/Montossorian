import React, { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  getPaginationRowModel,
} from "@tanstack/react-table";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowUp, ArrowDown, ChevronDown, ChevronUp, Search } from "lucide-react";
import DebouncedInput from "./DebouncedInput";
import { ClientTablePagination } from "./ClientTablePagination";

const AppTable = ({
  data,
  pageSize,
  columns,
  enableGlobalFilter,
  showClientPagination,
  filters,
  title = "Data Table",
  description = "View and manage your data"
}) => {
  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    columns,
    data: data || [],
    state: {
      sorting,
      ...(enableGlobalFilter && { globalFilter }),
    },
    onSortingChange: setSorting,
    ...(enableGlobalFilter && { onGlobalFilterChange: setGlobalFilter }),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: pageSize || 20,
      },
    },
  });

  return (
    <Card className="border-0 shadow-sm p-0">
      <CardHeader>
       
        
        {enableGlobalFilter && (
        <div className="my-1 flex flex-col md:flex-row items-center justify-end gap-2">
          {filters}
          <DebouncedInput
            value={globalFilter ?? ""}
            onChange={(value) => setGlobalFilter(String(value))}
            className=" bg-blue-gray-50"
            placeholder="Search all columns..."
          />
        </div>
      )}
      </CardHeader>

     
        <div className="rounded-lg border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50 to-blue-100">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-6 py-2.5 text-left text-sm font-medium text-gray-700"
                      >
                        {header.isPlaceholder ? null : (
                          <div
                            className={`flex items-center ${
                              header.column.getCanSort()
                                ? "cursor-pointer select-none gap-1"
                                : ""
                            }`}
                            onClick={header.column.getToggleSortingHandler()}
                            title={
                              header.column.getCanSort()
                                ? header.column.getNextSortingOrder() === "asc"
                                  ? "Sort ascending"
                                  : header.column.getNextSortingOrder() === "desc"
                                  ? "Sort descending"
                                  : "Clear sort"
                                : undefined
                            }
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                            {header.column.getCanSort() && (
                              <span className="text-gray-500">
                                {{
                                  asc: <ArrowUp className="h-4 w-4" />,
                                  desc: <ArrowDown className="h-4 w-4" />,
                                }[header.column.getIsSorted()] ?? (
                                  <ChevronDown className="h-4 w-4 opacity-50" />
                                )}
                              </span>
                            )}
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-gray-200">
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-6 py-2 whitespace-nowrap text-sm text-gray-800"
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
    

      {showClientPagination && <ClientTablePagination table={table} />}
    </Card>
  );
};

export default AppTable;