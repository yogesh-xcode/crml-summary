"use client";

import {
    type ColumnDef,
    getCoreRowModel,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useMemo, useRef, useState } from "react";
import { DefaultCell } from "@/components//core/data-table/DefaultCell";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableFooter,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { DefaultFooter } from "./DefaultFooter";
import DefaultHeader from "./DefaultHeader";

interface DataTableProps<TData> {
    columns: ColumnDef<TData>[];
    data: TData[];
}

export function DataTable<TData>({ columns, data }: DataTableProps<TData>) {
    const [globalFilter, setGlobalFilter] = useState("");
    const [sorting, setSorting] = useState([]);
    const tableContainerRef = useRef<HTMLDivElement>(null);
    const outerContainerRef = useRef<HTMLDivElement>(null);

    const table = useReactTable({
        data,
        columns,
        state: {
            globalFilter,
            sorting,
        },
        onGlobalFilterChange: setGlobalFilter,
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    const totalTableWidth = useMemo(() => {
        return table.getTotalSize();
    }, [table.getState().columnSizingInfo]);

    const tableProps = {
        style: {
            width: `${totalTableWidth}px`,
            tableLayout: "fixed" as const,
        },
    };

    return (
        <div className="space-y-8">
            {/* Search */}
            <div>
                <Input
                    placeholder="Search..."
                    value={globalFilter}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                    className="max-w-sm right-0"
                />
            </div>

            {/* Table Container */}
            <div
                className="flex flex-col border border-border rounded-sm"
                style={{
                    maxWidth: "100%",
                    overflow: "auto",
                }}
                ref={outerContainerRef}
            >
                <div
                    style={{
                        width: Math.max(totalTableWidth + 10, 100) + "px",
                    }}
                >
                    {/* Header Table */}
                    <div className="overflow-hidden">
                        <Table {...tableProps}>
                            <TableHeader className="bg-indigo-50">
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <TableRow
                                        key={headerGroup.id}
                                        className="flex w-full"
                                    >
                                        {headerGroup.headers.map((header) => (
                                            <DefaultHeader
                                                key={header.id}
                                                header={header}
                                            />
                                        ))}
                                    </TableRow>
                                ))}
                            </TableHeader>
                        </Table>
                    </div>

                    {/* Body Table - only vertical scrolling */}
                    <div
                        ref={tableContainerRef}
                        style={{
                            width: Math.max(totalTableWidth + 10, 100) + "px",
                            height: `560px`,
                            overflowY: "auto",
                            overflowX: "hidden",
                        }}
                        onWheel={(e) => {
                            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                                e.stopPropagation();
                                if (outerContainerRef.current) {
                                    outerContainerRef.current.scrollLeft +=
                                        e.deltaX;
                                }
                            }
                        }}
                    >
                        <Table {...tableProps}>
                            <TableBody>
                                {table.getRowModel().rows.length ? (
                                    table.getRowModel().rows.map((row) => (
                                        <TableRow
                                            key={row.id}
                                            className="flex w-full odd:bg-background even:bg-indigo-50/40 hover:bg-indigo-100/60 transition-colors"
                                        >
                                            {row
                                                .getVisibleCells()
                                                .map((cell) => (
                                                    <DefaultCell
                                                        key={cell.id}
                                                        cell={cell}
                                                    />
                                                ))}
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow className="flex w-full">
                                        <TableCell
                                            colSpan={columns.length}
                                            className="text-center py-6 text-muted-foreground flex-1"
                                        >
                                            No results found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Footer Table */}
                    <div className="overflow-hidden">
                        <Table {...tableProps}>
                            <TableFooter>
                                {table.getFooterGroups().map((footerGroup) => (
                                    <TableRow
                                        key={footerGroup.id}
                                        className="flex w-full bg-indigo-100 font-semibold text-indigo-900"
                                    >
                                        {footerGroup.headers.map((header) => (
                                            <DefaultFooter
                                                key={header.id}
                                                footer={header}
                                            />
                                        ))}
                                    </TableRow>
                                ))}
                            </TableFooter>
                        </Table>
                    </div>
                </div>
            </div>
        </div>
    );
}
