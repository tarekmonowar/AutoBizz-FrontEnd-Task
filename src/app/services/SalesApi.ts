import { SalesFiltersType, SalesResponse } from "@/types/SalesDashboard";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://autobizz-425913.uc.r.appspot.com";

let cachedToken: string | null = null;
let tokenExpiry: number | null = null;

export const getAuthToken = async (): Promise<string> => {
  if (cachedToken && tokenExpiry && Date.now() < tokenExpiry) {
    return cachedToken;
  }

  const response = await fetch(`${API_BASE_URL}/getAuthorize`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      tokenType: "frontEndTest",
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to get authorization token");
  }

  const data = await response.json();

  console.log("api get token result", data);

  cachedToken = data.token;
  tokenExpiry = Date.now() + (data.expire - 300) * 1000;

  return data.token;
};

export const getSalesData = async (
  filters: SalesFiltersType,
): Promise<SalesResponse> => {
  const token = await getAuthToken();

  console.log(filters);

  const params = new URLSearchParams();
  params.append("startDate", filters.startDate);
  params.append("endDate", filters.endDate);
  params.append("priceMin", filters.priceMin);
  params.append("email", filters.email);
  params.append("phone", filters.phone);
  params.append("sortBy", filters.sortBy);
  params.append("sortOrder", filters.sortOrder);
  params.append("after", filters.after ?? "");
  params.append("before", filters.before ?? "");

  console.log("Request URL:", `${API_BASE_URL}/sales?${params.toString()}`);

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
