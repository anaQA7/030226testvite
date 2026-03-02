import { useState, useEffect, useCallback } from 'react';
import { DateRange } from 'react-day-picker';
import { Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SearchBar } from './SearchBar';
import { CategoryFilter } from './CategoryFilter';
import { FilterBar } from './FilterBar';
import { PropertyCard } from './PropertyCard';
import { PropertyModal } from './PropertyModal';
import { Property, CategoryType, FilterOptions } from '@/types/property';
import { mockProperties } from '@/data/mockProperties';
import { Skeleton } from '@/components/ui/skeleton';

export function PropertyExplorer() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 2000],
    rooms: null,
    amenities: []
  });
  const [savedProperties, setSavedProperties] = useState<Set<string>>(new Set());
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [displayCount, setDisplayCount] = useState(12);

  // Filter properties based on category and filters
  const applyFilters = useCallback(() => {
    let filtered = [...properties];

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Price filter
    filtered = filtered.filter(p => 
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Rooms filter
    if (filters.rooms !== null) {
      filtered = filtered.filter(p => p.bedrooms >= filters.rooms!);
    }

    setFilteredProperties(filtered);
  }, [properties, selectedCategory, filters]);

  useEffect(() => {
    setIsLoading(true);
    // Simulate loading delay for smooth transitions
    const timeout = setTimeout(() => {
      applyFilters();
      setIsLoading(false);
    }, 200);

    return () => clearTimeout(timeout);
  }, [applyFilters]);

  const handleSearch = (destination: string, dates: DateRange | undefined, guests: number) => {
    // In a real app, this would trigger an API call
    console.log('Search:', { destination, dates, guests });
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  const handleSaveProperty = (id: string) => {
    setSavedProperties(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      // Persist to localStorage
      localStorage.setItem('savedProperties', JSON.stringify([...newSet]));
      return newSet;
    });
  };

  // Load saved properties from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('savedProperties');
    if (saved) {
      setSavedProperties(new Set(JSON.parse(saved)));
    }
  }, []);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 500 &&
        !isLoading &&
        displayCount < filteredProperties.length
      ) {
        setDisplayCount(prev => Math.min(prev + 12, filteredProperties.length));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoading, displayCount, filteredProperties.length]);

  const displayedProperties = filteredProperties.slice(0, displayCount);

  return (
    <div className="min-h-screen bg-[#FEFEFE] noise-texture">
      {/* Hero Section */}
      <div className="pt-8 pb-12 px-6 lg:px-10 xl:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h1 
              className="text-5xl lg:text-6xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Find your next stay
            </h1>
            <p className="text-lg text-[#717171] max-w-2xl mx-auto">
              Discover unique accommodations and experiences around the world
            </p>
          </div>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {/* Category Filter */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Filter Bar */}
      <FilterBar filters={filters} onFiltersChange={setFilters} />

      {/* Properties Grid */}
      <div className="max-w-[1760px] mx-auto px-6 lg:px-10 xl:px-20 py-10">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-600">
            {filteredProperties.length} stay{filteredProperties.length !== 1 ? 's' : ''}
          </p>
          <Button variant="outline" className="rounded-full">
            <Map className="w-4 h-4 mr-2" />
            Show map
          </Button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[4/3] rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No properties found</p>
            <p className="text-gray-400 mt-2">Try adjusting your filters</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayedProperties.map((property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onSave={handleSaveProperty}
                  isSaved={savedProperties.has(property.id)}
                  onClick={setSelectedProperty}
                  index={index}
                />
              ))}
            </div>

            {/* Skeleton placeholders for loading more */}
            {displayCount < filteredProperties.length && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
                {Array.from({ length: Math.min(4, filteredProperties.length - displayCount) }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="aspect-[4/3] rounded-xl" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Property Modal */}
      <PropertyModal
        property={selectedProperty}
        isOpen={selectedProperty !== null}
        onClose={() => setSelectedProperty(null)}
        onSave={handleSaveProperty}
        isSaved={selectedProperty ? savedProperties.has(selectedProperty.id) : false}
      />
    </div>
  );
}
