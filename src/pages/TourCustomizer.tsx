import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Share,
  Heart,
  Star,
  MapPin,
  Calendar,
  Check,
  Plus,
  Trash2,
  DollarSign,
  ChevronRight,
  Info,
  Clock,
  Compass,
  Sparkles,
  Search,
  X
} from "lucide-react";
import {
  mockPlaces,
  mockTourPackages,
  mockTourGuides,
  Place,
  TourGuide
} from "../data/mockData";
import { motion, AnimatePresence } from "framer-motion";
import { useSaved } from "../context/SavedContext";

type CustomizerTab = "stays" | "sights" | "dining" | "guides";

export default function TourCustomizer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSaved, toggleSaved } = useSaved();

  const tour = mockTourPackages.find((t) => t.id === id);

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-khmer-cream">
        <div className="text-center p-8 bg-white rounded-3xl shadow-xl">
          <h2 className="text-2xl font-serif font-bold text-khmer-stone mb-4">
            Tour Package not found
          </h2>
          <button
            onClick={() => navigate(-1)}
            className="bg-khmer-stone text-white px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-khmer-gold transition-colors"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  // --- STATE FOR ITINERARY CUSTOMIZATION ---
  const [selectedHotelId, setSelectedHotelId] = useState(
    tour.defaultHotels[0] || null
  );
  const [selectedAttractionIds, setSelectedAttractionIds] = useState(
    tour.defaultAttractions
  );
  const [selectedRestaurantIds, setSelectedRestaurantIds] = useState(
    tour.defaultRestaurants
  );
  const [selectedGuideId, setSelectedGuideId] = useState(
    tour.defaultGuides[0] || null
  );

  const [activeTab, setActiveTab] = useState<CustomizerTab>("stays");
  const [activeModal, setActiveModal] = useState<
    "hotel" | "attraction" | "restaurant" | "guide" | null
  >(null);

  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // --- DERIVED PLACE DETAILS ---
  const hotel = mockPlaces.find((p) => p.id === selectedHotelId);
  const attractions = selectedAttractionIds
    .map((aid) => mockPlaces.find((p) => p.id === aid))
    .filter((p): p is Place => !!p);
  const restaurants = selectedRestaurantIds
    .map((rid) => mockPlaces.find((p) => p.id === rid))
    .filter((p): p is Place => !!p);
  const guide = mockTourGuides.find((g) => g.id === selectedGuideId);

  // --- PRICING SCHEME CALCULATION ---
  const getPlacePriceValue = (place: Place): number => {
    switch (place.priceRange) {
      case "$":
        return 25;
      case "$$":
        return 60;
      case "$$$":
        return 130;
      case "$$$$":
        return 300;
      default:
        return 50;
    }
  };

  const basePrice = tour.basePrice;
  const hotelCost = hotel ? getPlacePriceValue(hotel) * (tour.durationDays - 1) : 0;
  const guideCost = guide ? guide.pricePerDay * tour.durationDays : 0;
  const sightsCost = attractions.reduce((sum, p) => sum + getPlacePriceValue(p) * 0.5, 0);
  const foodCost = restaurants.reduce((sum, p) => sum + getPlacePriceValue(p) * 0.8, 0);

  const totalPrice = Math.round(basePrice + hotelCost + guideCost + sightsCost + foodCost);

  // --- GET OPTIONS FILTERED BY THE TOUR PROVINCE ---
  const availableHotels = mockPlaces.filter(
    (p) =>
      p.category === "Hotels" &&
      p.province === tour.province &&
      p.id !== selectedHotelId
  );

  const availableAttractions = mockPlaces.filter(
    (p) =>
      (p.category === "Attractions" || p.category === "Activities" || p.category === "Events") &&
      p.province === tour.province &&
      !selectedAttractionIds.includes(p.id)
  );

  const availableRestaurants = mockPlaces.filter(
    (p) =>
      p.category === "Restaurants" &&
      p.province === tour.province &&
      !selectedRestaurantIds.includes(p.id)
  );

  const availableGuides = mockTourGuides.filter(
    (g) => g.province === tour.province && g.id !== selectedGuideId
  );

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const scrollLeft = scrollContainerRef.current.scrollLeft;
      const width = scrollContainerRef.current.offsetWidth;
      const index = Math.round(scrollLeft / width);
      setCurrentImageIndex(index);
    }
  };

  return (
    <div className="pb-32 bg-khmer-cream min-h-screen">
      {/* Hero Image / Gallery */}
      <div className="relative h-64 md:h-80">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar h-full w-full"
        >
          {tour.photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`${tour.name} - Photo ${index + 1}`}
              className="w-full h-full object-cover flex-shrink-0 snap-center"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>

        {/* Carousel Indicators */}
        {tour.photos.length > 1 && (
          <div className="absolute top-28 left-0 right-0 flex justify-center gap-1.5 z-10 pointer-events-none">
            {tour.photos.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? "w-4 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        {/* Navigation Controls */}
        <div className="absolute top-0 left-0 right-0 pt-12 px-6 flex justify-between items-center z-10">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors shadow-lg border border-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors shadow-lg border border-white/10">
              <Share className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Title and Meta Information */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-khmer-gold text-khmer-stone text-[9px] font-extrabold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full shadow-lg">
              Customizer
            </span>
            <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full border border-white/20 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {tour.durationDays} Days / {tour.durationDays - 1} Nights
            </span>
          </div>
          <h1 className="text-3xl font-serif font-bold mb-3 leading-tight drop-shadow-lg">
            {tour.name}
          </h1>
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-gray-200">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-khmer-gold text-khmer-gold" />
              <span>{tour.rating}</span>
              <span className="opacity-60 text-[10px]">({tour.reviews})</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-khmer-gold" />
              <span>{tour.province}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Body Details */}
      <div className="px-6 py-8 space-y-8">
        {/* Editor Description */}
        <div className="silk-gradient rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden bg-khmer-pattern">
          <div className="absolute top-0 right-0 w-32 h-32 bg-khmer-gold/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="relative z-10 flex gap-4">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
              <Sparkles className="w-6 h-6 text-khmer-gold" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-khmer-gold uppercase tracking-[0.2em] mb-1 block">
                Itinerary Highlights
              </span>
              <p className="text-sm font-medium leading-relaxed text-white/95">
                {tour.description}
              </p>
            </div>
          </div>
        </div>

        {/* Customizer Section - Tab Controls */}
        <div>
          <h2 className="text-xl font-serif font-bold text-khmer-stone mb-4 flex items-center gap-2">
            <span>Tailor Your Journey</span>
            <span className="text-[10px] text-khmer-gold uppercase tracking-widest bg-khmer-stone/5 px-2.5 py-1 rounded-full border border-khmer-stone/5 font-sans">
              Dynamic Cost
            </span>
          </h2>

          {/* Segment Tabs */}
          <div className="flex bg-white p-1.5 rounded-[22px] shadow-md border border-gray-100 overflow-x-auto hide-scrollbar gap-1">
            {[
              { id: "stays", label: "Stays", icon: "🏨" },
              { id: "sights", label: "Sights", icon: "🏛️" },
              { id: "dining", label: "Dining", icon: "🍜" },
              { id: "guides", label: "Guides", icon: "👨‍💼" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as CustomizerTab)}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shrink-0 ${
                  activeTab === tab.id
                    ? "bg-khmer-stone text-white shadow-md scale-102"
                    : "text-khmer-stone/50 hover:text-khmer-stone/85"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Customizer Content Panels */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              {activeTab === "stays" && (
                <motion.div
                  key="stays"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-4"
                >
                  {hotel ? (
                    <div className="bg-white rounded-[32px] p-5 shadow-lg border border-gray-100 flex gap-4 relative overflow-hidden group">
                      <img
                        src={hotel.photos[0]}
                        alt={hotel.name}
                        className="w-24 h-24 rounded-2xl object-cover shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <h3 className="font-serif font-bold text-khmer-stone text-lg leading-tight">
                            {hotel.name}
                          </h3>
                          <div className="flex items-center gap-1.5 text-xs text-khmer-stone/50 mt-1 font-bold">
                            <Star className="w-3.5 h-3.5 fill-khmer-gold text-khmer-gold" />
                            <span>{hotel.rating}</span>
                            <span>•</span>
                            <span>{hotel.priceRange}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <button
                            onClick={() => setActiveModal("hotel")}
                            className="bg-khmer-cream hover:bg-khmer-stone hover:text-white text-khmer-stone text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-all"
                          >
                            Swap Hotel
                          </button>
                          <button
                            onClick={() => setSelectedHotelId(null)}
                            className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white border-2 border-dashed border-gray-200 rounded-[32px] p-10 text-center space-y-4">
                      <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto text-3xl shadow-inner">
                        🛏️
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-khmer-stone text-lg">
                          No Accommodation Selected
                        </h4>
                        <p className="text-xs text-khmer-stone/40 font-bold uppercase tracking-wider mt-1">
                          Add a hotel to your customized package.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveModal("hotel")}
                        className="bg-khmer-stone text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg hover:bg-khmer-gold transition-all"
                      >
                        Select Hotel
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "sights" && (
                <motion.div
                  key="sights"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center px-2">
                    <span className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-[0.25em]">
                      {attractions.length} Attractions Included
                    </span>
                    <button
                      onClick={() => setActiveModal("attraction")}
                      className="text-xs font-bold text-jungle-green hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add Sight
                    </button>
                  </div>

                  <div className="space-y-3">
                    {attractions.map((sight) => (
                      <div
                        key={sight.id}
                        className="bg-white rounded-3xl p-4 shadow-md border border-gray-50 flex items-center gap-4 group"
                      >
                        <img
                          src={sight.photos[0]}
                          alt={sight.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif font-bold text-khmer-stone text-base truncate">
                            {sight.name}
                          </h4>
                          <p className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-widest mt-0.5">
                            {sight.category} • ⭐ {sight.rating}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            setSelectedAttractionIds((prev) =>
                              prev.filter((id) => id !== sight.id)
                            )
                          }
                          className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all shrink-0"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    ))}

                    {attractions.length === 0 && (
                      <div className="bg-white border-2 border-dashed border-gray-200 rounded-[32px] p-8 text-center">
                        <p className="text-sm text-khmer-stone/50 font-medium">
                          No sightseeing attractions selected. Add temples, parks, or historical sites!
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === "dining" && (
                <motion.div
                  key="dining"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center px-2">
                    <span className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-[0.25em]">
                      {restaurants.length} Dinings Reserved
                    </span>
                    <button
                      onClick={() => setActiveModal("restaurant")}
                      className="text-xs font-bold text-jungle-green hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add Dining
                    </button>
                  </div>

                  <div className="space-y-3">
                    {restaurants.map((rest) => (
                      <div
                        key={rest.id}
                        className="bg-white rounded-3xl p-4 shadow-md border border-gray-50 flex items-center gap-4 group"
                      >
                        <img
                          src={rest.photos[0]}
                          alt={rest.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif font-bold text-khmer-stone text-base truncate">
                            {rest.name}
                          </h4>
                          <p className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-widest mt-0.5">
                            ⭐ {rest.rating} • {rest.priceRange}
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            setSelectedRestaurantIds((prev) =>
                              prev.filter((id) => id !== rest.id)
                            )
                          }
                          className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all shrink-0"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    ))}

                    {restaurants.length === 0 && (
                      <div className="bg-white border-2 border-dashed border-gray-200 rounded-[32px] p-8 text-center">
                        <p className="text-sm text-khmer-stone/50 font-medium">
                          No dining spots selected. Add local restaurants to taste authentic Khmer gastronomy!
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === "guides" && (
                <motion.div
                  key="guides"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-4"
                >
                  {guide ? (
                    <div className="bg-white rounded-[32px] p-5 shadow-lg border border-gray-100 flex gap-4 relative overflow-hidden group">
                      <div className="w-20 h-20 bg-khmer-cream rounded-2xl flex items-center justify-center text-4xl shrink-0 border border-gray-100 shadow-inner">
                        {guide.avatar}
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-serif font-bold text-khmer-stone text-lg leading-tight">
                              {guide.name}
                            </h3>
                            <span className="text-[10px] font-bold text-jungle-green bg-jungle-green/5 px-2 py-0.5 rounded-md border border-jungle-green/10">
                              ${guide.pricePerDay}/day
                            </span>
                          </div>
                          <p className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-widest mt-1">
                            ⭐ {guide.rating} • Speaks {guide.languages.join(", ")}
                          </p>
                          <p className="text-xs text-khmer-stone/60 line-clamp-2 mt-2 leading-relaxed">
                            {guide.bio}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 mt-4">
                          <button
                            onClick={() => setActiveModal("guide")}
                            className="bg-khmer-cream hover:bg-khmer-stone hover:text-white text-khmer-stone text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-all"
                          >
                            Swap Guide
                          </button>
                          <button
                            onClick={() => setSelectedGuideId(null)}
                            className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white border-2 border-dashed border-gray-200 rounded-[32px] p-10 text-center space-y-4">
                      <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto text-3xl shadow-inner">
                        👨‍💼
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-khmer-stone text-lg">
                          No Guide Selected
                        </h4>
                        <p className="text-xs text-khmer-stone/40 font-bold uppercase tracking-wider mt-1">
                          Hire a local certified guide for deeper historical context.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveModal("guide")}
                        className="bg-khmer-stone text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg hover:bg-khmer-gold transition-all"
                      >
                        Find Tour Guide
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Cost Details breakdown summary */}
        <div className="bg-white border border-gray-100 rounded-[32px] p-6 shadow-md space-y-4">
          <h3 className="font-serif font-bold text-lg text-khmer-stone">
            Custom Price Breakdown
          </h3>
          <div className="space-y-2 text-xs font-medium text-khmer-stone/70">
            <div className="flex justify-between">
              <span>Base Tour Package ({tour.durationDays} Days)</span>
              <span className="font-bold text-khmer-stone">${basePrice}</span>
            </div>
            {hotel && (
              <div className="flex justify-between">
                <span>Accommodation: {hotel.name} ({tour.durationDays - 1} Nights)</span>
                <span className="font-bold text-khmer-stone">${hotelCost}</span>
              </div>
            )}
            {guide && (
              <div className="flex justify-between">
                <span>Private Guide: {guide.name} ({tour.durationDays} Days)</span>
                <span className="font-bold text-khmer-stone">${guideCost}</span>
              </div>
            )}
            {attractions.length > 0 && (
              <div className="flex justify-between">
                <span>Cultural Attractions ({attractions.length} places)</span>
                <span className="font-bold text-khmer-stone">${Math.round(sightsCost)}</span>
              </div>
            )}
            {restaurants.length > 0 && (
              <div className="flex justify-between">
                <span>Dining Reservations ({restaurants.length} spots)</span>
                <span className="font-bold text-khmer-stone">${Math.round(foodCost)}</span>
              </div>
            )}
            <div className="border-t border-gray-100 pt-3 flex justify-between text-sm font-bold text-khmer-stone">
              <span>Total Estimated Price</span>
              <span className="text-lg text-jungle-green">${totalPrice}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 pb-safe pt-4 px-6 z-40 shadow-[0_-4px_25px_rgba(0,0,0,0.05)]">
        <div className="max-w-md mx-auto flex items-center justify-between gap-6">
          <div>
            <span className="text-[9px] font-bold text-khmer-stone/40 uppercase tracking-[0.2em] block">
              Estimated Trip Total
            </span>
            <span className="text-2xl font-serif font-bold text-jungle-green leading-none">
              ${totalPrice}
            </span>
          </div>
          <button
            onClick={() => setBookingSuccess(true)}
            className="flex-1 bg-ams-gradient text-white py-4.5 rounded-2xl font-bold text-xs shadow-xl hover:shadow-2xl hover:scale-102 transition-all active:scale-95 text-center uppercase tracking-widest"
          >
            Book Custom Journey
          </button>
        </div>
      </div>

      {/* --- POPUP SELECTOR MODALS (BOTTOM SHEET DRAWER) --- */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-khmer-stone/40 backdrop-blur-sm flex items-end justify-center"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white w-full max-w-md rounded-t-[40px] p-6 shadow-2xl max-h-[75vh] overflow-y-auto pb-safe"
            >
              <div className="flex justify-between items-center mb-6 border-b border-gray-50 pb-4">
                <div>
                  <h3 className="text-xl font-serif font-bold text-khmer-stone">
                    Select {activeModal.charAt(0).toUpperCase() + activeModal.slice(1)}
                  </h3>
                  <p className="text-[9px] font-bold text-khmer-gold uppercase tracking-wider">
                    Available in {tour.province}
                  </p>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-2 bg-khmer-cream rounded-xl text-khmer-stone/40 hover:text-khmer-stone transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Lists Content */}
              <div className="space-y-3 pb-8">
                {activeModal === "hotel" &&
                  (availableHotels.length > 0 ? (
                    availableHotels.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setSelectedHotelId(item.id);
                          setActiveModal(null);
                        }}
                        className="bg-khmer-cream/60 hover:bg-khmer-cream border border-transparent hover:border-khmer-gold/30 rounded-2xl p-4 flex gap-4 cursor-pointer transition-all group"
                      >
                        <img
                          src={item.photos[0]}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                          <h4 className="font-serif font-bold text-khmer-stone text-sm truncate group-hover:text-khmer-gold transition-colors">
                            {item.name}
                          </h4>
                          <span className="text-[10px] text-khmer-stone/50 font-bold uppercase tracking-wider block mt-1">
                            ⭐ {item.rating} • {item.priceRange}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-xs text-khmer-stone/40 font-bold uppercase tracking-wider py-8">
                      No other hotels available in this region.
                    </p>
                  ))}

                {activeModal === "attraction" &&
                  (availableAttractions.length > 0 ? (
                    availableAttractions.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setSelectedAttractionIds((prev) => [...prev, item.id]);
                          setActiveModal(null);
                        }}
                        className="bg-khmer-cream/60 hover:bg-khmer-cream border border-transparent hover:border-khmer-gold/30 rounded-2xl p-4 flex gap-4 cursor-pointer transition-all group"
                      >
                        <img
                          src={item.photos[0]}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                          <h4 className="font-serif font-bold text-khmer-stone text-sm truncate group-hover:text-khmer-gold transition-colors">
                            {item.name}
                          </h4>
                          <span className="text-[10px] text-khmer-stone/50 font-bold uppercase tracking-wider block mt-1">
                            {item.category} • ⭐ {item.rating}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-xs text-khmer-stone/40 font-bold uppercase tracking-wider py-8">
                      No other sights available in this region.
                    </p>
                  ))}

                {activeModal === "restaurant" &&
                  (availableRestaurants.length > 0 ? (
                    availableRestaurants.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setSelectedRestaurantIds((prev) => [...prev, item.id]);
                          setActiveModal(null);
                        }}
                        className="bg-khmer-cream/60 hover:bg-khmer-cream border border-transparent hover:border-khmer-gold/30 rounded-2xl p-4 flex gap-4 cursor-pointer transition-all group"
                      >
                        <img
                          src={item.photos[0]}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                          <h4 className="font-serif font-bold text-khmer-stone text-sm truncate group-hover:text-khmer-gold transition-colors">
                            {item.name}
                          </h4>
                          <span className="text-[10px] text-khmer-stone/50 font-bold uppercase tracking-wider block mt-1">
                            ⭐ {item.rating} • {item.priceRange}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-xs text-khmer-stone/40 font-bold uppercase tracking-wider py-8">
                      No other restaurants available in this region.
                    </p>
                  ))}

                {activeModal === "guide" &&
                  (availableGuides.length > 0 ? (
                    availableGuides.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setSelectedGuideId(item.id);
                          setActiveModal(null);
                        }}
                        className="bg-khmer-cream/60 hover:bg-khmer-cream border border-transparent hover:border-khmer-gold/30 rounded-2xl p-4 flex gap-4 cursor-pointer transition-all group"
                      >
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl border border-gray-150 shadow-sm">
                          {item.avatar}
                        </div>
                        <div className="flex-1 min-w-0 py-0.5 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <h4 className="font-serif font-bold text-khmer-stone text-sm truncate group-hover:text-khmer-gold transition-colors">
                              {item.name}
                            </h4>
                            <span className="text-[10px] font-bold text-jungle-green">
                              ${item.pricePerDay}/day
                            </span>
                          </div>
                          <span className="text-[9px] text-khmer-stone/50 font-bold uppercase tracking-wider mt-1">
                            ⭐ {item.rating} • Speaks {item.languages.join(", ")}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-xs text-khmer-stone/40 font-bold uppercase tracking-wider py-8">
                      No other guides available in this region.
                    </p>
                  ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- BOOKING SUCCESS MODAL --- */}
      <AnimatePresence>
        {bookingSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-khmer-stone/60 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-sm rounded-[40px] p-8 text-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-2 bg-ams-gradient"></div>
              
              <div className="w-20 h-20 bg-jungle-green/10 text-jungle-green rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-jungle-green/5">
                <Check className="w-10 h-10" />
              </div>

              <span className="text-[10px] font-extrabold text-khmer-gold uppercase tracking-[0.25em] block mb-2">
                Booking Confirmed
              </span>
              <h3 className="font-serif font-bold text-3xl text-khmer-stone mb-4">
                Your Journey <br />Awaits
              </h3>
              <p className="text-sm text-khmer-stone/60 leading-relaxed font-medium mb-6">
                Your custom itinerary for **{tour.name}** has been successfully booked. An email confirmation has been sent to your profile.
              </p>

              <div className="bg-khmer-cream border border-gray-100 rounded-2xl p-4 text-left space-y-2.5 mb-8 font-sans">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-khmer-stone/40 uppercase tracking-wider">Itinerary Code</span>
                  <span className="font-bold text-khmer-stone">KH-{(Math.random() * 100000).toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-khmer-stone/40 uppercase tracking-wider">Selected Stays</span>
                  <span className="font-bold text-khmer-stone truncate max-w-[150px]">
                    {hotel ? hotel.name : "None"}
                  </span>
                </div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-khmer-stone/40 uppercase tracking-wider">Private Guide</span>
                  <span className="font-bold text-khmer-stone">
                    {guide ? guide.name : "None"}
                  </span>
                </div>
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-khmer-stone/40 uppercase tracking-wider">Total Charge</span>
                  <span className="font-bold text-jungle-green">${totalPrice}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setBookingSuccess(false);
                  navigate("/");
                }}
                className="w-full bg-khmer-stone text-white py-4.5 rounded-2xl text-xs font-bold uppercase tracking-widest shadow-xl hover:bg-jungle-green transition-all"
              >
                Return to Explore
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
