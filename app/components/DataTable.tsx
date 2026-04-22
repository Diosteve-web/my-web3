// ❌ remove this line → "use client";

import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/table";

function DataTable<T>({
  columns,
  data,
  rowKey,
  tableClassName,
  headerRowClassName,
  headerCellClassName,
  bodyRowClassName,
  bodyCellClassName,
}: DataTableProps<T>) {
  return (
    <Table className={tableClassName}>
      <TableHeader>
        <TableRow className={headerRowClassName}>
          {columns.map((col, i) => (
            <TableHead
              key={i}
              className={cn(col.headClassName, headerCellClassName)}
            >
              {col.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row, rowIndex) => (
          <TableRow key={rowKey(row, rowIndex)} className={bodyRowClassName}>
            {columns.map((col, colIndex) => (
              <TableCell
                key={colIndex}
                className={cn(col.cellClassName, bodyCellClassName)}
              >
                {col.cell(row, rowIndex)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default DataTable;