import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { mockPlaces, categories, Category } from "../data/mockData";
import { Link } from "react-router-dom";
import L from "leaflet";
import { MapPin, Star, Filter } from "lucide-react";
import { useState } from "react";

// Fix for default marker icons in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function MapView() {
  // Center of Cambodia
  const center: [number, number] = [12.5657, 104.991];
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");

  const filteredPlaces = selectedCategory === "All" 
    ? mockPlaces 
    : mockPlaces.filter(place => place.category === selectedCategory);

  return (
    <div className="h-screen w-full flex flex-col relative bg-khmer-cream">
      <div className="absolute top-0 left-0 right-0 bg-white/90 backdrop-blur-md pt-12 pb-4 px-6 z-[1000] border-b border-gray-100 shadow-sm bg-khmer-pattern">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-serif font-bold text-khmer-stone">
              Interactive <span className="text-khmer-gold italic">Map</span>
            </h1>
            <p className="text-xs font-bold text-khmer-stone/50 uppercase tracking-[0.2em] mt-1">
              Explore Cambodia
            </p>
          </div>
          <div className="w-10 h-10 bg-khmer-cream rounded-full flex items-center justify-center text-khmer-stone border border-gray-200">
            <Filter className="w-5 h-5" />
          </div>
        </div>
        
        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 -mx-6 px-6">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
              selectedCategory === "All"
                ? "bg-ams-gradient text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            All Places
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-1.5 ${
                selectedCategory === cat.name
                  ? "bg-ams-gradient text-white shadow-md"
                  : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 w-full relative z-0">
        <MapContainer
          center={center}
          zoom={7}
          scrollWheelZoom={true}
          className="w-full h-full pb-20"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {filteredPlaces.map((place) => (
            <Marker
              key={place.id}
              position={[place.location.lat, place.location.lng]}
            >
              <Popup className="rounded-2xl overflow-hidden">
                <div className="w-48">
                  <img
                    src={place.photos[0]}
                    alt={place.name}
                    className="w-full h-24 object-cover rounded-t-lg"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3">
                    <h3 className="font-serif font-bold text-gray-900 text-sm mb-1 leading-tight">
                      {place.name}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                      <MapPin className="w-3 h-3 text-jungle-green" />
                      <span>{place.province}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs font-bold">
                        <Star className="w-3 h-3 fill-khmer-gold text-khmer-gold" />
                        <span>{place.rating}</span>
                      </div>
                      <Link
                        to={`/place/${place.id}`}
                        className="text-[10px] font-bold uppercase tracking-widest text-jungle-green hover:underline"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
