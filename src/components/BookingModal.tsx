import React, { useState } from "react";
import { TourPackage } from "../types";
import { 
  X, 
  Send, 
  CheckCircle, 
  HelpCircle, 
  Loader2, 
  Award, 
  Zap, 
  Compass, 
  MapPin, 
  DollarSign, 
  Users, 
  Calendar, 
  ChevronRight, 
  ChevronLeft, 
  Building, 
  Car, 
  Check, 
  Clock 
} from "lucide-react";

interface BookingModalProps {
  tour: TourPackage | null;
  onClose: () => void;
  onBookingSuccess: () => void;
  initialRegions?: string[];
}

const AVAILABLE_REGIONS = [
  { id: "Samarqand", name: "Samarqand", desc: "Registon maydoni, qadimiy maqbaralar va afsonaviy madaniyat." },
  { id: "Buxoro", name: "Buxoro", desc: "Minorai Kalon, ko'hna Ark qal'asi va sharqona savdo gumbazlari." },
  { id: "Xiva", name: "Xiva (Xorazm)", desc: "Ichan-Qal'a ochiq osmon ostidagi muzey-shahar ertagi." },
  { id: "Toshkent", name: "Toshkent", desc: "Zamonaviy poytaxt megapolis, Chorsu bozori va bog'lar." },
  { id: "Zomin", name: "Zomin (Jizzax)", desc: "O'zbekiston Shveytsariyasi tog'lari, toza havo va archazorlar." },
  { id: "Vodiy", name: "Farg'ona vodiysi", desc: "Qo'qon xonligi saroyi, Marg'ilon atlaslari va Rishton kulolchiligi." },
  { id: "Termiz", name: "Surxondaryo (Termiz)", desc: "Qadimiy budda ibodatxonalari va betakror tog' kanyonlari." },
  { id: "Moynoq", name: "Mo'ynoq (Orol dengizi)", desc: "Kemalar qabristoni va unutilmas sarguzashtli sahro sayohati." }
];

const TOUR_CATEGORIES = [
  { id: "classic", title: "Klassik Tarixiy Sayohat", desc: "Samarqand, Buxoro, Xiva bo'ylab buyuk ipak yo'li merosi." },
  { id: "eco", title: "Ekologik va Tog' Sayohati", desc: "Zomin tog'lari, Chorvoq ko'li va go'zal tabiat qo'ynida dam olish." },
  { id: "ziyorat", title: "Ziyorat Turizmi", desc: "Muqaddas islomiy qadamjolar, tariqat pirlari ziyoratgohlari." },
  { id: "adventure", title: "Sarguzashtli & Sahro Safari", desc: "Qizilqum sahrosida o'tovlar, tuya sayri va Orol dengizi sayohati." },
  { id: "vip", title: "Maxsus Kombinatsiyalashgan VIP", desc: "Siz uchun maxsus ishlab chiqilgan barcha viloyatlar bo'ylab hashamatli tur." }
];

export default function BookingModal({
  tour,
  onClose,
  onBookingSuccess,
  initialRegions
}: BookingModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  
  // Custom states for wizard
  const [selectedRegions, setSelectedRegions] = useState<string[]>(
    initialRegions && initialRegions.length > 0
      ? initialRegions
      : tour && tour.title.toLowerCase().includes("samarqand")
      ? ["Samarqand"]
      : []
  );
  const [daysCount, setDaysCount] = useState(5);
  const [hotelClass, setHotelClass] = useState("4star"); // 3star, 4star, 5star
  const [transportType, setTransportType] = useState("train"); // train, vip, standard
  const [needGuide, setNeedGuide] = useState(true);

  // Core submission states
  const [name, setName] = useState("Иван Петров");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [tourName, setTourName] = useState(tour ? tour.title : "Klassik Tarixiy Sayohat");
  const [peopleCount, setPeopleCount] = useState(1);
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  // CRM custom fields requested by user
  const [responsible, setResponsible] = useState("Azizbek");
  const [destination, setDestination] = useState(tour ? tour.title : "Samarqand & Buxoro");
  const [flightDate, setFlightDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [hasChildren, setHasChildren] = useState(false);
  const [hotelStars, setHotelStars] = useState("4★");
  const [birthDate, setBirthDate] = useState("");
  const [passportNo, setPassportNo] = useState("");
  const [passportExpiry, setPassportExpiry] = useState("");
  const [company, setCompany] = useState("");
  const [workPhone, setWorkPhone] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [position, setPosition] = useState("");
  const [language, setLanguage] = useState("O'zbekcha");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Live budget pricing calculation logic
  const basePrice = 45; // base admin/service fee per person
  const regionMultiplier = selectedRegions.length * 35;
  const transportCost = transportType === "vip" ? 90 : transportType === "train" ? 30 : 12;
  const hotelCost = hotelClass === "5star" ? 85 : hotelClass === "4star" ? 40 : 15;
  const guideCost = needGuide ? 25 : 0;

  const pricePerPerson = basePrice + regionMultiplier + transportCost + (hotelCost * daysCount) + (guideCost * daysCount);
  const totalEstimatedPrice = Math.round(pricePerPerson * peopleCount);
  
  const UZS_EXCHANGE_RATE = 12600;
  const totalEstimatedPriceUZS = totalEstimatedPrice * UZS_EXCHANGE_RATE;

  const toggleRegion = (regionName: string) => {
    if (selectedRegions.includes(regionName)) {
      setSelectedRegions(selectedRegions.filter(r => r !== regionName));
    } else {
      setSelectedRegions([...selectedRegions, regionName]);
    }
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (selectedRegions.length === 0) {
        setErrorMsg("Iltimos, sayohat qilmoqchi bo'lgan kamida bitta viloyatni tanlang!");
        return;
      }
      setErrorMsg("");
      setCurrentStep(3);
    } else if (currentStep === 3) {
      setCurrentStep(4);
    }
  };

  const handlePrevStep = () => {
    setErrorMsg("");
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      setErrorMsg("Ism va Telefon raqamingizni kiritish majburiydir!");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    // Package details as note string
    const regionNamesStr = selectedRegions.join(", ");
    const hotelStr = hotelClass === "5star" ? "5★ Hashamatli VIP" : hotelClass === "4star" ? "4★ Premium Biznes" : "3★ Budjet / Mehmon uyi";
    const transportStr = transportType === "vip" ? "VIP Yo'ltanlamas (Chevrolet/Tahoe)" : transportType === "train" ? "Tezyurar Afrosiyob Poyezdi" : "Standart Transport/Avtobus";
    const guideStr = needGuide ? "Ha (Professional Gid)" : "Yo'q";

    const compiledNotes = `
[BUYURTMA CRM DIAGNOSTIKA]
Ism: ${name}
Mas'ul xodim: ${responsible}
Sayohat yo'nalishi: ${destination}
Uchish sanasi: ${flightDate || "Kiritilmagan"}
Qaytish sanasi: ${returnDate || "Kiritilmagan"}
Turistlar soni: ${peopleCount} ta
Bolalar bormi: ${hasChildren ? "Ha" : "Yo'q"}
Mehmonxona yulduzi: ${hotelStars}
Tug'ilgan kuni: ${birthDate || "Kiritilmagan"}
Pasport ma'lumotlari: ${passportNo || "Kiritilmagan"} (Amal qilish muddati: ${passportExpiry || "Kiritilmagan"})
Kompaniya: ${company || "Kiritilmagan"} (Lavozim: ${position || "Kiritilmagan"})
Ishchi telefon: ${workPhone || "Kiritilmagan"}
Ishchi email: ${workEmail || "Kiritilmagan"}
Til afzalligi: ${language}
Tashrif viloyatlari: ${regionNamesStr}
Sayohat davomiyligi: ${daysCount} kun
Mehmonxona darajasi: ${hotelStr}
Transport turi: ${transportStr}
Gid xizmati: ${guideStr}
Taxminiy hisoblangan byudjet: ${new Intl.NumberFormat("uz-UZ").format(totalEstimatedPriceUZS)} so'm ($${totalEstimatedPrice})
Mijozning qo'shimcha izohi: ${notes || "Kiritilmagan"}
`.trim();

    try {
      const response = await fetch("/api/crm/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          phone,
          email,
          tourName: tour ? tour.title : `${tourName} (Custom)`,
          peopleCount,
          date: flightDate || date || new Date().toISOString().split("T")[0],
          notes: compiledNotes,
          responsible,
          budget: totalEstimatedPriceUZS,
          destination,
          flightDate,
          returnDate,
          hasChildren,
          hotelStars,
          birthDate,
          passportNo,
          passportExpiry,
          company,
          workPhone,
          workEmail,
          position,
          language
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
        setResponseMessage(data.message);
        onBookingSuccess();
      } else {
        setErrorMsg(data.error || "Arizani jo'natishda xatolik yuz berdi.");
      }
    } catch (err: any) {
      setErrorMsg("Tarmoq xatosi. Iltimos, server ishlayotganiga ishonch hosil qiling.");
    } finally {
      setLoading(false);
    }
  };

  if (!tour) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-900/60 backdrop-blur-xs">
      {/* Modal Container */}
      <div 
        className="bg-[#F4F4F2] w-full max-w-2xl overflow-hidden border border-black flex flex-col max-h-[95vh]"
        id="booking-modal-container"
      >
        {/* Header */}
        <div className="bg-brand-900 text-white p-5 flex justify-between items-center relative border-b border-black">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold block mb-1">
              {tour ? "Tour Band Qilish" : "Onlayn Sayohat Konstruktori"}
            </span>
            <h3 className="font-sans text-lg font-black uppercase tracking-tight">
              {tour ? `${tour.title}` : "Shaxsiy Sayohat Loyihasini Tuzish"}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-[#C5A059] transition-colors cursor-pointer"
            id="btn-close-booking-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Stepper Indicator (only visible if not success state) */}
        {!success && (
          <div className="bg-white border-b border-black/10 px-6 py-3 flex items-center justify-between text-xs text-gray-500 font-sans">
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-none flex items-center justify-center font-bold text-[10px] ${currentStep >= 1 ? "bg-brand-900 text-[#C5A059]" : "bg-gray-100 text-gray-400 border border-black/10"}`}>1</span>
              <span className={`font-bold uppercase text-[9px] tracking-wider ${currentStep === 1 ? "text-brand-900" : "text-gray-400"}`}>Tur turi</span>
            </div>
            <div className="h-px bg-black/10 flex-grow mx-2"></div>
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-none flex items-center justify-center font-bold text-[10px] ${currentStep >= 2 ? "bg-brand-900 text-[#C5A059]" : "bg-gray-100 text-gray-400 border border-black/10"}`}>2</span>
              <span className={`font-bold uppercase text-[9px] tracking-wider ${currentStep === 2 ? "text-brand-900" : "text-gray-400"}`}>Viloyatlar</span>
            </div>
            <div className="h-px bg-black/10 flex-grow mx-2"></div>
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-none flex items-center justify-center font-bold text-[10px] ${currentStep >= 3 ? "bg-brand-900 text-[#C5A059]" : "bg-gray-100 text-gray-400 border border-black/10"}`}>3</span>
              <span className={`font-bold uppercase text-[9px] tracking-wider ${currentStep === 3 ? "text-brand-900" : "text-gray-400"}`}>Kalkulyator</span>
            </div>
            <div className="h-px bg-black/10 flex-grow mx-2"></div>
            <div className="flex items-center space-x-2">
              <span className={`w-5 h-5 rounded-none flex items-center justify-center font-bold text-[10px] ${currentStep >= 4 ? "bg-brand-900 text-[#C5A059]" : "bg-gray-100 text-gray-400 border border-black/10"}`}>4</span>
              <span className={`font-bold uppercase text-[9px] tracking-wider ${currentStep === 4 ? "text-brand-900" : "text-gray-400"}`}>Mijoz</span>
            </div>
          </div>
        )}

        {/* Success / Form State Split */}
        <div className="overflow-y-auto p-5 md:p-6 flex-grow">
          {success ? (
            <div className="text-center py-6 space-y-6" id="booking-success-state">
              <div className="mx-auto w-14 h-14 bg-white text-green-600 flex items-center justify-center border border-black/15 shadow-sm">
                <CheckCircle className="w-9 h-9" />
              </div>
              <div className="space-y-1">
                <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-brand-900">
                  Sayohat loyihangiz muvaffaqiyatli saqlandi!
                </h4>
                <p className="text-gray-500 text-xs max-w-md mx-auto">
                  Sizning shaxsiy sayohat dasturingiz muvaffaqiyatli qabul qilindi. Hozirda tajribali sayohat dizaynerimiz ushbu loyihani ko'rib chiqmoqda.
                </p>
              </div>

              {/* Client-facing clean receipt card */}
              <div className="bg-white p-5 border border-black/10 max-w-md mx-auto text-left space-y-3">
                <div className="flex items-center space-x-2">
                  <Compass className="w-5 h-5 text-[#C5A059]" />
                  <span className="text-[10px] font-bold text-brand-900 uppercase tracking-widest">
                    Sayohat Loyihasi Tafsilotlari:
                  </span>
                </div>
                <div className="text-xs text-gray-500 space-y-2">
                  <p>
                    <strong className="text-brand-900 uppercase text-[9px] tracking-wider">Buyurtmachi:</strong> {name}
                  </p>
                  <p>
                    <strong className="text-brand-900 uppercase text-[9px] tracking-wider">Telefon raqam:</strong> {phone}
                  </p>
                  <p>
                    <strong className="text-brand-900 uppercase text-[9px] tracking-wider">Tashrif hududlari:</strong> {selectedRegions.join(", ")}
                  </p>
                  <p>
                    <strong className="text-brand-900 uppercase text-[9px] tracking-wider">Sayohat davomiyligi:</strong> {daysCount} kun
                  </p>
                  <p>
                    <strong className="text-brand-900 uppercase text-[9px] tracking-wider">Taxminiy Byudjet:</strong> ${totalEstimatedPrice}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-2 border-t border-black/5 pt-2 italic">
                    * Bizning shaxsiy maslahatchimiz 10 daqiqa ichida siz bilan bog'lanib, chiptalar va mehmonxonalar bandligini tasdiqlaydi hamda dasturni yakuniy holatga keltiradi.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="bg-brand-900 hover:bg-black text-white font-bold py-2.5 px-6 text-xs uppercase tracking-widest transition-all cursor-pointer border border-brand-900"
                  id="btn-success-close"
                >
                  Yopish
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {errorMsg && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 text-xs font-mono" id="booking-error-msg">
                  {errorMsg}
                </div>
              )}

              {/* STEP 1: SELECT TOUR CATEGORY */}
              {currentStep === 1 && (
                <div className="space-y-4 text-left animate-fadeIn" id="step-1-content">
                  <div className="border-b border-black/5 pb-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059] flex items-center space-x-1.5">
                      <Compass className="w-3.5 h-3.5" />
                      <span>1-QADAM: SAYOHAT TOIFASINI TANLANISHI</span>
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">Siz qiziqayotgan sayohat turi yoki yo'nalish uslubini belgilang:</p>
                  </div>

                  {tour ? (
                    <div className="bg-white p-4 border border-black/10 flex items-start space-x-3">
                      <Award className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Tanlangan maxsus paket</span>
                        <p className="text-xs text-brand-900 font-bold font-sans">
                          {tour.title} — ${tour.price} (Barcha shart-sharoitlar kiritilgan)
                        </p>
                        <p className="text-[10px] text-gray-400 mt-1">Ushbu paketni viloyat va qo'shimcha parametrlar orqali yanada moslashtirishingiz mumkin.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-3">
                      {TOUR_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setTourName(cat.title);
                            handleNextStep();
                          }}
                          className={`p-3 text-left border cursor-pointer transition-all flex flex-col justify-start items-start gap-1 ${
                            tourName === cat.title 
                              ? "bg-brand-900 text-white border-black" 
                              : "bg-white border-black/10 hover:border-black text-gray-900"
                          }`}
                          id={`cat-card-${cat.id}`}
                        >
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${tourName === cat.title ? "text-[#C5A059]" : "text-[#C5A059]"}`}>
                            {cat.title}
                          </span>
                          <span className={`text-[11px] leading-relaxed ${tourName === cat.title ? "text-gray-300" : "text-gray-500"}`}>
                            {cat.desc}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={handleNextStep}
                      className="bg-brand-900 hover:bg-black text-white font-bold py-2.5 px-6 text-xs uppercase tracking-widest transition-all flex items-center space-x-1 border border-brand-900 cursor-pointer"
                      id="btn-step1-next"
                    >
                      <span>Viloyatlarni Tanlash</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: SELECT REGIONS */}
              {currentStep === 2 && (
                <div className="space-y-4 text-left animate-fadeIn" id="step-2-content">
                  <div className="border-b border-black/5 pb-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059] flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>2-QADAM: TASHRIF BUYURILADIGAN HUDUDLAR</span>
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">Sayohat davomida qaysi viloyatlarga borishni istaysiz? (Bir nechta tanlash mumkin):</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[42vh] overflow-y-auto pr-1">
                    {AVAILABLE_REGIONS.map((reg) => {
                      const isSelected = selectedRegions.includes(reg.id);
                      return (
                        <button
                          key={reg.id}
                          onClick={() => toggleRegion(reg.id)}
                          className={`p-3 text-left border cursor-pointer transition-all flex items-start gap-2.5 ${
                            isSelected 
                              ? "bg-white border-black ring-1 ring-black" 
                              : "bg-white border-black/10 hover:border-black"
                          }`}
                          id={`region-btn-${reg.id}`}
                        >
                          <div className={`w-4 h-4 flex items-center justify-center flex-shrink-0 border mt-0.5 ${isSelected ? "bg-brand-900 border-black text-[#C5A059]" : "border-black/20 bg-gray-50"}`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-900 block">
                              {reg.name}
                            </span>
                            <span className="text-[10px] text-gray-400 block leading-tight mt-0.5">
                              {reg.desc}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-black/10 flex justify-between items-center">
                    <button
                      onClick={handlePrevStep}
                      className="bg-transparent hover:bg-black/5 text-gray-500 font-bold py-2.5 px-4 text-xs uppercase tracking-widest transition-all flex items-center space-x-1 cursor-pointer"
                      id="btn-step2-prev"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Orqaga</span>
                    </button>

                    <button
                      onClick={handleNextStep}
                      disabled={selectedRegions.length === 0}
                      className="bg-brand-900 hover:bg-black text-white font-bold py-2.5 px-6 text-xs uppercase tracking-widest transition-all flex items-center space-x-1 border border-brand-900 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      id="btn-step2-next"
                    >
                      <span>Konfigurator va Kalkulyator</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: CUSTOM CALCULATOR AND CONFIRMED OPTIONS */}
              {currentStep === 3 && (
                <div className="space-y-4 text-left animate-fadeIn" id="step-3-content">
                  <div className="border-b border-black/5 pb-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059] flex items-center space-x-1.5">
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>3-QADAM: PREMIUM KONFIGURATOR & BYUDJET HISOBI</span>
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">Sharoit va davomiylikni sozlash orqali real vaqtda taxminiy narxni hisoblang:</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Left Column: Form Controls */}
                    <div className="space-y-3 bg-white p-4 border border-black/10">
                      
                      {/* Sayohat muddati */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                          Sayohat Davomiyligi (KUN)
                        </label>
                        <div className="flex items-center space-x-2">
                          <button 
                            type="button" 
                            onClick={() => setDaysCount(prev => Math.max(1, prev - 1))}
                            className="w-8 h-8 border border-black/15 flex items-center justify-center font-bold text-gray-600 hover:bg-[#F4F4F2]"
                          >-</button>
                          <span className="w-12 text-center text-xs font-black text-brand-900 font-mono">{daysCount} kun</span>
                          <button 
                            type="button" 
                            onClick={() => setDaysCount(prev => Math.min(30, prev + 1))}
                            className="w-8 h-8 border border-black/15 flex items-center justify-center font-bold text-gray-600 hover:bg-[#F4F4F2]"
                          >+</button>
                        </div>
                      </div>

                      {/* Mehmonxona darajasi */}
                      <div className="space-y-1 pt-1">
                        <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                          Mehmonxona Toifasi
                        </label>
                        <div className="grid grid-cols-3 gap-1.5">
                          {[
                            { id: "3star", label: "3★ Budjet" },
                            { id: "4star", label: "4★ Premium" },
                            { id: "5star", label: "5★ VIP" }
                          ].map((h) => (
                            <button
                              key={h.id}
                              type="button"
                              onClick={() => setHotelClass(h.id)}
                              className={`py-1.5 text-[10px] font-bold uppercase tracking-tight border cursor-pointer ${hotelClass === h.id ? "bg-brand-900 text-white border-black" : "bg-gray-50 text-gray-500 border-black/10"}`}
                            >
                              {h.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Transport turi */}
                      <div className="space-y-1 pt-1">
                        <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                          Ichki Transport turi
                        </label>
                        <div className="grid grid-cols-3 gap-1.5">
                          {[
                            { id: "standard", label: "Standart" },
                            { id: "train", label: "Afrosiyob" },
                            { id: "vip", label: "VIP SUV" }
                          ].map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setTransportType(t.id)}
                              className={`py-1.5 text-[10px] font-bold uppercase tracking-tight border cursor-pointer ${transportType === t.id ? "bg-brand-900 text-white border-black" : "bg-gray-50 text-gray-500 border-black/10"}`}
                            >
                              {t.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Gid xizmati */}
                      <div className="flex items-center space-x-3 pt-2">
                        <input
                          type="checkbox"
                          id="guide-checkbox"
                          checked={needGuide}
                          onChange={(e) => setNeedGuide(e.target.checked)}
                          className="w-4 h-4 text-brand-900 focus:ring-black border-black/20"
                        />
                        <label htmlFor="guide-checkbox" className="text-[10px] font-bold text-brand-900 uppercase tracking-wider cursor-pointer">
                          Professional Gid Xizmati (+ $25)
                        </label>
                      </div>

                      {/* Sayyohlar soni */}
                      <div className="space-y-1 pt-1">
                        <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                          Sayyohlar soni (Kishi)
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="100"
                          value={peopleCount}
                          onChange={(e) => setPeopleCount(parseInt(e.target.value) || 1)}
                          className="w-full px-3 py-1.5 bg-gray-50 border border-black/10 focus:outline-none text-brand-900 text-xs font-mono"
                        />
                      </div>
                    </div>

                    {/* Right Column: Live Pricing Output Screen */}
                    <div className="bg-brand-900 text-white p-4 flex flex-col justify-between border border-black">
                      <div className="space-y-3">
                        <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">
                          SAYOHAT TAFSILOTLARI VA ESTIMATE
                        </span>
                        
                        <div className="text-xs space-y-1.5 text-gray-200 font-sans border-b border-white/10 pb-3">
                          <p>
                            <strong className="text-white uppercase text-[9px] tracking-wider">Yo'nalish:</strong>{" "}
                            {tour ? "Maxsus paket" : tourName}
                          </p>
                          <p>
                            <strong className="text-white uppercase text-[9px] tracking-wider">Viloyatlar:</strong>{" "}
                            {selectedRegions.join(", ")}
                          </p>
                          <p>
                            <strong className="text-white uppercase text-[9px] tracking-wider">Muddati:</strong> {daysCount} kun / {peopleCount} kishi
                          </p>
                          <p>
                            <strong className="text-white uppercase text-[9px] tracking-wider">Sharoit:</strong>{" "}
                            {hotelClass === "5star" ? "5★ Hashamatli" : hotelClass === "4star" ? "4★ Premium" : "3★ Budjet"} mehmonxona,{" "}
                            {transportType === "vip" ? "VIP Mashina" : transportType === "train" ? "Afrosiyob" : "Avtobus"} transporti.
                          </p>
                        </div>
                      </div>

                      <div className="pt-3">
                        <span className="text-[10px] text-[#C5A059] font-bold uppercase block tracking-wider">
                          Taxminiy Hisoblangan Byudjet
                        </span>
                        <div className="flex items-baseline space-x-1 mt-1">
                          <span className="text-3xl font-black text-white font-sans">${totalEstimatedPrice}</span>
                          <span className="text-xs text-gray-300">/ jami</span>
                        </div>
                        <p className="text-[9px] text-gray-400 italic mt-2 leading-tight">
                          * Narx ichiga barcha tanlangan mehmonxona, transport, biletlar va gid xizmati xarajatlari kiritilgan. Mutaxassislarimiz bu loyihani yanada aniqlashtirib berishadi.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-black/10 flex justify-between items-center">
                    <button
                      onClick={handlePrevStep}
                      className="bg-transparent hover:bg-black/5 text-gray-500 font-bold py-2.5 px-4 text-xs uppercase tracking-widest transition-all flex items-center space-x-1 cursor-pointer"
                      id="btn-step3-prev"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Orqaga</span>
                    </button>

                    <button
                      onClick={handleNextStep}
                      className="bg-brand-900 hover:bg-black text-white font-bold py-2.5 px-6 text-xs uppercase tracking-widest transition-all flex items-center space-x-1 border border-brand-900 cursor-pointer"
                      id="btn-step3-next"
                    >
                      <span>Aloqa & Buyurtma Berish</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: CONTACT INFO & SUBMIT */}
              {currentStep === 4 && (
                <form onSubmit={handleSubmit} className="space-y-4 text-left animate-fadeIn max-h-[55vh] overflow-y-auto pr-1" id="booking-form">
                  <div className="border-b border-black/5 pb-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059] flex items-center space-x-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>4-QADAM: CRM BUYURTMA TAFSILOTLARINI SOZLASH</span>
                    </h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">amoCRM tizimiga to'liq va avtomatik sinxronizatsiya qilinadigan so'rovnomani yakunlang:</p>
                  </div>

                  {/* SECTION 1: SAYOHAT TAFSILOTLARI */}
                  <div className="space-y-3 p-3 bg-black/5 border border-black/5">
                    <span className="text-[9px] font-black uppercase text-[#C5A059] block tracking-wider">1. Sayohat va Tizim Tafsilotlari</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {/* Responsible */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Отв-ный (Mas'ul) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={responsible}
                          onChange={(e) => setResponsible(e.target.value)}
                          placeholder="Azizbek"
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Travel direction */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Sayohat yo‘nalishi
                        </label>
                        <select
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        >
                          <option value="Samarqand & Buxoro">Samarqand & Buxoro</option>
                          <option value="Xiva Ertagi">Xiva Ertagi</option>
                          <option value="Zomin Tog'lari">Zomin Tog'lari</option>
                          <option value="Chorvoq & Bo'stonliq">Chorvoq & Bo'stonliq</option>
                          <option value="Orol Bo'yi & Mo'ynoq">Orol Bo'yi & Mo'ynoq</option>
                          <option value="Vodiy Dunyosi">Vodiy Dunyosi</option>
                          <option value="Janubiy Termiz">Janubiy Termiz</option>
                        </select>
                      </div>

                      {/* Uchish sanasi */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Uchish sanasi
                        </label>
                        <input
                          type="date"
                          value={flightDate}
                          onChange={(e) => setFlightDate(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Qaytish sanasi */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Qaytish sanasi
                        </label>
                        <input
                          type="date"
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Turistlar soni */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Turistlar soni
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="50"
                          value={peopleCount}
                          onChange={(e) => setPeopleCount(parseInt(e.target.value) || 1)}
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Bolalar bormi */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Bolalar bormi?
                        </label>
                        <select
                          value={hasChildren ? "yes" : "no"}
                          onChange={(e) => setHasChildren(e.target.value === "yes")}
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        >
                          <option value="no">Yo'q</option>
                          <option value="yes">Ha (Bor)</option>
                        </select>
                      </div>

                      {/* Mehmonxona yulduzi */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Mehmonxona yulduzi
                        </label>
                        <select
                          value={hotelStars}
                          onChange={(e) => setHotelStars(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        >
                          <option value="3★">3★ Standart</option>
                          <option value="4★">4★ Premium</option>
                          <option value="5★">5★ Hashamatli</option>
                          <option value="Bez zvezd">Yulduzsiz / Mehmon uyi</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* SECTION 2: MIJOZ MA'LUMOTLARI */}
                  <div className="space-y-3 p-3 bg-black/5 border border-black/5">
                    <span className="text-[9px] font-black uppercase text-[#C5A059] block tracking-wider">2. Mijoz va Pasport Ma'lumotlari</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          F.I.Sh. (Ism-sharif) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Иван Петров"
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Tug‘ilgan kuni */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Tug‘ilgan kuni
                        </label>
                        <input
                          type="date"
                          value={birthDate}
                          onChange={(e) => setBirthDate(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Passport series & number */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Pasport seriyasi va raqami
                        </label>
                        <input
                          type="text"
                          value={passportNo}
                          onChange={(e) => setPassportNo(e.target.value)}
                          placeholder="AA1234567"
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all uppercase"
                        />
                      </div>

                      {/* Pasport amal qilish muddati */}
                      <div className="space-y-1 col-span-1 md:col-span-2 lg:col-span-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Pasport amal qilish muddati
                        </label>
                        <input
                          type="date"
                          value={passportExpiry}
                          onChange={(e) => setPassportExpiry(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Telefon */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Tel <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+998 90 123 45 67"
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* E-mail */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Email manzili
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="shaxsiy@mail.com"
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* SECTION 3: KOMPANIYA & ALOQA */}
                  <div className="space-y-3 p-3 bg-black/5 border border-black/5">
                    <span className="text-[9px] font-black uppercase text-[#C5A059] block tracking-wider">3. Kompaniya va Ish joyi Tafsilotlari</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {/* Kompaniya */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Компания (Kompaniya)
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="MCHJ Premium"
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Lavozim */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Должность (Lavozim)
                        </label>
                        <input
                          type="text"
                          value={position}
                          onChange={(e) => setPosition(e.target.value)}
                          placeholder="Direktor"
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Ishchi tel */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Раб. тел. (Ishchi tel)
                        </label>
                        <input
                          type="text"
                          value={workPhone}
                          onChange={(e) => setWorkPhone(e.target.value)}
                          placeholder="+998 71 200 00 00"
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Ishchi email */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Email раб. (Ishchi email)
                        </label>
                        <input
                          type="email"
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder="work@company.uz"
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        />
                      </div>

                      {/* Til afzalligi */}
                      <div className="space-y-1">
                        <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                          Til (Muloqot tili)
                        </label>
                        <select
                          value={language}
                          onChange={(e) => setLanguage(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all"
                        >
                          <option value="O'zbekcha">O'zbekcha</option>
                          <option value="Русский">Русский</option>
                          <option value="English">English</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Special Notes / Request */}
                  <div className="space-y-1">
                    <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                      Qo'shimcha istaklar yoki maxsus talablar
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Masalan: Afrosiyob poyezdi chiptasi VIP bo'lsin, vegetarianlik taomlari yoki ingliz tilida so'zlashuvchi gid kerak."
                      className="w-full px-3 py-2 bg-white border border-black/10 focus:outline-none focus:ring-1 focus:ring-[#C5A059] text-gray-950 text-xs transition-all resize-none"
                      id="booking-input-notes"
                    />
                  </div>

                  {/* Pricing recap badge */}
                  <div className="p-3 bg-white border border-black/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-gray-500 block tracking-wider">Loyihalashtirilgan yo'nalish</span>
                      <p className="text-xs text-brand-900 font-bold">
                        {selectedRegions.join(", ")} | {daysCount} kunlik tur
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] uppercase font-bold text-[#C5A059] block tracking-wider">Hisoblangan Byudjet</span>
                      <p className="text-sm font-black text-brand-900">
                        {new Intl.NumberFormat("uz-UZ").format(totalEstimatedPriceUZS)} so'm (${totalEstimatedPrice})
                      </p>
                    </div>
                  </div>

                  {/* Actions Footer inside content */}
                  <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="bg-transparent hover:bg-black/5 text-gray-500 font-bold py-2 px-4 text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-1 cursor-pointer"
                      id="btn-step4-prev"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Orqaga</span>
                    </button>

                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-brand-900 hover:bg-black text-white font-bold py-3 px-6 text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed border border-brand-900"
                      id="btn-submit-booking"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                          <span>Yuborilmoqda...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#C5A059]" />
                          <span>Menejerga Yuborish</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
