import React from "react";
import { Sparkles, MapPin, CheckCircle, ArrowRight } from "lucide-react";

interface HeroProps {
  onExploreTours: () => void;
  onOpenAdvisor: () => void;
}

export default function Hero({ onExploreTours, onOpenAdvisor }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#F4F4F2] pt-16 pb-24 border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-block px-3 py-1 bg-[#C5A059]/10 text-[#C5A059] text-[10px] font-bold uppercase tracking-widest mb-2 border border-[#C5A059]/20">
              <span>O'zbekistondagi №1 Premium Sayohat Agentligi</span>
            </div>

            <h1 className="font-sans text-5xl sm:text-6xl font-light leading-[0.95] tracking-tighter text-brand-900">
              Sharq mo'jizalarini <br />
              <span className="font-black italic text-[#C5A059]">
                UZTRAVEL
              </span>{" "}
              bilan kashf qiling.
            </h1>

            <p className="font-sans text-gray-500 text-sm leading-relaxed max-w-md">
              Samarqandning firuza gumbazlari, Buxoroning ko'hna ko'chalari va Xivaning ertaknamo qal'alari sizni kutmoqda. Biz bilan har bir sayohat mukammal va dillarizga muhrlanadigan bo'ladi.
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-2 max-w-lg">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-900">100% amoCRM Sync</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-900">Afrosiyob chiptalari</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-900">Sertifikatlangan Gidlar</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-900">VIP Transfer & Transport</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={onExploreTours}
                className="bg-brand-900 hover:bg-black text-white px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center space-x-2 cursor-pointer border-2 border-brand-900"
                id="hero-btn-tours"
              >
                <span>Turlarimizni Ko'rish</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenAdvisor}
                className="bg-transparent hover:bg-brand-900 hover:text-white text-brand-900 border-2 border-brand-900 px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center space-x-2 cursor-pointer"
                id="hero-btn-ai"
              >
                <Sparkles className="w-4 h-4 text-[#C5A059] animate-pulse" />
                <span>AI Maslahatchi</span>
              </button>
            </div>
          </div>

          {/* Featured Visuals (Bento Mockup Style but sharp) */}
          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden aspect-[4/5] relative group border border-black/15">
                <img
                  src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800"
                  alt="Uzbekistan Ancient Dome"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white text-left">
                  <div className="flex items-center space-x-1.5 text-[10px] text-[#C5A059] uppercase tracking-widest font-bold mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Registon, Samarqand</span>
                  </div>
                  <h3 className="font-sans text-lg font-bold uppercase tracking-tight">Tarixiy obidalar</h3>
                </div>
              </div>

              <div className="col-span-4 flex flex-col gap-4 justify-between">
                <div className="overflow-hidden aspect-square relative group border border-black/15">
                  <img
                    src="https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=400"
                    alt="Uzbekistan Plov"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                  <span className="absolute top-3 left-3 bg-[#C5A059] text-black text-[9px] font-black uppercase tracking-widest px-2 py-0.5">Taom</span>
                </div>

                <div className="overflow-hidden aspect-square relative group border border-black/15">
                  <img
                    src="https://images.unsplash.com/photo-1601931163309-fa9a272337d1?auto=format&fit=crop&q=80&w=400"
                    alt="Khiva Itchan Kala"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                  <span className="absolute top-3 left-3 bg-[#C5A059] text-black text-[9px] font-black uppercase tracking-widest px-2 py-0.5">Xiva</span>
                </div>

                <div className="bg-brand-900 text-white p-4 flex flex-col justify-center items-center text-center border border-black/15">
                  <span className="font-sans text-2xl font-black text-[#C5A059]">10k+</span>
                  <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Sayyohlar</span>
                </div>
              </div>
            </div>

            {/* Floating amoCRM Indicator Badge */}
            <div className="absolute -bottom-6 -left-4 bg-white border border-black/10 p-3 shadow-xl flex items-center space-x-3 max-w-[240px]">
              <div className="bg-green-50 text-green-700 p-2 border border-green-200 flex items-center justify-center font-bold text-xs animate-pulse">
                CRM
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-tight">amoCRM Sync faol</h4>
                <p className="text-[10px] text-gray-500 leading-tight">Arizalar soniyada sotuv bo'limiga yuboriladi.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
