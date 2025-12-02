import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SalesFiltersType } from "@/types/SalesDashboard";

interface SalesFiltersProps {
  filters: SalesFiltersType;
  onFilterChange: (filters: Partial<SalesFiltersType>) => void;
  onResetFilters: () => void;
}

export const SalesFilters = ({
  filters,
  onFilterChange,
  onResetFilters,
}: SalesFiltersProps) => {
  return (
    <div className="p-3 md:p-6 rounded-lg w-full">
      <div className="space-y-2 mb-4">
        <Label htmlFor="phone" className="text-md md:text-lg font-bold">
          Phone Number :
        </Label>
        <Input
          id="phone"
          type="tel"
          placeholder="Phone"
          value={filters.phone}
          onChange={(e) => onFilterChange({ phone: e.target.value })}
          className="rounded-sm bg-slate-200"
        />
      </div>
      <div className="flex justify-between flex-col xl:flex-row">
        <div className="space-y-2 mb-4">
          <Label htmlFor="startDate" className="text-md md:text-lg font-bold">
            Start Date :
          </Label>
          <Input
            id="startDate"
            type="date"
            value={filters.startDate}
            onChange={(e) => onFilterChange({ startDate: e.target.value })}
            className="rounded-sm bg-slate-200"
          />
        </div>

        <div className="space-y-2 mb-4">
          <Label htmlFor="endDate" className="text-md md:text-lg font-bold">
            End Date :
          </Label>
          <Input
            id="endDate"
            type="date"
            value={filters.endDate}
            onChange={(e) => onFilterChange({ endDate: e.target.value })}
            className="rounded-sm bg-slate-200"
          />
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <Label htmlFor="priceMin" className="text-md md:text-lg font-bold">
          Minimum Price :
        </Label>
        <Input
          id="priceMin"
          type="number"
          placeholder="Minimum Price"
          value={filters.priceMin}
          onChange={(e) => onFilterChange({ priceMin: e.target.value })}
          className="rounded-sm bg-slate-200"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-md md:text-lg font-bold">
          Customer Email :
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="Email"
          value={filters.email}
          onChange={(e) => onFilterChange({ email: e.target.value })}
          className="rounded-sm bg-slate-200"
        />
      </div>
      <div>
        <button
          onClick={onResetFilters}
          className="px-3 py-1 bg-[#24640a] text-white rounded mt-5 xl:mt-6 cursor-pointer hover:bg-[#1e5208]"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
