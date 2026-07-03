import { Heart, MapPin, Star } from "lucide-react";
import { useSaved } from "../context/SavedContext";
import { Link } from "react-router-dom";

export default function Saved() {
  const { savedPlaces } = useSaved();

  return (
    <div className="pb-24 bg-khmer-cream min-h-screen">
      <div className="bg-white/90 backdrop-blur-md px-6 pt-12 pb-6 sticky top-0 z-40 border-b border-gray-100 bg-khmer-pattern shadow-sm">
        <h1 className="text-2xl font-serif font-bold text-khmer-stone">
          Saved <span className="text-khmer-gold italic">Places</span>
        </h1>
      </div>

      {savedPlaces.length === 0 ? (
        <div className="flex flex-col items-center justify-center pt-32 px-8 text-center">
          <div className="w-24 h-24 bg-white rounded-[32px] flex items-center justify-center text-jungle-green mb-6 shadow-md border border-gray-100">
            <Heart className="w-10 h-10 fill-current" />
          </div>
          <h2 className="text-xl font-serif font-bold text-khmer-stone mb-2">
            Your Collection
          </h2>
          <p className="text-sm text-khmer-stone/60 max-w-xs mb-8 leading-relaxed font-medium">
            Curate your dream trip by saving your favorite temples, restaurants,
            and hidden gems.
          </p>
          <Link
            to="/"
            className="bg-ams-gradient text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-xl hover:shadow-2xl transition-all active:scale-95 uppercase tracking-widest inline-block"
          >
            Start Exploring
          </Link>
        </div>
      ) : (
        <div className="p-6 space-y-4">
          {savedPlaces.map((place) => (
            <Link
              key={place.id}
              to={`/place/${place.id}`}
              className="flex gap-4 p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white"
            >
              <img
                src={place.photos[0]}
                alt={place.name}
                className="w-24 h-24 object-cover rounded-xl shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0 py-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-serif font-bold text-gray-900 truncate pr-2">
                      {place.name}
                    </h3>
                    <Heart className="w-4 h-4 text-red-500 fill-red-500 shrink-0" />
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                    <MapPin className="w-3 h-3 text-jungle-green" />
                    <span className="truncate">{place.province}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs font-bold">
                    <Star className="w-3 h-3 fill-khmer-gold text-khmer-gold" />
                    <span>{place.rating}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-jungle-green bg-jungle-green/5 px-2 py-1 rounded-md">
                    {place.category}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
