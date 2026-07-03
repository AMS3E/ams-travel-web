import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CAMBODIAN_EVENTS } from "./Home";
import {
  ArrowLeft,
  Share,
  MapPin,
  Calendar,
  Clock,
  Tag,
  ChevronRight,
  Info,
} from "lucide-react";

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = CAMBODIAN_EVENTS.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-khmer-cream">
        <div className="text-center">
          <h2 className="text-xl font-bold text-khmer-stone mb-2">
            Event not found
          </h2>
          <button
            onClick={() => navigate(-1)}
            className="text-khmer-gold font-bold uppercase tracking-wider text-xs"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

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
          {event.photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`${event.title} - Photo ${index + 1}`}
              className="w-full h-full object-cover flex-shrink-0 snap-center"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>

        {/* Carousel Indicators */}
        {event.photos.length > 1 && (
          <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-1.5 z-10 pointer-events-none">
            {event.photos.map((_, index) => (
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
          </div>
        </div>

        {/* Title Area */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-10 pointer-events-none">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-red-600 text-white text-[9px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-full shadow-lg">
              Cambodian Event
            </span>
            <span className="bg-white/20 backdrop-blur-sm text-white text-[9px] font-bold px-2.5 py-1 rounded-full border border-white/10">
              {event.location}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8 space-y-10">
        {/* Date Schedule Block with vertical red bar */}
        <div className="flex gap-4 items-center p-6 bg-white rounded-[32px] border border-gray-100/80 shadow-lg">
          <div className="w-[3px] bg-red-600 rounded-sm self-stretch min-h-[44px]"></div>
          <div className="flex flex-col">
            <span className="text-3xl font-bold text-khmer-stone leading-none">
              {event.day}
            </span>
            <span className="text-xs font-bold text-khmer-stone/50 uppercase tracking-widest mt-1">
              {event.monthYear}
            </span>
          </div>
          <div className="ml-auto flex flex-col items-end">
            <span className="text-xs font-bold text-khmer-gold uppercase tracking-wider">
              {event.location}
            </span>
            <span className="text-[10px] text-khmer-stone/40 uppercase tracking-wider mt-0.5">
              Kingdom of Wonder
            </span>
          </div>
        </div>

        {/* Headline */}
        <div>
          <h1 className="text-3xl font-serif font-bold text-khmer-stone mb-4 leading-tight">
            {event.title}
          </h1>
          <p className="text-sm text-khmer-stone/70 leading-relaxed font-medium">
            {event.description}
          </p>
        </div>

        {/* Info Strip */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-md flex flex-col gap-2">
            <div className="w-10 h-10 bg-jungle-green/5 rounded-2xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-jungle-green" />
            </div>
            <span className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-widest mt-1">
              Event Time
            </span>
            <span className="text-xs font-bold text-khmer-stone leading-tight">
              {event.scheduleTime}
            </span>
          </div>

          <div className="bg-white border border-gray-100 rounded-3xl p-5 shadow-md flex flex-col gap-2">
            <div className="w-10 h-10 bg-khmer-gold/5 rounded-2xl flex items-center justify-center">
              <Tag className="w-5 h-5 text-khmer-gold" />
            </div>
            <span className="text-[10px] font-bold text-khmer-stone/40 uppercase tracking-widest mt-1">
              Ticket Info
            </span>
            <span className="text-xs font-bold text-khmer-stone leading-tight">
              {event.ticketInfo}
            </span>
          </div>
        </div>

        {/* The Story */}
        <div>
          <h2 className="text-xl font-serif font-bold text-khmer-stone mb-4">
            About the Event
          </h2>
          <p className="text-sm text-khmer-stone/60 leading-relaxed font-medium">
            {event.aboutText}
          </p>
        </div>

        {/* Highlights */}
        <div>
          <h2 className="text-xl font-serif font-bold text-khmer-stone mb-4">
            Event Highlights
          </h2>
          <div className="space-y-3">
            {event.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-50 shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-red-600"></div>
                </div>
                <span className="text-xs font-bold text-khmer-stone leading-tight">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Image Gallery */}
        <div>
          <h2 className="text-xl font-serif font-bold text-khmer-stone mb-4">
            Gallery
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {event.photos.map((photo, i) => (
              <img
                key={i}
                src={photo}
                alt={`${event.title} ${i + 1}`}
                className={`w-full object-cover rounded-[24px] shadow-md ${
                  i === 0 ? "col-span-2 h-56" : "h-40"
                }`}
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
