"use client";
import { SalesFiltersType } from "@/types/SalesDashboard";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { getSalesData } from "../services/SalesApi";
import { SalesFilters } from "./SalesFilters";
import { SalesTable } from "./SalesTable";

export default function AutoBizzDashboard() {
  const [filters, setFilters] = useState<SalesFiltersType>({
    startDate: "2025-01-01",
    endDate: "2025-01-01",
    priceMin: "",
    email: "",
    phone: "",
    sortBy: "date",
    sortOrder: "asc",
    after: null,
    before: null,
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ["sales", filters],
    queryFn: () => getSalesData(filters),
    retry: 2,
  });

  console.log(data);

  useEffect(() => {
    if (error) {
      console.log("Failed to fetch sales data. Please try again.", error);
    }
  }, [error]);

  const handleFilterChange = (newFilters: Partial<SalesFiltersType>) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      after: null,
      before: null,
    }));
  };

  const handleSortChange = (sortBy: "date" | "price") => {
    setFilters((prev) => ({
      ...prev,
      sortBy,
      sortOrder:
        prev.sortBy === sortBy && prev.sortOrder === "asc" ? "desc" : "asc",
      after: null,
      before: null,
    }));
  };

  const handlePageChange = (direction: "next" | "prev") => {
    if (!data?.pagination) return;

    setFilters((prev) => ({
      ...prev,
      after: direction === "next" ? data.pagination.after : null,
      before: direction === "prev" ? data.pagination.before : null,
    }));
  };

  return (
    <div className="bg-slate-100 min-h-screen p-4">
      <div className="max-w-[1450px] mx-auto w-full pt-10">
        {/* Heading */}
        <div>
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-[#24640a] mb-2">
              AutoBizz Sales Analytics
            </h1>
            <p className="text-muted-foreground">
              Monitor and analyze your sales data
            </p>
          </header>
        </div>
        {/* Sales Data Table */}
        <div className="flex">
          {/* SideBar */}
          <div className=" w-40 sm:w-52 md:w-72 xl:w-96  text-black  h-[70vh] mb-5 rounded-sm  py-2 shrink-0 sticky top-32 self-start [box-shadow:rgba(9,30,66,0.25)_0px_1px_1px,rgba(9,30,66,0.13)_0px_0px_1px_1px]">
            <SalesFilters
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          </div>
          {/* Main Content */}
          <div className="flex-1 lg:pl-5 pb-5">
            <SalesTable
              sales={data?.results?.Sales ?? []}
              isLoading={isLoading}
              onSortChange={handleSortChange}
              onPageChange={handlePageChange}
              hasNextPage={
                (data?.results?.Sales?.length ?? 0) === 50 &&
                !!data?.pagination?.after
              }
              hasPrevPage={!(filters.after == null && filters.before == null)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
