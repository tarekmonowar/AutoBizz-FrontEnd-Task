import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SaleItem } from "@/types/SalesDashboard";
import { ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";

interface SalesTableProps {
  sales: SaleItem[];
  isLoading: boolean;
  onSortChange: (sortBy: "date" | "price") => void;
  onPageChange: (direction: "next" | "prev") => void;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export const SalesTable = ({
  sales,
  isLoading,
  onSortChange,
  onPageChange,
  hasNextPage,
  hasPrevPage,
}: SalesTableProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };

  return (
    <Card className="p-6 bg-slate-100 rounded-md border border-gray-300 [box-shadow:rgba(9,30,66,0.25)_0px_1px_1px,rgba(9,30,66,0.13)_0px_0px_1px_1px] xl:min-h-[70vh]">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-2xl font-bold text-[#27680e]">
          Sales Data Table :
        </h2>
      </div>

      <div className="rounded-md border">
        <Table className="w-full">
          <TableHeader>
            <TableRow className="bg-gray-200 hover:bg-gray-200  border-b border-gray-400">
              <TableHead>
                <button
                  onClick={() => onSortChange("date")}
                  className="flex items-center gap-2 hover:text-green-900 text-green-800 font-semibold text-lg cursor-pointer hover:bg-gray-300 px-11 py-0.5 rounded"
                >
                  Date
                  <ArrowUpDown className="h-5 w-5" />
                </button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onSortChange("price")}
                  className="flex items-center font-semibold gap-1 hover:text-green-900 text-green-800 text-lg cursor-pointer hover:bg-gray-300  rounded -ml-3"
                >
                  Price
                  <ArrowUpDown className="h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead className="  text-green-800 text-lg font-semibold">
                Customer Email
              </TableHead>
              <TableHead className="  text-green-800 text-lg text-center font-semibold">
                Phone Number
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              [...Array(58)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell className="py-1">
                    <div className="h-6 animate-pulse bg-slate-300 rounded" />
                  </TableCell>
                  <TableCell className="py-1">
                    <div className="h-6 animate-pulse bg-slate-300 rounded" />
                  </TableCell>
                  <TableCell className="py-1">
                    <div className="h-6 animate-pulse bg-slate-300 rounded" />
                  </TableCell>
                  <TableCell className="py-1">
                    <div className="h-6 animate-pulse bg-slate-300 rounded" />
                  </TableCell>
                </TableRow>
              ))
            ) : sales.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center text-muted-foreground"
                >
                  <div className="py-4 text-lg">
                    No sales data found with this filter
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              sales.map((sale) => (
                <TableRow key={sale._id}>
                  <TableCell className="py-2 text-[15px] font-semibold">
                    {formatDate(sale.date)}
                  </TableCell>
                  <TableCell className="py-2 text-[15px] font-semibold">
                    {formatPrice(sale.price)}
                  </TableCell>
                  <TableCell className="py-2 text-[15px] font-semibold">
                    {sale.customerEmail}
                  </TableCell>
                  <TableCell className="py-2 text-[15px] font-semibold text-center">
                    {sale.customerPhone}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex gap-2 ml-auto">
        <button
          className="rounded-md border border-[#2B7A0B] bg-[#2B7A0B] text-white text-xs xl:text-base py-1 px-3 tracking-wider  transition-transform duration-75 hover:scale-95 focus:outline-none flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer "
          onClick={() => onPageChange("prev")}
          disabled={!hasPrevPage}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>
        <button
          className="rounded-md border border-[#2B7A0B] bg-[#2B7A0B] text-white text-xs xl:text-base py-1 px-3 tracking-wider  transition-transform duration-75 hover:scale-95 focus:outline-none flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          onClick={() => onPageChange("next")}
          disabled={!hasNextPage}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </Card>
  );
};
