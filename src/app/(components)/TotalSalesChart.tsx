"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { getLineChartData } from "../services/LineChartApi";
import { Label } from "@/components/ui/label";

export default function TotalSalesChart() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const today = new Date().toISOString().split("T")[0];

  // React Query to fetch chart data
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["lineChartData", startDate, endDate],
    queryFn: () =>
      getLineChartData(startDate || undefined, endDate || undefined),
  });

  const handleFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    refetch();
  };
  const totalSales = data?.results?.TotalSales ?? [];

  return (
    <div className="bg-slate-100 py-20 ">
      <div className="max-w-[1382px] mx-auto w-full p-4">
        <div className="flex flex-col md:flex-row justify-between mb-5">
          <h2 className="text-xl md:text-3xl font-bold text-[#24640a] mb-4">
            Total Sales Over Time :
          </h2>

          {/* Date Filter */}
          <form className="flex gap-2 mb-4" onSubmit={handleFilterSubmit}>
            <div>
              <Label htmlFor="startDate" className="text-md font-bold">
                Start Date :
              </Label>
              <input
                type="date"
                defaultValue="2024-01-01"
                onChange={(e) => setStartDate(e.target.value)}
                className="border rounded px-2 py-1 bg-slate-200 mt-1"
                placeholder="Start Date"
              />
            </div>
            <div>
              <Label htmlFor="endDate" className="text-md font-bold">
                End Date :
              </Label>
              <input
                type="date"
                defaultValue={today}
                onChange={(e) => setEndDate(e.target.value)}
                className="border rounded px-2 py-1 bg-slate-200 mt-1"
                placeholder="End Date"
              />
            </div>
          </form>
        </div>

        {/* Chart */}
        {isLoading ? (
          <div className="animate-pulse space-y-3 pt-1">
            {/* Skeleton for chart area */}
            <div className="w-full h-[460px] bg-gray-300 rounded"></div>

            {/* Skeleton for title */}
            <div className="text-center mb-4 mt-10">
              <div className="w-1/3 h-6 bg-gray-300 mx-auto rounded"></div>
            </div>
          </div>
        ) : error ? (
          <p className="text-red-500">Failed to load chart data</p>
        ) : (
          <div>
            <ResponsiveContainer width="100%" height={500}>
              <LineChart data={totalSales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis
                  domain={[
                    (dataMin: number) => dataMin * 0.9,
                    (dataMax: number) => dataMax * 1.1,
                  ]}
                />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="totalSale"
                  stroke="#24640a"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>

            <div className="text-center mt-3">
              <h2 className="text-xl font-bold text-gray-600 mb-4">
                Total Sales Over Time
              </h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
