import { type Cell, flexRender } from "@tanstack/react-table";
import { TableCell } from "@/components/ui/table";

export function DefaultCell<TData>({ cell }: { cell: Cell<TData, unknown> }) {
    return (
        <TableCell
            key={cell.id}
            style={{
                width: cell.column.getSize(),
                flex: `0 0 ${cell.column.getSize()}px`,
            }}
        >
            <span className="whitespace-break-spaces   px-4 py-1  text-ellipsis max-w-full block ">
                {/*className="text-muted-foreground flex-1"*/}
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </span>
        </TableCell>
    );
}
