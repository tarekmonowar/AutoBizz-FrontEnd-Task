import { SalesResponse } from "@/types/SalesDashboard";
import { getAuthToken } from "./SalesApi";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://autobizz-425913.uc.r.appspot.com";

export const getLineChartData = async (
  startDate?: string,
  endDate?: string,
): Promise<SalesResponse> => {
  const token = await getAuthToken();

  const params = new URLSearchParams();
  params.append("priceMin", "");
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);

  const response = await fetch(`${API_BASE_URL}/sales?${params.toString()}`, {
    method: "GET",
    headers: {
      "X-AUTOBIZZ-TOKEN": token,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch sales data");
  }

  return response.json();
};
