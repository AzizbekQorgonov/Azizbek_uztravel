import React, { useState } from "react";
import { tours, destinations, testimonials, faqs } from "./data";
import { TourPackage } from "./types";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TourCard from "./components/TourCard";
import BookingModal from "./components/BookingModal";
import AIAdvisor from "./components/AIAdvisor";
import AdminPanel from "./components/AdminPanel";
import UzbekistanMap from "./components/UzbekistanMap";
import { 
  Sparkles, MapPin, CheckCircle, ChevronDown, Compass, 
  Phone, Mail, MessageSquare, Shield, Landmark, Map, Send, Loader2
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedTourForBooking, setSelectedTourForBooking] = useState<TourPackage | null>(null);
  const [mapSelectedRegions, setMapSelectedRegions] = useState<string[]>([]);

  // General Inquiry form states
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryTour, setInquiryTour] = useState("Umumiy Konsultatsiya");
  const [inquiryNotes, setInquiryNotes] = useState("");
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);

  // Accordion active FAQ state
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryPhone) {
      alert("Ism va Telefon raqamingizni kiriting!");
      return;
    }

    setInquiryLoading(true);
    try {
      const res = await fetch("/api/crm/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: inquiryName,
          phone: inquiryPhone,
          tourName: inquiryTour,
          peopleCount: 1,
          notes: inquiryNotes
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setInquirySuccess(true);
        setInquiryName("");
        setInquiryPhone("");
        setInquiryNotes("");
        setTimeout(() => setInquirySuccess(false), 8000);
      } else {
        alert(data.error || "Xatolik yuz berdi.");
      }
    } catch (err) {
      alert("Aloqa xatosi. Iltimos, serverni tekshiring.");
    } finally {
      setInquiryLoading(false);
    }
  };

  const handleBookTour = (tour: TourPackage) => {
    setSelectedTourForBooking(tour);
  };

  const handleBookCustomTourName = (tourName: string) => {
    setSelectedTourForBooking({
      id: "custom",
      title: tourName,
      duration: "Kelishuv asosida",
      price: 0,
      rating: 5,
      reviewsCount: 1,
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800",
      destination: "O'zbekiston bo'ylab",
      tag: "Individual",
      description: "Sizning xohishingiz va xohlagan sanalaringiz asosida maxsus ishlab chiqiladigan sayohat dasturi.",
      highlights: ["Erkin harakatlanish", "Shaxsiy gid", "Shaxsiy transport", "Maxsus mehmonxonalar"],
      itinerary: []
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F4F2] text-gray-900 font-sans selection:bg-[#C5A059]/20 selection:text-brand-900">
      
      {/* Navigation Bar */}
      <Navbar
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          // Scroll dynamically to sections
          const section = document.getElementById(tab);
          if (section) {
            section.scrollIntoView({ behavior: "smooth" });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      />

      {/* Main Sections */}
      <main className="pb-16" id="home">
        
        {/* Editorial Hero Banner */}
        <Hero 
          onExploreTours={() => {
            setActiveTab("tours");
            document.getElementById("tours")?.scrollIntoView({ behavior: "smooth" });
          }}
          onOpenAdvisor={() => setIsAdvisorOpen(true)}
        />

        {/* Section: Destinations */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border border-black/10 bg-white mt-12 shadow-sm" id="about">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">Mo'jizalar Maskani</span>
            <h2 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight text-brand-900">
              O'zbekistonning Afsonaviy Shaharlari
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed max-w-2xl mx-auto">
              Ming yillik minoralardan tortib tog' etaklaridagi sokinlikkacha. Biz sizga O'zbekistonning haqiqiy chiroyi va madaniyatini har bir shaharda alohida ko'rsatib beramiz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {destinations.map((dest) => (
              <div 
                key={dest.id}
                className="group bg-[#F4F4F2] overflow-hidden border border-black/10 hover:border-black/20 hover:shadow-md transition-all flex flex-col h-full text-left"
                id={`destination-item-${dest.id}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 via-transparent to-transparent"></div>
                  <span className="absolute bottom-4 left-4 font-sans text-xl font-bold uppercase tracking-tight text-white">
                    {dest.name}
                  </span>
                </div>

                <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">{dest.region}</span>
                    <p className="text-xs text-gray-500 leading-relaxed">{dest.description}</p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-black/10">
                    <span className="text-[9px] uppercase tracking-wider text-gray-400 font-bold block">Tashrif buyuriladigan joylar:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {dest.topAttractions.map((attr, idx) => (
                        <span 
                          key={idx}
                          className="bg-white border border-black/10 text-brand-900 text-[9px] px-2.5 py-1 font-bold uppercase tracking-wider"
                        >
                          {attr}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Online Travel Constructor Marketplace Cards */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border border-black/10 bg-white mt-12 shadow-sm text-left" id="constructor">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">Shaxsiy Sayohat Loyihalash</span>
            <h2 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight text-brand-900">
              Onlayn Sayohat Konstruktori
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed max-w-2xl mx-auto">
              Quyidagi interaktiv O'zbekiston xaritasidan viloyatlarni tanlang yoki tayyor yo'nalish shablonlaridan birini moslashtirib, o'zingiz xohlagan sayohat dasturini loyihalashtiring.
            </p>
          </div>

          {/* Interactive Uzbekistan Map */}
          <div className="mt-12">
            <UzbekistanMap
              onSelectRegions={(regions) => setMapSelectedRegions(regions)}
              onRequestCustomTour={() => handleBookCustomTourName("Xarita Asosida Loyihalashtirilgan Shaxsiy Sayohat")}
            />
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-2 mt-20 mb-6">
            <span className="text-[9px] font-bold text-[#C5A059] uppercase tracking-widest block">Yoki Tayyor Shablondan Boshlang</span>
            <h3 className="font-sans text-xl font-black uppercase tracking-tight text-brand-900">
              Sayohat Yo'nalish Shablonlari
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Classic Historical */}
            <div className="group bg-[#F4F4F2] border border-black/10 hover:border-[#C5A059] transition-all flex flex-col h-full justify-between" id="constructor-card-classic">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-black/5">
                  <img
                    src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800"
                    alt="Klassik Tarixiy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-brand-900 text-[#C5A059] font-sans text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 border border-[#C5A059]/20">
                    Eng Ommabop 🌟
                  </span>
                  <div className="absolute bottom-4 right-4 bg-white/95 text-brand-900 px-3 py-1 border border-black/5">
                    <span className="text-[8px] uppercase tracking-wider block font-bold text-gray-400">Byudjet boshlab</span>
                    <span className="text-xs font-black text-[#C5A059]">$190 / kishi</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">1-Yo'nalish Shabloni</span>
                    <h3 className="font-sans text-base font-black uppercase tracking-tight text-brand-900">Klassik Tarixiy Konstruktor</h3>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">
                    Samarqand, Buxoro va Xiva bo'ylab qadimiy madrasalar, minoralar va sharqona ertaknamo muhitni o'zingiz xohlagan kun va mehmonxona toifasi bilan shakllantiring.
                  </p>
                  
                  <div className="space-y-2 pt-3 border-t border-black/5 text-xs text-gray-600">
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span><strong>Asosiy viloyatlar:</strong> Samarqand, Buxoro, Xiva</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span><strong>Tavsiya etilgan davr:</strong> 4 - 8 kun</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span><strong>Xizmatlar:</strong> Mehmonxona (3/4/5★), Afrosiyob poyezdi, Gid</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => handleBookCustomTourName("Klassik Tarixiy Sayohat Konstruktori")}
                  className="w-full bg-brand-900 hover:bg-black text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 transition-all flex items-center justify-center space-x-1 border border-brand-900 cursor-pointer"
                  id="btn-construct-classic"
                >
                  <Compass className="w-4 h-4 text-[#C5A059]" />
                  <span>Sayohatni Loyihalashtirish</span>
                </button>
              </div>
            </div>

            {/* Card 2: Eco Hiking */}
            <div className="group bg-[#F4F4F2] border border-black/10 hover:border-[#C5A059] transition-all flex flex-col h-full justify-between" id="constructor-card-eco">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-black/5">
                  <img
                    src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
                    alt="Ekologik Tog' va Tabiat"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-brand-900 text-[#C5A059] font-sans text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 border border-[#C5A059]/20">
                    Sarguzashtli 🏔️
                  </span>
                  <div className="absolute bottom-4 right-4 bg-white/95 text-brand-900 px-3 py-1 border border-black/5">
                    <span className="text-[8px] uppercase tracking-wider block font-bold text-gray-400">Byudjet boshlab</span>
                    <span className="text-xs font-black text-[#C5A059]">$160 / kishi</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">2-Yo'nalish Shabloni</span>
                    <h3 className="font-sans text-base font-black uppercase tracking-tight text-brand-900">Ekologik Tog' va Tabiat</h3>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">
                    Zominning toza archazorlari, Chorvoq ko'lining feruza suvlari va tabiat qo'ynida dam olish. Jismoniy faol va sokinlikni xush ko'ruvchilar uchun ideal tanlov.
                  </p>
                  
                  <div className="space-y-2 pt-3 border-t border-black/5 text-xs text-gray-600">
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span><strong>Asosiy viloyatlar:</strong> Zomin, Jizzax, Toshkent tog'lari</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span><strong>Tavsiya etilgan davr:</strong> 3 - 5 kun</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span><strong>Xizmatlar:</strong> Tog' kottejlari, Maxsus transport, Gid</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => handleBookCustomTourName("Ekologik va Tog' Sayohati Konstruktori")}
                  className="w-full bg-brand-900 hover:bg-black text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 transition-all flex items-center justify-center space-x-1 border border-brand-900 cursor-pointer"
                  id="btn-construct-eco"
                >
                  <Compass className="w-4 h-4 text-[#C5A059]" />
                  <span>Sayohatni Loyihalashtirish</span>
                </button>
              </div>
            </div>

            {/* Card 3: VIP Premium */}
            <div className="group bg-[#F4F4F2] border border-black/10 hover:border-[#C5A059] transition-all flex flex-col h-full justify-between" id="constructor-card-vip">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-black/5">
                  <img
                    src="https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&q=80&w=800"
                    alt="VIP Hashamatli"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 bg-brand-900 text-[#C5A059] font-sans text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 border border-[#C5A059]/20">
                    Eksklyuziv 👑
                  </span>
                  <div className="absolute bottom-4 right-4 bg-white/95 text-brand-900 px-3 py-1 border border-black/5">
                    <span className="text-[8px] uppercase tracking-wider block font-bold text-gray-400">Byudjet boshlab</span>
                    <span className="text-xs font-black text-[#C5A059]">$320 / kishi</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">3-Yo'nalish Shabloni</span>
                    <h3 className="font-sans text-base font-black uppercase tracking-tight text-brand-900">VIP Maxsus Kombinatsiya</h3>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans">
                    Barcha qulayliklar kiritilgan premium darajadagi shaxsiy sayohat. Chevrolet Tahoe transporti, 5★ mehmonxonalar, shaxsiy gid va tezyurar poyezdning VIP klass chiptalari.
                  </p>
                  
                  <div className="space-y-2 pt-3 border-t border-black/5 text-xs text-gray-600">
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span><strong>Asosiy viloyatlar:</strong> Toshkent, Samarqand, Buxoro, Xiva</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span><strong>Tavsiya etilgan davr:</strong> 5 - 10 kun</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span><strong>Xizmatlar:</strong> 5★ Hotel, VIP Car, Shaxsiy Gid, Aviatransfer</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => handleBookCustomTourName("Maxsus Kombinatsiyalashgan VIP")}
                  className="w-full bg-brand-900 hover:bg-black text-white font-bold text-xs uppercase tracking-wider py-3.5 px-4 transition-all flex items-center justify-center space-x-1 border border-brand-900 cursor-pointer"
                  id="btn-construct-vip"
                >
                  <Compass className="w-4 h-4 text-[#C5A059]" />
                  <span>Sayohatni Loyihalashtirish</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Tours List */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="tours">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">Eksklyuziv Paketlar</span>
            <h2 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight text-brand-900">
              Tanlangan Sayohat Paketlarimiz
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed max-w-2xl mx-auto">
              Barcha xizmatlar (Afrosiyob poyezd chiptalari, gidlar, shinam avtotransportlar) kiritilgan premium sayohatlar. Tanlang va bir zumda amoCRM orqali rasmiylashtiring.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {tours.map((tour) => (
              <TourCard 
                key={tour.id} 
                tour={tour} 
                onBook={handleBookTour} 
              />
            ))}
          </div>
        </section>

        {/* Why choose section */}
        <section className="py-20 bg-brand-900 text-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border border-black mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">Kafolatlangan Sifat</span>
              <h3 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none text-white">
                Nega aynan <span className="text-[#C5A059] italic font-black">UZTRAVEL</span>?
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Biz har bir mijoz uchun alohida e'tibor qaratamiz. O'zbekiston bo'ylab eng yaxshi mehmonxonalar, tajribali tarixchilar va qulay Afrosiyob poezdlarining premium chiptalarini oldindan kafolatlaymiz.
              </p>
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-[#C5A059] text-black">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">100% Xavfsiz Sayohat Kafolati</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-[#C5A059] text-black">
                    <Landmark className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">Sertifikatlangan Tarixchi Gidlar</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-[#C5A059] text-black">
                    <Map className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">Kafolatlangan Tezyurar Poyezdlar</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-[#262626] border border-white/10 p-6 space-y-3">
                <div className="text-[#C5A059] font-sans text-3xl font-black">100%</div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-white">amoCRM Tezkor Sinxronlash</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Arizangiz bir soniyada sotuv tizimiga tushadi va operatorlarimiz zudlik bilan qo'ng'iroq qiladi.</p>
              </div>

              <div className="bg-[#262626] border border-white/10 p-6 space-y-3">
                <div className="text-[#C5A059] font-sans text-3xl font-black">12k+</div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-white">Mamnun Sayyohlar</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Germaniya, Frantsiya, AQSh va qo'shni davlatlardan kelgan minglab sayyohlar ishonchini qozonganmiz.</p>
              </div>

              <div className="bg-[#262626] border border-white/10 p-6 space-y-3">
                <div className="text-[#C5A059] font-sans text-3xl font-black">24/7</div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-white">AI Qo'llab-quvvatlash</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Istagan vaqtingizda bizning aqlli AI giddan eng ajoyib joylar haqida tavsiyalar olishingiz mumkin.</p>
              </div>

              <div className="bg-[#262626] border border-white/10 p-6 space-y-3">
                <div className="text-[#C5A059] font-sans text-3xl font-black">6+ yil</div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-white">Professional Tajriba</h4>
                <p className="text-xs text-gray-400 leading-relaxed">Tizimli tashkilotchilik va doimiy aloqa - bizning bosh shiorimizdir.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border border-black/10 bg-white mt-12 shadow-sm">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">Mijozlarimiz Bahosi</span>
            <h2 className="font-sans text-3xl sm:text-4xl font-black uppercase tracking-tight text-brand-900">
              Sayyohlarimizning Unutilmas Taassurotlari
            </h2>
            <p className="text-xs text-gray-500 leading-relaxed max-w-2xl mx-auto">
              Sizning xursandchiligingiz va mamnunligingiz biz uchun eng oliy mukofotdir. Dunyoning turli burchaklaridan kelgan mehmonlarimiz fikrlari bilan tanishing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {testimonials.map((test) => (
              <div 
                key={test.id}
                className="bg-[#F4F4F2] border border-black/10 p-6 flex flex-col justify-between h-full text-left"
                id={`testimonial-card-${test.id}`}
              >
                <p className="text-xs text-gray-500 leading-relaxed italic">
                  " {test.content} "
                </p>

                <div className="flex items-center space-x-3 pt-6 border-t border-black/10 mt-6">
                  <img
                    src={test.avatar}
                    alt={test.author}
                    className="w-10 h-10 rounded-none object-cover border border-black/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-brand-900 uppercase tracking-tight">{test.author}</h4>
                    <p className="text-[9px] uppercase tracking-wider text-gray-400">{test.country} · {test.tourName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-8" id="faqs">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">Savollaringiz bormi?</span>
            <h2 className="font-sans text-3xl font-black uppercase tracking-tight text-brand-900">
              Tez-tez beriladigan savollar
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => {
              const isExpanded = activeFaqId === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="bg-white border border-black/10 shadow-xs overflow-hidden"
                  id={`faq-item-${faq.id}`}
                >
                  <button
                    onClick={() => setActiveFaqId(isExpanded ? null : faq.id)}
                    className="w-full px-6 py-4 flex justify-between items-center text-left font-sans text-xs font-bold uppercase tracking-wider text-brand-900 hover:bg-[#F4F4F2] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-[#C5A059] transform transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-5 text-xs text-gray-500 leading-relaxed border-t border-black/5 pt-3 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Section: Contact General / Custom Tour Inquiries */}
        <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-black/10 mt-12 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Contact Details */}
            <div className="md:col-span-5 text-left space-y-6">
              <div>
                <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">Aloqa Markazi</span>
                <h3 className="font-sans text-2xl font-black uppercase tracking-tight text-brand-900">Konsultatsiya So'rash</h3>
                <p className="text-xs text-gray-400 mt-2">Dasturga o'zingiz xohlagan o'zgartirishlarni kiritish yoki shaxsiy gid buyurtma berish uchun biz bilan bog'laning.</p>
              </div>

              <div className="space-y-4 text-xs text-gray-600">
                <div className="flex items-center space-x-3">
                  <div className="bg-[#F4F4F2] p-2 text-brand-900 border border-black/5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="font-sans font-medium">+998 71 200 00 00 / +998 90 987 65 43</span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-[#F4F4F2] p-2 text-brand-900 border border-black/5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="font-sans font-medium">info@uztravel.uz</span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="bg-[#F4F4F2] p-2 text-brand-900 border border-black/5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="font-sans font-medium">O'zbekiston, Toshkent, Amir Temur shoh ko'chasi, 12-bino</span>
                </div>
              </div>
            </div>

            {/* Direct Form */}
            <div className="md:col-span-7">
              {inquirySuccess ? (
                <div className="bg-green-50 border border-green-150 p-6 text-center space-y-3" id="inquiry-success-state">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto animate-bounce" />
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-gray-900">Sizning so'rovingiz qabul qilindi!</h4>
                  <p className="text-xs text-gray-500">Menejerlarimiz 10 daqiqa ichida siz bilan bog'lanishadi. Sayohat so'rovingiz muvaffaqiyatli saqlandi!</p>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4 text-left" id="inquiry-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Ismingiz <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="Masalan: Azizbek"
                        className="w-full px-3 py-2 bg-[#F4F4F2] border border-black/10 text-xs text-gray-950 focus:outline-none focus:ring-1 focus:ring-[#C5A059] transition-all"
                        id="inquiry-input-name"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Telefon raqamingiz <span className="text-red-500">*</span></label>
                      <input
                        type="tel"
                        required
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        placeholder="+998 90 123 45 67"
                        className="w-full px-3 py-2 bg-[#F4F4F2] border border-black/10 text-xs text-gray-950 focus:outline-none focus:ring-1 focus:ring-[#C5A059] transition-all"
                        id="inquiry-input-phone"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Sizga qiziqarli yo'nalish</label>
                    <select
                      value={inquiryTour}
                      onChange={(e) => setInquiryTour(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F4F4F2] border border-black/10 text-xs text-gray-950 focus:outline-none focus:ring-1 focus:ring-[#C5A059] transition-all"
                      id="inquiry-select-tour"
                    >
                      <option value="Umumiy Konsultatsiya">Umumiy Konsultatsiya</option>
                      <option value="Ipak Yo'li Afsonasi">Ipak Yo'li Afsonasi (7 kun)</option>
                      <option value="Xiva Ertagi">Xiva Ertagi (4 kun)</option>
                      <option value="Zomin Tog'lari">Zomin Tog'lari (3 kun)</option>
                      <option value="Xususiy VIP Sayohat">Xususiy VIP Sayohat (Maxsus)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Qo'shimcha izohingiz</label>
                    <textarea
                      rows={2}
                      value={inquiryNotes}
                      onChange={(e) => setInquiryNotes(e.target.value)}
                      placeholder="Qanday qo'shimcha ma'lumot olishni istaysiz?"
                      className="w-full px-3 py-2 bg-[#F4F4F2] border border-black/10 text-xs text-gray-950 focus:outline-none focus:ring-1 focus:ring-[#C5A059] transition-all resize-none"
                      id="inquiry-input-notes"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={inquiryLoading}
                    className="w-full bg-brand-900 hover:bg-black text-white font-bold py-3.5 px-4 text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                    id="btn-submit-inquiry"
                  >
                    {inquiryLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                        <span>Sinxronlanmoqda...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>Bepul Konsultatsiya Olish</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>
        </section>

      </main>

      {/* Elegant Footer */}
      <footer className="bg-brand-900 text-white border-t border-black pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#C5A059] flex items-center justify-center font-sans">
                <span className="text-white font-black text-lg">U</span>
              </div>
              <span className="font-sans text-xl font-black tracking-tighter uppercase text-white block">
                UZTRAVEL
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Premium turlar, tezyurar poyezd chiptalari va shaxsiy gidlarni o'z ichiga olgan premium sayohat xizmati. O'zbekistonning haqiqiy sehri biz bilan kashf etiladi.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#C5A059] mb-4">Shaharlarimiz</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#about" className="hover:text-white transition-colors">Samarqand - Moviy Gumbazlar</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Buxoro - Muqaddas shahar</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Xiva - Ochiq osmondagi muzey</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Zomin - O'zbek Shveytsariyasi</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#C5A059] mb-4">Xizmatlar</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#tours" className="hover:text-white transition-colors">Klassik Tarixiy Turlar</a></li>
              <li><a href="#tours" className="hover:text-white transition-colors">Ekologik va tog' sayohatlari</a></li>
              <li><a href="#tours" className="hover:text-white transition-colors">Ziyorat turizmi va VIP xizmat</a></li>
              <li><span className="text-[#C5A059] font-bold">Onlayn Sayohat Konstruktori</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#C5A059] mb-4">Aloqa & Ish Vaqti</h4>
            <ul className="space-y-2 text-xs text-gray-400 leading-relaxed">
              <li><strong>Murojaatlar uchun:</strong> +998 71 200 00 00</li>
              <li><strong>Ish vaqti:</strong> Dush - Shanba, 09:00 - 19:00</li>
              <li><strong>Telegram / Instagram:</strong> @uztravel_premium</li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2026 UZTRAVEL Premium Tour Operator. Barcha huquqlar himoyalangan.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-white transition-colors cursor-pointer" onClick={() => setIsAdminOpen(true)}>Menejerlar Tizimi</span>
            <span>·</span>
            <span>O'zbekistonda ishlab chiqilgan</span>
          </div>
        </div>
      </footer>

      {/* Floating Action Button for AI Advisor */}
      <button
        onClick={() => setIsAdvisorOpen(true)}
        className="fixed bottom-6 right-6 z-30 bg-brand-900 text-white hover:text-white p-4 shadow-2xl border border-white/10 hover:bg-black transition-all group flex items-center space-x-2 cursor-pointer"
        title="AI Sayohat Maslahatchisi"
        id="floating-ai-button"
      >
        <Sparkles className="w-6 h-6 text-[#C5A059] animate-pulse group-hover:rotate-12 transition-transform" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out text-xs font-bold uppercase tracking-wider whitespace-nowrap">
          AI Maslahatchi
        </span>
      </button>

      {/* Modals & Overlays */}
      {selectedTourForBooking && (
        <BookingModal
          tour={selectedTourForBooking}
          onClose={() => {
            setSelectedTourForBooking(null);
            setMapSelectedRegions([]); // clear after modal closes
          }}
          onBookingSuccess={() => {}}
          initialRegions={mapSelectedRegions}
        />
      )}

      <AIAdvisor
        isOpen={isAdvisorOpen}
        onClose={() => setIsAdvisorOpen(false)}
        onBookTourName={handleBookCustomTourName}
      />

      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

    </div>
  );
}
