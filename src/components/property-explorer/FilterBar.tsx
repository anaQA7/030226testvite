import { useState } from 'react';
import { SlidersHorizontal, DollarSign, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { FilterOptions } from '@/types/property';

interface FilterBarProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
}

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handlePriceChange = (value: number[]) => {
    setLocalFilters(prev => ({
      ...prev,
      priceRange: [value[0], value[1]] as [number, number]
    }));
  };

  const handleRoomsChange = (rooms: number | null) => {
    setLocalFilters(prev => ({
      ...prev,
      rooms
    }));
  };

  const applyFilters = () => {
    onFiltersChange(localFilters);
  };

  const hasActiveFilters = 
    filters.priceRange[0] !== 0 || 
    filters.priceRange[1] !== 2000 || 
    filters.rooms !== null;

  return (
    <div className="border-b border-gray-200 bg-white/90 backdrop-blur-xl sticky top-[73px] z-30 shadow-sm">
      <div className="max-w-[1760px] mx-auto px-6 lg:px-10 xl:px-20 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Price Filter */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="rounded-full border-gray-300 hover:border-gray-900 transition-all"
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  Price range
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80" align="start">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4">Price range</h3>
                    <div className="flex items-center justify-between mb-2 text-sm">
                      <span className="text-gray-600">Min: ${localFilters.priceRange[0]}</span>
                      <span className="text-gray-600">Max: ${localFilters.priceRange[1]}</span>
                    </div>
                    <Slider
                      min={0}
                      max={2000}
                      step={50}
                      value={localFilters.priceRange}
                      onValueChange={handlePriceChange}
                      className="my-4"
                    />
                  </div>
                  <Separator />
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setLocalFilters(prev => ({
                        ...prev,
                        priceRange: [0, 2000]
                      }))}
                    >
                      Clear
                    </Button>
                    <Button
                      onClick={applyFilters}
                      className="bg-[#FF385C] hover:bg-[#E31C5F] text-white"
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* Rooms Filter */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="rounded-full border-gray-300 hover:border-gray-900 transition-all"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Rooms
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80" align="start">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4">Bedrooms</h3>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant={localFilters.rooms === null ? "default" : "outline"}
                        onClick={() => handleRoomsChange(null)}
                        className={localFilters.rooms === null ? "bg-[#FF385C] hover:bg-[#E31C5F]" : ""}
                      >
                        Any
                      </Button>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <Button
                          key={num}
                          variant={localFilters.rooms === num ? "default" : "outline"}
                          onClick={() => handleRoomsChange(num)}
                          className={localFilters.rooms === num ? "bg-[#FF385C] hover:bg-[#E31C5F]" : ""}
                        >
                          {num}+
                        </Button>
                      ))}
                    </div>
                  </div>
                  <Separator />
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setLocalFilters(prev => ({
                        ...prev,
                        rooms: null
                      }))}
                    >
                      Clear
                    </Button>
                    <Button
                      onClick={applyFilters}
                      className="bg-[#FF385C] hover:bg-[#E31C5F] text-white"
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Clear All Filters */}
          {hasActiveFilters && (
            <Button
              variant="ghost"
              onClick={() => {
                const defaultFilters: FilterOptions = {
                  priceRange: [0, 2000],
                  rooms: null,
                  amenities: []
                };
                setLocalFilters(defaultFilters);
                onFiltersChange(defaultFilters);
              }}
              className="text-sm underline"
            >
              Clear all
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
