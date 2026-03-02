import { useState, useEffect } from 'react';
import { Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Property } from '@/types/property';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface PropertyCardProps {
  property: Property;
  onSave: (id: string) => void;
  isSaved: boolean;
  onClick: (property: Property) => void;
  index: number;
}

export function PropertyCard({ property, onSave, isSaved, onClick, index }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => 
        prev === property.images.length - 1 ? 0 : prev + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [isHovered, property.images.length]);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSave(property.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group cursor-pointer"
      onClick={() => onClick(property)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-gray-100">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white hover:scale-110 transition-all duration-200"
        >
          <Heart
            className={cn(
              "w-5 h-5 transition-all duration-200",
              isSaved ? "fill-[#FF385C] text-[#FF385C]" : "text-gray-700"
            )}
          />
        </button>

        {/* Navigation Buttons */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 hover:bg-white transition-all duration-200"
            >
              <ChevronLeft className="w-4 h-4 text-gray-900" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 hover:bg-white transition-all duration-200"
            >
              <ChevronRight className="w-4 h-4 text-gray-900" />
            </button>
          </>
        )}

        {/* Image Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {property.images.map((_, idx) => (
            <div
              key={idx}
              className={cn(
                "w-1.5 h-1.5 rounded-full transition-all duration-200",
                idx === currentImageIndex
                  ? "bg-white w-2"
                  : "bg-white/50"
              )}
            />
          ))}
        </div>

        {/* Superhost Badge */}
        {property.isSuperhost && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-white rounded-lg text-xs font-semibold shadow-sm">
            SUPERHOST
          </div>
        )}
      </div>

      {/* Property Info */}
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 text-[15px] leading-tight line-clamp-1">
            {property.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-3.5 h-3.5 fill-gray-900 text-gray-900" />
            <span className="text-sm font-semibold">{property.rating}</span>
          </div>
        </div>
        
        <p className="text-[#717171] text-[15px] line-clamp-1">
          {property.title}
        </p>
        
        <p className="text-[#717171] text-[15px]">
          {property.guests} guests · {property.bedrooms} bedroom{property.bedrooms > 1 ? 's' : ''}
        </p>
        
        <div className="pt-1">
          <span className="font-semibold text-gray-900">${property.price}</span>
          <span className="text-[#717171] text-[15px]"> night</span>
        </div>
      </div>
    </motion.div>
  );
}
