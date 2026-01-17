import assets from "@/dump/asset-summary.json"

export const dataWithRowTotals = assets.map(item => ({
    ...item,
    total:
        item.working +
        item.defective +
        item.scrap +
        item.movedOut +
        item.receivedIn,
}))

export const columnTotals = dataWithRowTotals.reduce(
    (acc, item) => {
        acc.working += item.working
        acc.defective += item.defective
        acc.scrap += item.scrap
        acc.movedOut += item.movedOut
        acc.receivedIn += item.receivedIn
        acc.total += item.total
        return acc
    },
    {
        working: 0,
        defective: 0,
        scrap: 0,
        movedOut: 0,
        receivedIn: 0,
        total: 0,
    }
)


