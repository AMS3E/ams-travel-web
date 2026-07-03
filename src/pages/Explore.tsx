import React, { useState, useMemo } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  Star,
  MapPin,
  ArrowLeft,
  SlidersHorizontal,
  X,
  ChevronRight,
} from "lucide-react";
import { mockPlaces, categories, provinces, mockTourPackages } from "../data/mockData";
import { motion, AnimatePresence } from "framer-motion";

export default function Explore() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const categoryFilter = searchParams.get("category") || "";
  const provinceFilter = searchParams.get("province") || "";
  const priceFilter = searchParams.get("price") || "";
  const ratingFilter = searchParams.get("rating") || "";
  const amsPickFilter = searchParams.get("ams_pick") === "true";

  const [showFilters, setShowFilters] = useState(false);

  const isToursSelected = categoryFilter === "Tours";

  // Filter logic
  const filteredPlaces = useMemo(() => {
    return mockPlaces.filter((place) => {
      const matchesQuery =
        place.name.toLowerCase().includes(query.toLowerCase()) ||
        place.description.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = categoryFilter
        ? place.category === categoryFilter
        : true;
      const matchesProvince = provinceFilter
        ? place.province === provinceFilter
        : true;
      const matchesPrice = priceFilter
        ? place.priceRange === priceFilter
        : true;
      const matchesRating = ratingFilter
        ? place.rating >= parseFloat(ratingFilter)
        : true;
      const matchesAmsPick = amsPickFilter ? place.isFeatured : true;

      return matchesQuery && matchesCategory && matchesProvince && matchesPrice && matchesRating && matchesAmsPick;
    });
  }, [query, categoryFilter, provinceFilter, priceFilter, ratingFilter, amsPickFilter]);

  const filteredTourPackages = useMemo(() => {
    if (!isToursSelected) {return [];}
    return mockTourPackages.filter((pkg) => {
      const matchesQuery =
        pkg.name.toLowerCase().includes(query.toLowerCase()) ||
        pkg.description.toLowerCase().includes(query.toLowerCase());
      const matchesProvince = provinceFilter
        ? pkg.province === provinceFilter
        : true;
      const matchesPrice = priceFilter
        ? pkg.priceRange === priceFilter
        : true;
      const matchesRating = ratingFilter
        ? pkg.rating >= parseFloat(ratingFilter)
        : true;
      const matchesAmsPick = amsPickFilter ? true : true;

      return matchesQuery && matchesProvince && matchesPrice && matchesRating && matchesAmsPick;
    });
  }, [isToursSelected, query, provinceFilter, priceFilter, ratingFilter, amsPickFilter]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = formData.get("q") as string;

    if (q) {
      searchParams.set("q", q);
    } else {
      searchParams.delete("q");
    }
    setSearchParams(searchParams);
  };

  const setFilter = (key: string, value: string) => {
    if (searchParams.get(key) === value) {
      searchParams.delete(key);
    } else {
      searchParams.set(key, value);
    }
    setSearchParams(searchParams);
  };

  const toggleAmsPick = () => {
    if (amsPickFilter) {
      searchParams.delete("ams_pick");
    } else {
      searchParams.set("ams_pick", "true");
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="pb-24 bg-khmer-cream min-h-screen">
      {/* Header */}
      <div className="bg-white px-8 pt-16 pb-6 sticky top-0 z-40 border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-3 bg-khmer-cream rounded-2xl text-khmer-stone/60 hover:text-khmer-stone transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-3xl font-serif font-bold text-khmer-stone">
            Explore <span className="text-khmer-gold italic">Kingdom</span>
          </h1>
        </div>

        <div className="flex gap-3">
          <form onSubmit={handleSearch} className="relative flex-1">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-khmer-stone/30" />
            </div>
            <input
              type="text"
              name="q"
              defaultValue={query}
              className="w-full bg-khmer-cream text-khmer-stone rounded-[20px] py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-khmer-gold/20 focus:bg-white transition-all text-sm font-medium"
              placeholder="Search temples, hotels, food..."
            />
          </form>
          <button
            onClick={() => setShowFilters(true)}
            className={`p-4 rounded-[20px] border transition-all ${categoryFilter || provinceFilter || priceFilter || ratingFilter || amsPickFilter ? "bg-jungle-green border-jungle-green text-white shadow-lg shadow-jungle-green/20" : "bg-white border-gray-100 text-khmer-stone/60"}`}
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Advanced Filters Overlay */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-khmer-stone/40 backdrop-blur-sm flex items-end"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white w-full max-w-md mx-auto rounded-t-[40px] p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-serif font-bold text-khmer-stone">
                  Advanced <span className="text-khmer-gold italic">Filters</span>
                </h2>
                <button 
                  onClick={() => setShowFilters(false)}
                  className="p-3 bg-khmer-cream rounded-2xl text-khmer-stone/40 hover:text-jungle-green transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-10">
                {/* AMS Pick Toggle */}
                <div className="flex items-center justify-between p-5 bg-khmer-cream rounded-[24px] border border-gray-50">
                  <div className="flex items-center gap-3">
                    <Star className="w-5 h-5 fill-khmer-gold text-khmer-gold" />
                    <div>
                      <p className="text-sm font-bold text-khmer-stone uppercase tracking-widest">AMS Editorial Picks</p>
                      <p className="text-[10px] text-khmer-stone/40 font-bold uppercase tracking-widest">Curated by our experts</p>
                    </div>
                  </div>
                  <button 
                    onClick={toggleAmsPick}
                    className={`w-12 h-6 rounded-full transition-all relative ${amsPickFilter ? "bg-jungle-green" : "bg-gray-200"}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${amsPickFilter ? "left-7" : "left-1"}`}></div>
                  </button>
                </div>

                {/* Categories */}
                <section>
                  <h3 className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-[0.3em] mb-4 ml-2">Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.name}
                        onClick={() => setFilter("category", cat.name)}
                        className={`px-5 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${categoryFilter === cat.name ? "bg-khmer-stone text-white shadow-xl" : "bg-khmer-cream text-khmer-stone/60 hover:bg-gray-100"}`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Provinces */}
                <section>
                  <h3 className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-[0.3em] mb-4 ml-2">Regions</h3>
                  <div className="flex flex-wrap gap-2">
                    {provinces.map((prov) => (
                      <button
                        key={prov}
                        onClick={() => setFilter("province", prov)}
                        className={`px-5 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${provinceFilter === prov ? "bg-khmer-stone text-white shadow-xl" : "bg-khmer-cream text-khmer-stone/60 hover:bg-gray-100"}`}
                      >
                        {prov}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Price Range */}
                <section>
                  <h3 className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-[0.3em] mb-4 ml-2">Price Range</h3>
                  <div className="flex gap-2">
                    {["$", "$$", "$$$", "$$$$"].map((price) => (
                      <button
                        key={price}
                        onClick={() => setFilter("price", price)}
                        className={`flex-1 py-3 rounded-2xl text-xs font-bold transition-all ${priceFilter === price ? "bg-khmer-gold text-white shadow-xl" : "bg-khmer-cream text-khmer-stone/60 hover:bg-gray-100"}`}
                      >
                        {price}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Minimum Rating */}
                <section>
                  <h3 className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-[0.3em] mb-4 ml-2">Minimum Rating</h3>
                  <div className="flex gap-2">
                    {["3.0", "4.0", "4.5", "4.8"].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setFilter("rating", rating)}
                        className={`flex-1 py-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${ratingFilter === rating ? "bg-khmer-stone text-white shadow-xl" : "bg-khmer-cream text-khmer-stone/60 hover:bg-gray-100"}`}
                      >
                        <Star className={`w-3 h-3 ${ratingFilter === rating ? "fill-khmer-gold text-khmer-gold" : ""}`} />
                        {rating}+
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              <button 
                onClick={() => setShowFilters(false)}
                className="w-full mt-12 bg-khmer-stone text-white py-5 rounded-[24px] font-bold text-xs shadow-2xl hover:bg-jungle-green transition-all active:scale-95 uppercase tracking-widest"
              >
                Show {isToursSelected ? filteredTourPackages.length : filteredPlaces.length} Results
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <div className="px-8 pt-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-[0.3em]">
            {isToursSelected ? filteredTourPackages.length : filteredPlaces.length} Discoveries Found
          </h2>
          {(categoryFilter || provinceFilter || priceFilter || ratingFilter || amsPickFilter) && (
            <button 
              onClick={() => setSearchParams({})}
              className="text-[10px] font-bold text-jungle-green uppercase tracking-widest hover:underline"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="flex flex-col gap-8">
          {isToursSelected ? (
            filteredTourPackages.map((pkg, idx) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  to={`/tour/${pkg.id}`}
                  className="bg-white rounded-[40px] p-5 flex gap-6 shadow-xl border border-gray-50 hover:border-khmer-gold/20 transition-all group"
                >
                  <div className="w-32 h-32 rounded-[32px] overflow-hidden shrink-0 relative shadow-inner">
                    <img
                      src={pkg.photos[0]}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-xl flex items-center gap-1 shadow-lg">
                      <Star className="w-3 h-3 fill-khmer-gold text-khmer-gold" />
                      <span className="text-[10px] font-bold text-khmer-stone">
                        {pkg.rating}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 py-1 flex flex-col">
                    <h3 className="font-serif font-bold text-khmer-stone text-xl truncate mb-1 group-hover:text-khmer-gold transition-colors">
                      {pkg.name}
                    </h3>

                    <div className="flex items-center text-[10px] font-bold text-khmer-stone/40 uppercase tracking-widest mb-3">
                      <MapPin className="w-3 h-3 mr-1.5 text-khmer-gold" />
                      <span className="truncate">{pkg.province}</span>
                    </div>

                    <p className="text-xs text-khmer-stone/60 line-clamp-2 leading-relaxed mb-4 font-medium font-serif italic">
                      "{pkg.editorialSummary}"
                    </p>

                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold text-jungle-green bg-khmer-cream px-3 py-1 rounded-full uppercase tracking-widest border border-gray-50">
                          {pkg.durationDays} Days / {pkg.durationDays - 1} Nights
                        </span>
                        <span className="text-[9px] font-bold text-khmer-stone/40">
                          {pkg.priceRange}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-khmer-stone/20 group-hover:text-khmer-gold transition-all group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          ) : (
            filteredPlaces.map((place, idx) => (
              <motion.div
                key={place.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link
                  to={`/place/${place.id}`}
                  className="bg-white rounded-[40px] p-5 flex gap-6 shadow-xl border border-gray-50 hover:border-khmer-gold/20 transition-all group"
                >
                  <div className="w-32 h-32 rounded-[32px] overflow-hidden shrink-0 relative shadow-inner">
                    <img
                      src={place.photos[0]}
                      alt={place.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-xl flex items-center gap-1 shadow-lg">
                      <Star className="w-3 h-3 fill-khmer-gold text-khmer-gold" />
                      <span className="text-[10px] font-bold text-khmer-stone">
                        {place.rating}
                      </span>
                    </div>
                    {place.isFeatured && (
                      <div className="absolute bottom-3 left-3 bg-khmer-gold text-white p-1.5 rounded-lg shadow-lg">
                        <Star className="w-3 h-3 fill-current" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 py-1 flex flex-col">
                    <h3 className="font-serif font-bold text-khmer-stone text-xl truncate mb-1 group-hover:text-khmer-gold transition-colors">
                      {place.name}
                    </h3>

                    <div className="flex items-center text-[10px] font-bold text-khmer-stone/40 uppercase tracking-widest mb-3">
                      <MapPin className="w-3 h-3 mr-1.5 text-khmer-gold" />
                      <span className="truncate">{place.province}</span>
                    </div>

                    <p className="text-xs text-khmer-stone/60 line-clamp-2 leading-relaxed mb-4 font-medium">
                      {place.editorialSummary}
                    </p>

                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold text-jungle-green bg-khmer-cream px-3 py-1 rounded-full uppercase tracking-widest border border-gray-50">
                          {place.category}
                        </span>
                        <span className="text-[9px] font-bold text-khmer-stone/40">
                          {place.priceRange}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-khmer-stone/20 group-hover:text-khmer-gold transition-all group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))
          )}

          {((isToursSelected && filteredTourPackages.length === 0) || (!isToursSelected && filteredPlaces.length === 0)) && (
            <div className="text-center py-24">
              <div className="w-24 h-24 bg-khmer-cream rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-inner">
                <Search className="w-10 h-10 text-khmer-stone/20" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-khmer-stone mb-3">
                No discoveries <span className="text-khmer-gold italic">found</span>
              </h3>
              <p className="text-sm text-khmer-stone/40 max-w-[240px] mx-auto leading-relaxed font-medium">
                Try adjusting your search or filters to find hidden gems in the Kingdom.
              </p>
              <button
                onClick={() => {
                  setSearchParams({});
                  setShowFilters(false);
                }}
                className="mt-10 text-khmer-gold font-bold text-xs uppercase tracking-widest hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
