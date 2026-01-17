import { flexRender, type Header } from "@tanstack/react-table";
import { TableFooter } from "@/components/ui/table";
import { cn } from "@/lib/utils";

export function DefaultFooter<TData>({
    footer,
}: {
    footer: Header<TData, unknown>;
}) {
    return (
        <TableFooter
            key={footer.column.id}
            colSpan={footer.colSpan}
            // className={cn("relative font-semibold text-left p-2 bg-background")}
            onClick={
                footer.column.getCanSort()
                    ? footer.column.getToggleSortingHandler()
                    : undefined
            }
            className={cn(
                "px-4 py-3 font-semibold text-indigo-800 select-none flex-1",
                footer.column.getCanSort() &&
                    "cursor-pointer hover:text-indigo-900",
            )}
            style={{
                width: footer.column.getSize(),
                flex: `0 0 ${footer.column.getSize()}px`,
            }}
        >
            <td className="whitespace-nowrap overflow-hidden text-ellipsis max-w-full">
                {flexRender(
                    footer.column.columnDef.footer,
                    footer.getContext(),
                )}
            </td>
        </TableFooter>
    );
}

export default DefaultFooter;
