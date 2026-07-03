import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockPlaces } from "../data/mockData";
import {
  ArrowLeft,
  Share,
  Heart,
  MapPin,
  Star,
  Phone,
  Globe,
  Mail,
  Navigation,
  Calendar,
  Info,
} from "lucide-react";
import { useSaved } from "../context/SavedContext";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const place = mockPlaces.find((p) => p.id === id);
  const { isSaved, toggleSaved } = useSaved();

  if (!place) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Place not found
          </h2>
          <button
            onClick={() => navigate(-1)}
            className="text-emerald-600 font-medium"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const saved = isSaved(place.id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const scrollLeft = scrollContainerRef.current.scrollLeft;
      const width = scrollContainerRef.current.offsetWidth;
      const index = Math.round(scrollLeft / width);
      setCurrentImageIndex(index);
    }
  };

  return (
    <div className="pb-24 bg-khmer-cream min-h-screen">
      {/* Hero Image & Header */}
      <div className="relative h-72 md:h-96">
        <div 
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar h-full w-full"
        >
          {place.photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`${place.name} - Photo ${index + 1}`}
              className="w-full h-full object-cover flex-shrink-0 snap-center"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
        
        {/* Carousel Indicators */}
        {place.photos.length > 1 && (
          <div className="absolute top-32 left-0 right-0 flex justify-center gap-1.5 z-10 pointer-events-none">
            {place.photos.map((_, index) => (
              <div 
                key={index} 
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? "w-4 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        {/* Top Nav */}
        <div className="absolute top-0 left-0 right-0 pt-12 px-4 flex justify-between items-center z-10">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <Share className="w-5 h-5" />
            </button>
            <button
              onClick={() => toggleSaved(place)}
              className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${saved ? "fill-red-500 text-red-500" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Title Area */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-jungle-green text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full shadow-lg">
              {place.category}
            </span>
            <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/20">
              {place.priceRange}
            </span>
          </div>
          <h1 className="text-4xl font-serif font-bold mb-3 leading-tight drop-shadow-lg">
            {place.name}
          </h1>
          <div className="flex items-center gap-6 text-sm font-bold uppercase tracking-widest text-gray-200">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-khmer-gold text-khmer-gold" />
              <span className="text-white">{place.rating}</span>
              <span className="opacity-60 text-xs">
                ({place.reviews.toLocaleString()})
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-khmer-gold" />
              <span className="text-white">{place.province}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8 space-y-10">
        {/* AMS Editorial Summary */}
        <div className="silk-gradient rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden bg-khmer-pattern">
          <div className="absolute top-0 right-0 w-32 h-32 bg-khmer-gold/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 fill-khmer-gold text-khmer-gold drop-shadow-sm" />
              <span className="text-[10px] font-bold text-khmer-gold uppercase tracking-[0.2em] drop-shadow-sm">
                AMS Editorial Pick
              </span>
            </div>
            <p className="text-lg font-serif italic leading-relaxed drop-shadow-md">
              "{place.editorialSummary}"
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <button className="flex-1 bg-ams-gradient text-white py-4 rounded-2xl font-bold text-sm shadow-xl hover:shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-2 uppercase tracking-widest">
            {place.category === "Hotels" ? (
              <Calendar className="w-4 h-4" />
            ) : (
              <Info className="w-4 h-4" />
            )}
            {place.category === "Hotels"
              ? "Book Now"
              : place.category === "Restaurants"
                ? "Reserve"
                : "Tickets"}
          </button>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${place.location.lat},${place.location.lng}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 bg-white text-gray-900 border border-gray-200 py-4 rounded-2xl font-bold text-sm shadow-md hover:bg-gray-50 transition-all active:scale-95 flex items-center justify-center gap-2 uppercase tracking-widest"
          >
            <Navigation className="w-4 h-4 text-jungle-green" />
            Go
          </a>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-xl font-serif font-bold text-gray-900 mb-4">
            The Story
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed font-medium">
            {place.description}
          </p>
        </div>

        {/* Tags */}
        <div>
          <h2 className="text-xl font-serif font-bold text-gray-900 mb-4">
            Highlights
          </h2>
          <div className="flex flex-wrap gap-2">
            {place.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-50 border border-gray-100 text-gray-600 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Location & Contact */}
        <div>
          <h2 className="text-xl font-serif font-bold text-gray-900 mb-4">
            Location & Contact
          </h2>
          <div className="bg-white border border-gray-100 rounded-[32px] p-6 shadow-lg space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-jungle-green/5 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-jungle-green" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 leading-tight">
                  {place.location.address}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${place.location.lat},${place.location.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-bold text-jungle-green mt-2 uppercase tracking-widest hover:underline block"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {(place.contact.phone ||
              place.contact.website ||
              place.contact.email) && (
              <div className="border-t border-gray-100 pt-6 space-y-4">
                {place.contact.phone && (
                  <div className="flex items-center gap-4 text-sm font-bold text-gray-600">
                    <Phone className="w-4 h-4 text-jungle-green" />
                    <span>{place.contact.phone}</span>
                  </div>
                )}
                {place.contact.website && (
                  <div className="flex items-center gap-4 text-sm font-bold">
                    <Globe className="w-4 h-4 text-jungle-green" />
                    <a
                      href={place.contact.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-jungle-green hover:underline truncate"
                    >
                      {place.contact.website.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                )}
                {place.contact.email && (
                  <div className="flex items-center gap-4 text-sm font-bold text-gray-600">
                    <Mail className="w-4 h-4 text-jungle-green" />
                    <span>{place.contact.email}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Photos */}
        <div>
          <h2 className="text-xl font-serif font-bold text-gray-900 mb-4">
            Gallery
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {place.photos.map((photo, i) => (
              <img
                key={i}
                src={photo}
                alt={`${place.name} ${i + 1}`}
                className={`w-full object-cover rounded-[24px] shadow-md ${i === 0 ? "col-span-2 h-56" : "h-40"}`}
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
