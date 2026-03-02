import { Waves, Home, TrendingUp, Trees, Waves as Pool, Mountain, Palette, Sparkles, Palmtree } from 'lucide-react';
import { CategoryType } from '@/types/property';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selectedCategory: CategoryType;
  onCategoryChange: (category: CategoryType) => void;
}

const categories = [
  { name: 'All' as CategoryType, icon: Home },
  { name: 'Beachfront' as CategoryType, icon: Waves },
  { name: 'Cabins' as CategoryType, icon: Home },
  { name: 'Trending' as CategoryType, icon: TrendingUp },
  { name: 'Countryside' as CategoryType, icon: Trees },
  { name: 'Amazing pools' as CategoryType, icon: Pool },
  { name: 'Lakefront' as CategoryType, icon: Waves },
  { name: 'Design' as CategoryType, icon: Palette },
  { name: 'OMG!' as CategoryType, icon: Sparkles },
  { name: 'Tropical' as CategoryType, icon: Palmtree },
];

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-[1760px] mx-auto px-6 lg:px-10 xl:px-20">
        <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide py-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.name;
            
            return (
              <button
                key={category.name}
                onClick={() => onCategoryChange(category.name)}
                className={cn(
                  "flex flex-col items-center gap-2 min-w-fit pb-3 border-b-2 transition-all duration-200 hover:border-gray-300",
                  isSelected
                    ? "border-[#FF385C] text-gray-900"
                    : "border-transparent text-gray-500 hover:text-gray-900"
                )}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-semibold whitespace-nowrap">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
