"use client"

import {
    type ColumnDef,
    type ColumnFiltersState,
    type SortingState,
    type VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable
} from "@tanstack/react-table"
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react"
import * as React from "react"

import { Button } from "~/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger
} from "~/components/ui/dropdown-menu"
import { Input } from "~/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "~/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"


export function TableX({
    data,
    columns,
    showColumnsSelector,
    filterable,
    topView,
    bottomView,
    dropdownFilterable,
    caption,
    sortable = false,
    children
}: {
    data: any[],
    columns: ColumnDef<any>[],
    showColumnsSelector?: boolean,
    caption?: any,
    topView?: React.ReactNode,
    filterable?: string,
    dropdownFilterable?: {
        column: string,
        options?: string[],
        name : string,
    },
    bottomView?: React.ReactNode,
    sortable?: boolean,
    children?: React.ReactNode,
}) {
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
    const [sorting, setSorting] = React.useState<SortingState>([])

    const dropdownOptions = React.useMemo(() => {
        if (!dropdownFilterable) return [];

        if (dropdownFilterable.options) return dropdownFilterable.options;

        const uniqueValues = new Set<string>();
        data.forEach(item => {
            const value = item[dropdownFilterable.column];
            if (value !== undefined && value !== null) {
                uniqueValues.add(String(value));
            }
        });
        return Array.from(uniqueValues).sort();
    }, [data, dropdownFilterable]);

    const table = useReactTable({
        data,
        columns,
        onColumnFiltersChange: setColumnFilters,
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        ...(filterable || dropdownFilterable ? { getFilteredRowModel: getFilteredRowModel() } : {}),
        ...(sortable ? { getSortedRowModel: getSortedRowModel() } : {}),
        onColumnVisibilityChange: setColumnVisibility,
        state: {
            columnFilters,
            columnVisibility,
            sorting,
        },
    });

    const handleDropdownChange = (value: string) => {
        const column = table.getColumn(dropdownFilterable?.column || "");
        if (!column) return;
        if (value === "all") {
            column.setFilterValue(undefined);
        } else {
            column.setFilterValue(value);
        }
    };

    const getSortingIcon = (column: any) => {
        const sortDirection = column.getIsSorted();
        if (sortDirection === "asc") {
            return <ChevronUp className="ml-2 h-4 w-4" />;
        } else if (sortDirection === "desc") {
            return <ChevronDown className="ml-2 h-4 w-4" />;
        }
        return <ChevronsUpDown className="ml-2 h-4 w-4" />;
    };

    return (
        <div className="w-full">
            <div className="flex items-center py-4">
                {caption && <div className="flex-1 mx-2 text-sm text-muted-foreground">
                    {caption}
                </div>}
              
                {filterable && <Input
                    placeholder="Filter rows..."
                    value={(table.getColumn(filterable)?.getFilterValue() as string) ?? ""}
                    onChange={(event) => {
                        table.getColumn(filterable)?.setFilterValue(event.target.value)
                    }}
                    className="max-w-sm mr-2"
                />}

                {dropdownFilterable && (
                    <div className="flex items-center">
                        <label className="mr-2 text-sm text-muted-foreground">
                            Filter by {dropdownFilterable.name}:
                        </label>
                        <Select
                            value={(table.getColumn(dropdownFilterable.column)?.getFilterValue() as string) ?? "all"}
                            onValueChange={handleDropdownChange}
                        >
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All {dropdownFilterable.name}'s</SelectItem>
                                {dropdownOptions.map(option => (
                                    <SelectItem key={option} value={option}>
                                        {option}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                )}

                {showColumnsSelector && <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="ml-auto">
                            Columns <ChevronDown />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {table
                            .getAllColumns()
                            .filter((column) => column.getCanHide())
                            .map((column) => {
                                return (
                                    <DropdownMenuCheckboxItem
                                        key={column.id}
                                        className="capitalize"
                                        checked={column.getIsVisible()}
                                        onCheckedChange={(value) =>
                                            column.toggleVisibility(!!value)
                                        }
                                    >
                                        {column.id}
                                    </DropdownMenuCheckboxItem>
                                )
                            })}
                    </DropdownMenuContent>
                </DropdownMenu>}
            </div>
                            {
                                children
                            }
            <div className="rounded-md border bg-slate-50">
            {
                    topView && (
                        <div className=" flex justify-between items-center mb-2 ">
                            {topView}
                        </div>
                    )
                }
              
                <Table className="">
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead key={header.id}>
                                            {header.isPlaceholder ? null : (
                                                <div className={`flex items-center ${header.column.getCanSort() && sortable ? 'cursor-pointer select-none' : ''}`}>
                                                    <div 
                                                        className="flex items-center"
                                                        onClick={header.column.getCanSort() && sortable ? header.column.getToggleSortingHandler() : undefined}
                                                    >
                                                        {flexRender(
                                                            header.column.columnDef.header,
                                                            header.getContext()
                                                        )}
                                                        {header.column.getCanSort() && sortable && getSortingIcon(header.column)}
                                                    </div>
                                                </div>
                                            )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody className="bg-white">
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
                {
                    bottomView && (
                        <div className="flex items-center justify-end space-x-2 py-4">
                            {bottomView}
                        </div>
                    )
                }
            </div>
            <div className="flex items-center justify-end space-x-2 py-4">
                {/* <div className="flex-1 text-sm text-muted-foreground">
                    {table.getFilteredSelectedRowModel().rows.length} of{" "}
                    {table.getFilteredRowModel().rows.length} row(s) selected.
                </div> */}


                {/* <div className="space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </Button>
                </div> */}
            </div>
        </div>
    )
}