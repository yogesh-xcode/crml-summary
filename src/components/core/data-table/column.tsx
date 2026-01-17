import type { ColumnDef } from "@tanstack/react-table";
import type { AssetSummary } from "@/types";

const numberCell = "text-center tabular-nums tracking-tight";

function sum(rows: AssetSummary[], key: keyof AssetSummary): number {
    return rows.reduce((acc, row) => acc + Number(row[key] ?? 0), 0);
}

export const columns: ColumnDef<AssetSummary>[] = [
    {
        accessorKey: "category",
        header: () => <div className="text-center">Category</div>,
        enableSorting: true,
    },
    {
        accessorKey: "name",
        header: "Asset Name",
        enableSorting: true,
    },
    {
        accessorKey: "subCategory",
        header: "Sub Category",
        footer: () => <div className="text-center">TOTAL</div>,
        enableSorting: true,
    },

    {
        accessorKey: "working",
        header: () => <div className="text-center">Working</div>,
        cell: ({ getValue }) => (
            <div className={numberCell}>{getValue<number>()}</div>
        ),
        footer: ({ table }) => {
            const rows = table
                .getFilteredRowModel()
                .rows.map((r) => r.original);
            return <div className={numberCell}>{sum(rows, "working")}</div>;
        },
        enableSorting: true,
    },
    {
        accessorKey: "defective",
        header: () => <div className="text-center">Defective</div>,
        cell: ({ getValue }) => (
            <div className={numberCell}>{getValue<number>()}</div>
        ),
        footer: ({ table }) => {
            const rows = table
                .getFilteredRowModel()
                .rows.map((r) => r.original);
            return <div className={numberCell}>{sum(rows, "defective")}</div>;
        },
        enableSorting: true,
    },
    {
        accessorKey: "scrap",
        header: () => <div className="text-center">Scrap</div>,
        cell: ({ getValue }) => (
            <div className={numberCell}>{getValue<number>()}</div>
        ),
        footer: ({ table }) => {
            const rows = table
                .getFilteredRowModel()
                .rows.map((r) => r.original);
            return <div className={numberCell}>{sum(rows, "scrap")}</div>;
        },
        enableSorting: true,
    },
    {
        accessorKey: "movedOut",
        header: () => <div className="text-center">Moved Out</div>,
        cell: ({ getValue }) => (
            <div className={numberCell}>{getValue<number>()}</div>
        ),
        footer: ({ table }) => {
            const rows = table
                .getFilteredRowModel()
                .rows.map((r) => r.original);
            return <div className={numberCell}>{sum(rows, "movedOut")}</div>;
        },
        enableSorting: true,
    },
    {
        accessorKey: "receivedIn",
        header: () => <div className="text-center">Received In</div>,
        cell: ({ getValue }) => (
            <div className={numberCell}>{getValue<number>()}</div>
        ),
        footer: ({ table }) => {
            const rows = table
                .getFilteredRowModel()
                .rows.map((r) => r.original);
            return <div className={numberCell}>{sum(rows, "receivedIn")}</div>;
        },
        enableSorting: true,
    },
    {
        accessorKey: "total",
        header: () => <div className="text-center">Total</div>,
        cell: ({ getValue }) => (
            <div className="text-center font-semibold tabular-nums">
                {getValue<number>()}
            </div>
        ),
        footer: ({ table }) => {
            const rows = table
                .getFilteredRowModel()
                .rows.map((r) => r.original);
            return (
                <div className="text-center font-semibold tabular-nums">
                    {sum(rows, "total")}
                </div>
            );
        },
        enableSorting: true,
    },
];
