import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Map, Filter, Star, ChevronRight, Compass, MapPin } from "lucide-react";
import { mockPlaces, categories, provinces, culturalTips } from "../data/mockData";
import Logo from "../components/Logo";
import { motion } from "framer-motion";

// Helper to classify mock places into the 6 custom categories
function getMustDoCategory(place: typeof mockPlaces[0]): string {
  const name = place.name.toLowerCase();
  const desc = place.description.toLowerCase();
  const cat = place.category.toLowerCase();
  const tags = new Set(place.tags.map(t => t.toLowerCase()));

  if (
    cat === "restaurants" ||
    name.includes("crab market") || name.includes("restaurant") ||
    desc.includes("dining") || desc.includes("cuisine") || desc.includes("seafood") ||
    tags.has("food") || tags.has("local food") || tags.has("fine dining")
  ) {
    return "Food & Drink";
  }

  if (
    name.includes("temple") || name.includes("pagoda") || name.includes("wat") ||
    name.includes("prasat") || name.includes("ruin") || name.includes("ancient") ||
    name.includes("angkor") || name.includes("royal palace") || name.includes("silver pagoda") ||
    tags.has("history") || tags.has("culture") || tags.has("heritage")
  ) {
    return "Tradition";
  }

  if (
    name.includes("circus") || name.includes("museum") || name.includes("dance") ||
    name.includes("show") || name.includes("weaving") || name.includes("pottery") ||
    tags.has("entertainment") || tags.has("culture")
  ) {
    return "Art & Culture";
  }

  if (
    cat === "hotels" ||
    name.includes("resort") || name.includes("lodge") || name.includes("villas") ||
    name.includes("spa") || name.includes("hotel") || name.includes("retreat") ||
    tags.has("luxury") || tags.has("spa") || tags.has("private pool")
  ) {
    return "Relaxation";
  }

  if (
    name.includes("national park") || name.includes("forest") || name.includes("waterfall") ||
    name.includes("mountain") || name.includes("wild") || name.includes("river") ||
    name.includes("lake") || name.includes("trek") || name.includes("island") ||
    name.includes("beach") || name.includes("camp") || name.includes("sanctuary") ||
    tags.has("adventure") || tags.has("nature") || tags.has("hiking") || tags.has("wildlife")
  ) {
    return "Nature & Outdoor";
  }

  return "Cities";
}

export interface CambodianEvent {
  id: string;
  title: string;
  description: string;
  day: string;
  monthYear: string;
  location: string;
  image: string;
  photos: string[];
  scheduleTime: string;
  ticketInfo: string;
  highlights: string[];
  aboutText: string;
}

export const CAMBODIAN_EVENTS: CambodianEvent[] = [
  {
    id: "e1",
    title: "Dragon Boat Festival",
    description: "Dig into delicious dumplings and enjoy exhilarating Dragon Boat races at this traditional Chinese festival.",
    day: "18",
    monthYear: "JUN '26",
    location: "Phnom Penh",
    image: "/dragon_boat.jpg",
    photos: [
      "/dragon_boat.jpg",
      "/dragon_boat_2.jpg",
      "/dragon_boat_3.jpg"
    ],
    scheduleTime: "08:00 AM - 05:00 PM",
    ticketInfo: "Free Spectator Admission",
    highlights: ["Traditional Boat Races", "Dumpling Cooking Demos", "Riverfront Parade"],
    aboutText: "The Dragon Boat Festival is a traditional holiday originating in China, celebrating energy, teamwork, and community. In Cambodia, the riverfront in Phnom Penh comes alive with colorful dragon boats racing along the Tonle Sap, offering a vibrant atmosphere with food stalls, local crafts, and massive cheering crowds."
  },
  {
    id: "e2",
    title: "Angkor Sangkran (Khmer New Year)",
    description: "Celebrate the traditional Cambodian New Year with street games, traditional dances, and temple blessings at the magnificent Angkor Archaeological Park.",
    day: "14",
    monthYear: "APR '26",
    location: "Siem Reap",
    image: "/angkor_sangkran.jpg",
    photos: [
      "/angkor_sangkran.jpg",
      "/sangkran_2.jpg",
      "/sangkran_3.jpg"
    ],
    scheduleTime: "07:00 AM - 11:00 PM",
    ticketInfo: "Free Admission (Standard pass required for temple access)",
    highlights: ["Traditional Folk Games", "Apsara Dance Performances", "Water Splashing Celebrations"],
    aboutText: "Angkor Sangkran is the massive celebration of Khmer New Year held in Siem Reap. It gathers millions of locals and international tourists at the Angkor Wat temple complex to enjoy traditional music, perform folk dances like Trot and Ramvong, play traditional games, and receive spiritual blessings for the year ahead."
  },
  {
    id: "e3",
    title: "Bon Om Touk (Water Festival)",
    description: "Witness the spectacular dragon boat races on the Tonle Sap River, concert stages, and illuminated floats in front of the Royal Palace.",
    day: "24",
    monthYear: "NOV '26",
    location: "Phnom Penh",
    image: "/water_festival.jpg",
    photos: [
      "/water_festival.jpg",
      "/water_festival_2.jpg",
      "/water_festival_3.jpg"
    ],
    scheduleTime: "09:00 AM - Midnight",
    ticketInfo: "Free Public Event",
    highlights: ["Illuminated Boat Parade (Bandaet Pratip)", "Mid-autumn Moon Salutation (Sampeah Preah Khae)", "National Boat Racing Finals"],
    aboutText: "Bon Om Touk marks the reversal of the flow of the Tonle Sap River and the end of the rainy season. It is one of Cambodia's most celebrated festivals, featuring three days of intense boat racing, colorful fireworks, illuminated floats gliding on the river, and traditional dining with flat rice (Ak Ambok)."
  },
  {
    id: "e4",
    title: "Pchum Ben Festival",
    description: "An essential 15-day religious festival where families pay respects to deceased ancestors at local pagodas, offering food and prayers.",
    day: "08",
    monthYear: "OCT '26",
    location: "National",
    image: "/pchum_ben.jpg",
    photos: [
      "/pchum_ben.jpg",
      "/pchum_ben_2.jpg",
      "/pchum_ben_3.jpg"
    ],
    scheduleTime: "04:00 AM - 02:00 PM",
    ticketInfo: "Respectful Visitor Entry Allowed",
    highlights: ["Bay Ben Rice Offering", "Monk Chanting & Blessings", "Family Pagoda Visits"],
    aboutText: "Pchum Ben is a unique 15-day Cambodian religious festival dedicated to honoring ancestors up to 7 generations. Cambodians dress in white, visit pagodas to offer food to monks (which spiritually reaches their ancestors), and throw rice balls (Bay Ben) at dawn to feed spirits wandering the earth."
  },
  {
    id: "e5",
    title: "Angkor Wat Half Marathon",
    description: "Run through the breathtaking ruins of Angkor Wat in this internationally acclaimed charity half-marathon supporting landmine victims.",
    day: "06",
    monthYear: "DEC '26",
    location: "Siem Reap",
    image: "/angkor_marathon.jpg",
    photos: [
      "/angkor_marathon.jpg",
      "/marathon_2.jpg",
      "/marathon_3.jpg"
    ],
    scheduleTime: "05:00 AM - 10:00 AM",
    ticketInfo: "Paid Registration (Charity Donation)",
    highlights: ["Scenic Ancient Ruins Route", "International Athletic Field", "Charity Fundraising Support"],
    aboutText: "The Angkor Wat International Half Marathon is a world-famous charity run set inside the ancient ruins of Angkor. Founded to raise funds for landmine victims, prosthetic clinics, and children's hospitals in Cambodia, it welcomes thousands of runners globally to run past historic stone temple faces at sunrise."
  }
];

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const featuredPlaces = mockPlaces.filter((p) => p.isFeatured);
  const [selectedMustDoCategory, setSelectedMustDoCategory] = useState("Nature & Outdoor");

  const mustDoCategories = [
    "Nature & Outdoor",
    "Tradition",
    "Food & Drink",
    "Art & Culture",
    "Cities",
    "Relaxation"
  ];

  const filteredMustDoPlaces = mockPlaces.filter(place => {
    return getMustDoCategory(place) === selectedMustDoCategory;
  });

  const [selectedEventId, setSelectedEventId] = useState(CAMBODIAN_EVENTS[0].id);
  const selectedEvent = CAMBODIAN_EVENTS.find(e => e.id === selectedEventId) || CAMBODIAN_EVENTS[0];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="pb-24 bg-khmer-cream min-h-screen">
      {/* Hero Section - Editorial Split Layout */}
      <div className="relative h-[550px] overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1540866225557-9e4c58100c67?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Angkor Wat Sunrise"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-khmer-cream"></div>
        </motion.div>

        <div className="relative z-10 px-8 pt-16 h-full flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <div className="bg-white/90 backdrop-blur-md px-3 py-2 rounded-xl shadow-lg border border-white/20">
              <Logo className="h-8" />
            </div>
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[10px] font-bold text-white uppercase tracking-widest">
                EN / KH
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-auto mb-12"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-khmer-gold font-khmer text-2xl drop-shadow-md">សួស្តី</span>
              <span className="text-white/90 font-bold text-sm tracking-[0.2em] uppercase">Suosdey</span>
            </div>
            <h1 className="text-5xl font-serif font-bold text-white leading-[0.9] mb-6 tracking-tighter drop-shadow-lg">
              KINGDOM <br />
              <span className="text-khmer-gold italic">OF WONDER</span>
            </h1>
            <p className="text-white/90 text-sm max-w-[240px] font-medium leading-relaxed mb-8 drop-shadow-md">
              Experience the timeless soul of Cambodia through our curated heritage journeys.
            </p>

            <form onSubmit={handleSearch} className="relative group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-khmer-stone/50 group-focus-within:text-jungle-green transition-colors" />
              </div>
              <input
                type="text"
                className="w-full bg-white/95 backdrop-blur-xl text-khmer-stone rounded-2xl py-5 pl-14 pr-14 shadow-2xl focus:outline-none focus:ring-4 focus:ring-khmer-gold/20 transition-all font-medium"
                placeholder="Search heritage, stays, flavors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                onClick={() => navigate("/search")}
                className="absolute inset-y-0 right-5 flex items-center"
              >
                <Compass className="h-5 w-5 text-jungle-green" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Cultural Categories - Horizontal Scroll with Large Icons */}
      <div className="px-8 -mt-6 relative z-20">
        <div className="flex gap-4 overflow-x-auto pb-6 hide-scrollbar">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + idx * 0.1 }}
            >
              <Link
                to={`/search?category=${cat.name}`}
                className="flex flex-col items-center gap-4 min-w-[100px] group"
              >
                <div className="w-20 h-20 bg-white rounded-[28px] shadow-xl flex items-center justify-center text-3xl border border-gray-100 group-hover:border-khmer-gold group-hover:bg-khmer-gold/5 transition-all duration-500 group-hover:-translate-y-2">
                  {cat.icon}
                </div>
                <span className="text-[10px] font-bold text-khmer-stone/60 uppercase tracking-[0.2em] group-hover:text-khmer-gold transition-colors">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Featured Heritage - Large Cards */}
      <div className="mt-12">
        <div className="px-8 flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-khmer-stone leading-none">
              Heritage <span className="text-khmer-gold italic">Picks</span>
            </h2>
            <div className="h-1 w-12 bg-khmer-gold mt-2"></div>
          </div>
          <Link
            to="/search"
            className="text-[10px] font-bold text-jungle-green flex items-center uppercase tracking-[0.2em] hover:tracking-[0.3em] transition-all"
          >
            Explore All <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-10 hide-scrollbar px-8">
          {featuredPlaces.map((place) => (
            <Link
              key={place.id}
              to={`/place/${place.id}`}
              className="min-w-[320px] w-[320px] bg-white rounded-[40px] overflow-hidden shadow-2xl border border-gray-100 block group transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={place.photos[0]}
                  alt={place.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-lg">
                  <Star className="w-4 h-4 fill-khmer-gold text-khmer-gold" />
                  <span className="text-xs font-bold text-khmer-stone">
                    {place.rating}
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 bg-khmer-stone/80 backdrop-blur-md px-4 py-2 rounded-xl text-white text-[10px] font-bold uppercase tracking-[0.2em] shadow-xl">
                  {place.province}
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-serif font-bold text-2xl text-khmer-stone leading-tight group-hover:text-khmer-gold transition-colors">
                    {place.name}
                  </h3>
                </div>
                <p className="text-sm text-khmer-stone/60 line-clamp-2 leading-relaxed mb-6 font-medium italic">
                  "{place.editorialSummary}"
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-khmer-gold"></div>
                    <span className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-widest">
                      {place.category}
                    </span>
                  </div>
                  <span className="text-lg font-serif font-bold text-khmer-stone">
                    {place.priceRange}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Things You Must Do Section */}
      <div className="px-8 mt-16">
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold text-khmer-stone leading-none">
            Things You <span className="text-khmer-gold italic">Must Do</span>
          </h2>
          <div className="h-1 w-12 bg-khmer-gold mt-2"></div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          {mustDoCategories.map((cat) => {
            const isActive = selectedMustDoCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedMustDoCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-khmer-stone text-white shadow-lg scale-105"
                    : "bg-white text-khmer-stone/70 border border-khmer-stone/10 hover:border-khmer-gold hover:text-khmer-gold"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Category Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredMustDoPlaces.slice(0, 6).map((place) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4 }}
              key={place.id}
            >
              <Link
                to={`/place/${place.id}`}
                className="bg-white rounded-[32px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-gray-100/80 block group hover:shadow-xl transition-all duration-500"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={place.photos[0]}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-xl flex items-center gap-1 shadow">
                    <Star className="w-3 h-3 fill-khmer-gold text-khmer-gold" />
                    <span className="text-[10px] font-bold text-khmer-stone">
                      {place.rating}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-khmer-stone/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-[9px] font-bold uppercase tracking-wider">
                    {place.province}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif font-bold text-xl text-khmer-stone mb-2 group-hover:text-khmer-gold transition-colors line-clamp-1">
                    {place.name}
                  </h3>
                  <p className="text-xs text-khmer-stone/60 line-clamp-2 leading-relaxed mb-4">
                    {place.description}
                  </p>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-jungle-green uppercase tracking-wider">
                    <span>Discover More</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* What's Happening Section */}
      <div className="px-8 mt-20">
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold text-khmer-stone leading-none">
            What's <span className="text-khmer-gold italic">Happening</span>
          </h2>
          <div className="h-1 w-12 bg-khmer-gold mt-2"></div>
        </div>

        {/* Split Calendar Schedule and Featured Event */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left Column: Calendar Schedule (Dates List) */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <span className="text-xs font-bold text-khmer-stone/40 uppercase tracking-widest mb-2 block">
              Upcoming Calendar
            </span>
            {CAMBODIAN_EVENTS.map((event) => {
              const isSelected = selectedEventId === event.id;
              return (
                <button
                  key={event.id}
                  onClick={() => setSelectedEventId(event.id)}
                  className={`p-5 rounded-2xl border text-left flex gap-4 items-center transition-all duration-300 ${
                    isSelected
                      ? "bg-white border-khmer-gold shadow-md translate-x-1"
                      : "bg-white/50 border-khmer-stone/5 hover:border-khmer-gold/30 hover:bg-white"
                  }`}
                >
                  {/* Miniature Calendar block on the left */}
                  <div className="flex shrink-0 gap-2 items-center">
                    <div className="w-1 bg-red-600 rounded-full h-8"></div>
                    <div className="flex flex-col">
                      <span className="text-xl font-bold text-khmer-stone leading-none">
                        {event.day}
                      </span>
                      <span className="text-[8px] font-extrabold text-khmer-stone/50 uppercase tracking-wider">
                        {event.monthYear.split(" ")[0]}
                      </span>
                    </div>
                  </div>

                  {/* Title beside calendar */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif font-bold text-md text-khmer-stone truncate">
                      {event.title}
                    </h4>
                    <span className="text-[10px] text-khmer-stone/40 uppercase tracking-wider block mt-0.5">
                      {event.location}
                    </span>
                  </div>
                  
                  <ChevronRight className={`w-4 h-4 shrink-0 transition-all ${
                    isSelected ? "text-khmer-gold translate-x-0.5" : "text-khmer-stone/20"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Featured Event Card beside schedule */}
          <div className="md:col-span-7">
            <Link to={`/event/${selectedEvent.id}`} className="block">
              <motion.div
                key={selectedEvent.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-[40px] overflow-hidden shadow-2xl border border-gray-100/50 block group cursor-pointer"
              >
                {/* Event Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={selectedEvent.image}
                    alt={selectedEvent.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 right-6 bg-khmer-stone/80 backdrop-blur-md px-4 py-2 rounded-xl text-white text-[10px] font-bold uppercase tracking-widest shadow-xl">
                    {selectedEvent.location}
                  </div>
                </div>

                {/* Event Content below image */}
                <div className="p-8">
                  {/* Calendar Schedule Badge beside text */}
                  <div className="flex gap-4 items-center mb-6">
                    {/* Red vertical bar */}
                    <div className="w-[3px] bg-red-600 rounded-sm self-stretch min-h-[36px]"></div>
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-khmer-stone leading-none">
                        {selectedEvent.day}
                      </span>
                      <span className="text-[10px] font-extrabold text-khmer-stone/50 uppercase tracking-widest mt-1">
                        {selectedEvent.monthYear}
                      </span>
                    </div>
                  </div>

                  {/* Event Title */}
                  <h3 className="font-serif font-bold text-3xl text-khmer-stone mb-4 leading-tight group-hover:text-khmer-gold transition-colors">
                    {selectedEvent.title}
                  </h3>

                  {/* Event Description */}
                  <p className="text-sm text-khmer-stone/70 leading-relaxed font-medium">
                    {selectedEvent.description}
                  </p>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </div>

      {/* Province Grid - Artistic Layout */}
      <div className="px-8 mt-12">
        <h2 className="text-3xl font-serif font-bold text-khmer-stone mb-8">
          The <span className="text-khmer-gold italic">Provinces</span>
        </h2>
        <div className="grid grid-cols-12 gap-4 h-[400px]">
          <Link 
            to={`/search?province=${provinces[0]}`}
            className="col-span-7 relative rounded-[32px] overflow-hidden group shadow-xl"
          >
            <img src="https://picsum.photos/seed/siemreap/800/800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={provinces[0]} referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <span className="text-white font-serif font-bold text-2xl tracking-tight">{provinces[0]}</span>
              <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest mt-1">Cultural Heart</p>
            </div>
          </Link>
          <div className="col-span-5 flex flex-col gap-4">
            <Link 
              to={`/search?province=${provinces[1]}`}
              className="flex-1 relative rounded-[32px] overflow-hidden group shadow-xl"
            >
              <img src="https://picsum.photos/seed/phnompenh/800/800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={provinces[1]} referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">{provinces[1]}</span>
              </div>
            </Link>
            <Link 
              to={`/search?province=${provinces[2]}`}
              className="flex-1 relative rounded-[32px] overflow-hidden group shadow-xl"
            >
              <img src="https://picsum.photos/seed/kampot/800/800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={provinces[2]} referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">{provinces[2]}</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Cultural Etiquette Section */}
      <div className="px-8 mt-20">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold text-khmer-stone leading-none">
              Cultural <span className="text-khmer-gold italic">Etiquette</span>
            </h2>
            <div className="h-1 w-12 bg-khmer-gold mt-2"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {culturalTips.map((tip, idx) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 flex gap-6 group hover:border-khmer-gold/30 transition-all"
            >
              <div className="w-20 h-20 bg-[#F4EFE6] rounded-[24px] flex items-center justify-center text-4xl shrink-0 group-hover:scale-110 transition-transform">
                {tip.icon}
              </div>
              <div className="flex-1">
                <span className="text-[11px] font-bold text-khmer-gold uppercase tracking-[0.2em] mb-2 block">
                  {tip.category}
                </span>
                <h3 className="font-serif font-bold text-3xl text-khmer-stone mb-4 leading-tight">
                  {tip.title}
                </h3>
                <p className="text-sm text-khmer-stone/70 leading-relaxed font-medium">
                  {tip.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Immersive Banner - Silk/Krama Pattern Feel */}
      <div className="px-8 mt-16 mb-12">
        <div className="bg-[#F4EFE6] rounded-[40px] p-10 text-khmer-stone shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-khmer-gold/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="relative z-10">
            <div className="w-12 h-1 bg-khmer-gold mb-6"></div>
            <h3 className="font-serif font-bold text-4xl mb-4 leading-tight">
              Curated <br />
              <span className="text-khmer-gold italic">Heritage</span> Guides
            </h3>
            <p className="text-khmer-stone/70 text-sm mb-8 max-w-[220px] leading-relaxed font-medium">
              Unlock the secrets of the Khmer Empire with our expert-led digital companions.
            </p>
            <button className="bg-khmer-stone text-white px-8 py-4 rounded-2xl text-xs font-bold uppercase tracking-widest shadow-xl hover:bg-khmer-gold transition-all active:scale-95">
              Download Experience
            </button>
          </div>
          <Compass className="absolute -right-12 -bottom-12 w-64 h-64 text-khmer-stone opacity-5 rotate-12" />
        </div>
      </div>
    </div>
  );
}
