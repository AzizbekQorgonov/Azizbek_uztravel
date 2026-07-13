import React, { useState } from "react";
import { TourPackage } from "../types";
import { Calendar, Star, Check, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

interface TourCardProps {
  key?: React.Key;
  tour: TourPackage;
  onBook: (tour: TourPackage) => void;
}

export default function TourCard({ tour, onBook }: TourCardProps) {
  const [showItinerary, setShowItinerary] = useState(false);

  return (
    <div 
      className="bg-white border border-black/10 shadow-sm hover:shadow-md transition-all flex flex-col h-full"
      id={`tour-card-${tour.id}`}
    >
      {/* Image & Price Tag */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Category Tag */}
        <span className="absolute top-4 left-4 bg-white text-brand-900 font-sans text-[10px] font-bold uppercase tracking-wider px-3 py-1 border border-black/10">
          {tour.tag}
        </span>
        {/* Price Tag */}
        <div className="absolute bottom-4 right-4 bg-brand-900 text-white px-4 py-1.5 border border-white/10 flex flex-col items-end">
          <span className="text-[8px] text-gray-400 uppercase tracking-widest font-bold">Narxi boshlab</span>
          <span className="font-sans text-base font-black text-[#C5A059]">${tour.price}</span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 flex-grow flex flex-col justify-between text-left">
        <div className="space-y-4">
          {/* Header Specs */}
          <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-gray-500">
            <span className="flex items-center space-x-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{tour.duration}</span>
            </span>
            <span className="flex items-center space-x-1 text-brand-900">
              <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
              <span>{tour.rating}</span>
              <span className="text-gray-400 font-normal">({tour.reviewsCount})</span>
            </span>
          </div>

          {/* Title */}
          <div>
            <h3 className="font-sans text-lg font-bold uppercase tracking-tight text-brand-900">
              {tour.title}
            </h3>
            <p className="text-[10px] uppercase tracking-wider text-[#C5A059] font-bold mt-1">{tour.destination}</p>
          </div>

          {/* Description */}
          <p className="text-xs text-gray-500 leading-relaxed font-sans line-clamp-3">
            {tour.description}
          </p>

          {/* Key Highlights */}
          <div className="space-y-2 pt-3 border-t border-black/5">
            <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Sayohat afzalliklari:</h4>
            <div className="grid grid-cols-1 gap-1.5">
              {tour.highlights.slice(0, 3).map((hl, index) => (
                <div key={index} className="flex items-start space-x-2 text-xs text-gray-600">
                  <Check className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-4 mt-4 border-t border-black/5 space-y-3">
          <button
            onClick={() => setShowItinerary(!showItinerary)}
            className="w-full text-[9px] font-bold uppercase tracking-widest text-brand-900 hover:bg-black/5 py-2.5 flex items-center justify-center space-x-1 border border-black/10 transition-all cursor-pointer"
            id={`btn-toggle-itinerary-${tour.id}`}
          >
            <span>{showItinerary ? "Dasturni berkitish" : "To'liq dastur"}</span>
            {showItinerary ? <ChevronUp className="w-3.5 h-3.5 text-[#C5A059]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#C5A059]" />}
          </button>

          {/* Expanding Itinerary Section */}
          {showItinerary && (
            <div className="bg-brand-50 p-4 space-y-3 max-h-60 overflow-y-auto border border-black/5">
              <h5 className="text-[9px] font-bold text-[#C5A059] uppercase tracking-widest">Kunlik dastur:</h5>
              <div className="relative border-l border-black/10 ml-2 space-y-4">
                {tour.itinerary.map((it) => (
                  <div key={it.day} className="relative pl-4 text-left" id={`itinerary-day-${it.day}`}>
                    <div className="absolute -left-1 top-1.5 w-2 h-2 bg-[#C5A059] border border-brand-50"></div>
                    <span className="text-[8px] font-bold text-gray-400 uppercase">Kun {it.day}</span>
                    <h6 className="text-xs font-bold text-gray-900 uppercase tracking-tight">{it.title}</h6>
                    <p className="text-[10px] text-gray-500 leading-normal">{it.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => onBook(tour)}
            className="w-full bg-brand-900 hover:bg-black text-white font-bold text-xs uppercase py-3 px-4 transition-all flex items-center justify-center tracking-wider cursor-pointer border border-brand-900"
            id={`btn-book-tour-${tour.id}`}
          >
            <span>Sayohatni Band Etish</span>
          </button>
        </div>
      </div>
    </div>
  );
}
