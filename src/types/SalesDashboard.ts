export interface SaleItem {
  _id: string;
  date: string;
  price: number;
  customerEmail: string;
  customerPhone: string;
  __v: number;
}

export interface TotalSaleItem {
  day: string;
  totalSale: number;
}

export interface SalesResponse {
  results: {
    TotalSales: TotalSaleItem[];
    Sales: SaleItem[];
  };
  pagination: {
    before: string;
    after: string;
  };
}

export interface SalesFiltersType {
  startDate: string;
  endDate: string;
  priceMin: string;
  email: string;
  phone: string;
  sortBy: "date" | "price";
  sortOrder: "asc" | "desc";
  after: string | null;
  before: string | null;
}
