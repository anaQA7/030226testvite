import { useState } from 'react';
import { X, Star, Users, Home, Bed, Bath, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { Property } from '@/types/property';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface PropertyModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string) => void;
  isSaved: boolean;
}

export function PropertyModal({ property, isOpen, onClose, onSave, isSaved }: PropertyModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto p-0">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Gallery */}
        <div className="relative aspect-[16/9] bg-gray-100">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          
          {/* Navigation */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-gray-900/80 backdrop-blur-sm text-white rounded-full text-sm font-medium">
            {currentImageIndex + 1} / {property.images.length}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Fraunces, serif' }}>
                  {property.title}
                </h1>
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-gray-900 text-gray-900" />
                    <span className="font-semibold">{property.rating}</span>
                    <span className="text-gray-500">({property.reviewCount} reviews)</span>
                  </div>
                  <span className="text-gray-500">·</span>
                  <span className="underline font-semibold">{property.location}</span>
                </div>
              </div>
              <button
                onClick={() => onSave(property.id)}
                className="p-3 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Heart
                  className={cn(
                    "w-6 h-6 transition-all",
                    isSaved ? "fill-[#FF385C] text-[#FF385C]" : "text-gray-700"
                  )}
                />
              </button>
            </div>
            
            {property.isSuperhost && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg text-sm">
                <span className="font-semibold">Hosted by {property.host}</span>
                <span className="text-gray-500">·</span>
                <span className="text-[#FF385C] font-semibold">Superhost</span>
              </div>
            )}
          </div>

          <Separator />

          {/* Property Details */}
          <div className="grid grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-semibold text-sm">{property.guests} guests</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Home className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-semibold text-sm">{property.bedrooms} bedrooms</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Bed className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-semibold text-sm">{property.beds} beds</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Bath className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-semibold text-sm">{property.bathrooms} baths</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Fraunces, serif' }}>
              About this place
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {property.description}
            </p>
          </div>

          <Separator />

          {/* Amenities */}
          <div>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'Fraunces, serif' }}>
              What this place offers
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {property.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3 text-gray-700">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                  </div>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Widget */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 -mx-8 px-8 py-6 mt-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold">${property.price}</span>
                  <span className="text-gray-600">night</span>
                </div>
                <div className="flex items-center gap-1 text-sm mt-1">
                  <Star className="w-3.5 h-3.5 fill-gray-900 text-gray-900" />
                  <span className="font-semibold">{property.rating}</span>
                  <span className="text-gray-500">({property.reviewCount} reviews)</span>
                </div>
              </div>
              <Button
                size="lg"
                className="bg-[#FF385C] hover:bg-[#E31C5F] text-white font-semibold px-8 transition-all duration-200 hover:scale-98"
              >
                Reserve
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
