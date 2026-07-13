import React, { useState, useEffect, useRef } from "react";
import { Compass, MapPin, Sparkles, Utensils, Calendar, ChevronRight, Info, Map as MapIcon, Layers, Settings, Check, Star } from "lucide-react";
import { APIProvider, Map, AdvancedMarker, InfoWindow, useMap } from "@vis.gl/react-google-maps";

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  "";

const hasValidKey = false; // Forced false to bypass Google Maps script loading and default to our custom interactive SVG map

interface RegionInfo {
  id: string;
  name: string;
  title: string;
  desc: string;
  sights: string[];
  delicacy: string;
  delicacyDesc: string;
  bestSeason: string;
  secretTip: string;
  // SVG path approximation on a 1000x550 coordinate grid (for fallback mode)
  svgPath: string;
  labelX: number;
  labelY: number;
  // Real Geographical Coordinates
  lat: number;
  lng: number;
  hasTours: boolean; // Whichever zone/region has tours we will highlight in green
  paths: { lat: number; lng: number }[];
}

const REGIONS: RegionInfo[] = [
  {
    id: "Qoraqalpog'iston",
    name: "Qoraqalpog'iston Respublikasi",
    title: "Orol dengizi va qadimiy qal'alar o'lkasi",
    desc: "Orol dengizi ostidagi kemalar qabristoni, Nukus san'at muzeyi (Savitskiy) va qadimiy Xorazm qal'alari maskani.",
    sights: ["Mo'ynoq kemalar qabristoni", "Savitskiy muzeyi", "Ustyurt platosi", "Chilpiq daxmasi"],
    delicacy: "Jugari Gurmigi",
    delicacyDesc: "Jo'xori unidan tayyorlanadigan qadimiy va g'oyat to'yimli qoraqalpoq milliy taomi.",
    bestSeason: "Aprel - Iyun, Sentabr - Noyabr",
    secretTip: "Chilpiq daxmasiga quyosh botish arafasida chiqing, u yerdan Amudaryoning ajoyib manzarasi ko'rinadi.",
    svgPath: "M 40 100 Q 120 85 240 70 C 255 100 265 140 270 170 C 250 190 225 210 210 215 C 195 220 180 215 165 220 Q 150 240 135 260 C 125 280 115 295 105 310 Q 75 300 45 285 C 35 210 38 150 40 100 Z",
    labelX: 150,
    labelY: 170,
    lat: 43.4827,
    lng: 59.0435,
    hasTours: true,
    paths: [
      { lat: 45.6, lng: 56.0 },
      { lat: 45.5, lng: 59.9 },
      { lat: 41.8, lng: 60.0 },
      { lat: 41.5, lng: 56.0 }
    ]
  },
  {
    id: "Xorazm",
    name: "Xorazm viloyati",
    title: "Ochiq osmon ostidagi ertaklar shahri",
    desc: "Ichan-Qal'a ochiq osmon ostidagi muzey-shahar bo'lib, har bir g'ishti ming yillik tarixdan so'zlaydi.",
    sights: ["Ichan-Qal'a", "Kalta Minor", "Tosh Hovli", "Islomxo'ja minorasi"],
    delicacy: "Xiva Shivit Oshi",
    delicacyDesc: "Ukrop suvida qorilgan yashil xamirli, go'shtli va qaylalik shohona taom.",
    bestSeason: "Mart - May, Sentabr - Noyabr",
    secretTip: "Ichan-Qal'a devorlari bo'ylab yurganda qadimiy g'ishtlardagi muhrlarni ko'rishingiz mumkin.",
    svgPath: "M 165 220 C 180 215 195 220 210 215 C 215 225 225 235 230 245 C 210 265 190 275 175 280 C 160 270 150 255 165 220 Z",
    labelX: 185,
    labelY: 255,
    lat: 41.3783,
    lng: 60.3639,
    hasTours: true,
    paths: [
      { lat: 41.8, lng: 60.0 },
      { lat: 42.0, lng: 60.8 },
      { lat: 41.3, lng: 61.6 },
      { lat: 41.0, lng: 61.1 }
    ]
  },
  {
    id: "Buxoro",
    name: "Buxoro viloyati",
    title: "Islom olamining muqaddas javohiri",
    desc: "Minorai Kalon va qadimiy savdo gumbazlari bilan mashhur qadimiy va boqiy shahar.",
    sights: ["Ark qal'asi", "Minorai Kalon", "Labi Hovuz", "Chor Minor"],
    delicacy: "G'ijduvon Kabobi",
    delicacyDesc: "Tovuq yoki qo'zichoq qiymasidan sershira qilib tayyorlanadigan dunyoga mashhur kabob.",
    bestSeason: "Butun yil davomida (Bahor va Kuz eng afzali)",
    secretTip: "Labi Hovuz yonidagi 500 yillik chinorlar soyasida o'tirib choy ho'plang.",
    svgPath: "M 105 310 C 115 295 125 280 135 260 C 150 240 160 270 175 280 C 190 275 210 265 230 245 C 245 230 260 200 270 170 C 285 175 300 220 310 260 C 320 280 340 275 350 275 C 360 310 355 330 350 355 C 300 380 240 375 180 350 C 140 340 120 325 105 310 Z",
    labelX: 270,
    labelY: 330,
    lat: 39.7747,
    lng: 64.4286,
    hasTours: true,
    paths: [
      { lat: 41.5, lng: 62.0 },
      { lat: 41.4, lng: 64.2 },
      { lat: 40.4, lng: 65.1 },
      { lat: 39.3, lng: 64.8 }
    ]
  },
  {
    id: "Navoiy",
    name: "Navoiy viloyati",
    title: "Sahro bag'ridagi tarix va sanoat chorrahasi",
    desc: "Nurota tog'lari, qadimiy petrogliflar va qizilqum sahrosining betakror tabiati uyg'unlashgan makon.",
    sights: ["Sarmishsoy petrogliflari", "Chashma majmuasi", "Aydarkol ko'li", "To'dako'l"],
    delicacy: "Nurota Sho'rvasi",
    delicacyDesc: "Tog' archa shoxlarining xushbo'y hidi va toza tog' go'shtidan tayyorlanadigan shifobaxsh sho'rva.",
    bestSeason: "Aprel - Iyun, Sentabr - Oktabr",
    secretTip: "Sarmishsoydagi 10 000 dan ortiq qadimiy qoyatosh suratlarini ko'rish uchun kamida yarim kun ajrating.",
    svgPath: "M 240 70 Q 320 65 390 60 C 410 100 435 150 435 180 C 395 230 375 250 350 275 C 340 275 320 280 310 260 C 300 220 285 175 270 170 C 265 140 255 100 240 70 Z",
    labelX: 350,
    labelY: 170,
    lat: 40.1039,
    lng: 65.3736,
    hasTours: false,
    paths: [
      { lat: 42.0, lng: 63.5 },
      { lat: 43.0, lng: 64.5 },
      { lat: 41.0, lng: 66.0 },
      { lat: 40.0, lng: 65.0 }
    ]
  },
  {
    id: "Samarqand",
    name: "Samarqand viloyati",
    title: "Yer yuzining sayqali va poytaxti",
    desc: "Amir Temur davlati poytaxti, Registon maydonining moviy mahobati har bir sayohatchining orzusidir.",
    sights: ["Registon maydoni", "Go'ri Amir maqbarasi", "Shohi Zinda", "Bibixonim masjidi"],
    delicacy: "Samarqand To'y Palovi",
    delicacyDesc: "Ziravorlar va maxsus sabzi bilan qatlam-qatlam qilib damlanadigan afsonaviy oshi lola.",
    bestSeason: "Mart - May, Sentabr - Noyabr",
    secretTip: "Shohi Zindaga tonggi soat 7 da boring - sokinlikda ziyorat qilish va rasmga olish uchun eng qulay vaqt.",
    svgPath: "M 350 275 C 375 250 395 230 410 250 C 425 265 440 285 450 310 C 455 325 435 340 425 355 C 410 365 385 365 370 355 C 355 330 360 310 350 275 Z",
    labelX: 410,
    labelY: 325,
    lat: 39.6542,
    lng: 66.9597,
    hasTours: true,
    paths: [
      { lat: 40.1, lng: 65.8 },
      { lat: 40.3, lng: 66.8 },
      { lat: 39.9, lng: 67.4 },
      { lat: 39.1, lng: 66.1 }
    ]
  },
  {
    id: "Qashqadaryo",
    name: "Qashqadaryo viloyati",
    title: "Amir Temur tug'ilgan yurt",
    desc: "Shahrisabzdagi Oqsaroy qoldiqlari, Kitob tog' rasadxonasi va Hisor tog'larining maftunkor kanyonlari.",
    sights: ["Oqsaroy majmuasi", "Ko'k Gumbaz", "Kitob qo'riqxonasi", "Langar ota masjidi"],
    delicacy: "Qashqadaryo Tandir Kabobi",
    delicacyDesc: "Archa shoxlari yordamida er osti tandirida pishiriladigan milliy brendga aylangan go'sht.",
    bestSeason: "Aprel - Sentabr",
    secretTip: "Langar ota qishlog'idagi qadimiy masjidi va kanyonga albatta boring - bu haqiqiy etnik manzil.",
    svgPath: "M 180 350 C 240 375 300 380 350 355 C 355 330 370 355 385 365 C 390 380 410 400 440 405 C 450 420 445 440 440 460 C 380 480 310 450 280 400 C 230 380 200 365 180 350 Z",
    labelX: 360,
    labelY: 415,
    lat: 38.8614,
    lng: 65.7847,
    hasTours: true,
    paths: [
      { lat: 39.0, lng: 65.5 },
      { lat: 39.2, lng: 66.5 },
      { lat: 38.0, lng: 67.0 },
      { lat: 38.2, lng: 65.8 }
    ]
  },
  {
    id: "Surxondaryo",
    name: "Surxondaryo viloyati",
    title: "Qadimiy Budda va Yunon madaniyati",
    desc: "O'zbekistonning eng janubiy va eng qadimiy shaharlaridan biri, budda ibodatxonalari va Sangardak mo'jizasi.",
    sights: ["Fayoztepa budda ibodatxonasi", "Qirq Qiz qal'asi", "Sangardak sharsharasi", "Dalvarzintepa"],
    delicacy: "Muzrabot Cho'poncha Go'shti",
    delicacyDesc: "Tog' o'tlarida boqilgan qo'zi go'shtidan qozonda tayyorlanadigan o'ta mayin va mazali go'sht.",
    bestSeason: "Sentyabr - Dekabr, Fevral - Aprel",
    secretTip: "Sangardak sharsharasi tog' toshlari orasidan to'g'ridan-to'g'ri otilib chiquvchi nodir tabiiy hodisadir.",
    svgPath: "M 440 405 C 450 420 445 440 440 460 C 445 480 455 500 470 515 C 455 525 435 525 410 515 C 400 490 415 450 440 405 Z",
    labelX: 455,
    labelY: 480,
    lat: 37.2242,
    lng: 67.2783,
    hasTours: false,
    paths: [
      { lat: 38.0, lng: 67.0 },
      { lat: 38.5, lng: 68.0 },
      { lat: 37.0, lng: 68.0 },
      { lat: 37.1, lng: 67.0 }
    ]
  },
  {
    id: "Jizzax",
    name: "Jizzax viloyati",
    title: "O'zbekistonning betakror Shveytsariyasi",
    desc: "Sof tog' havosi, asriy archazorlar, osma ko'priklar va tog' kanyonlari tabiat qo'ynida dam olish uchun mukammal.",
    sights: ["Zomin milliy bog'i", "Suffa platosi ko'prigi", "Sherbuloq suvi", "Aydarkol qirg'oqlari"],
    delicacy: "Jizzax Somisasi",
    delicacyDesc: "Katta hajmli, sershira va mayin go'sht bilan tayyorlanadigan dunyoga mashhur ulkan somsa.",
    bestSeason: "May - Sentyabr",
    secretTip: "Zomin tog'larida asriy archalar orasida piyoda yurish o'pka va asab tizimi uchun g'oyat shifobaxshdir.",
    svgPath: "M 435 180 C 460 190 480 185 505 200 C 515 220 515 240 510 260 C 485 285 470 305 450 310 C 440 285 425 265 410 250 C 395 230 410 200 435 180 Z",
    labelX: 470,
    labelY: 275,
    lat: 40.1158,
    lng: 67.8422,
    hasTours: true,
    paths: [
      { lat: 40.5, lng: 67.5 },
      { lat: 41.0, lng: 68.0 },
      { lat: 39.5, lng: 68.5 },
      { lat: 39.6, lng: 67.5 }
    ]
  },
  {
    id: "Sirdaryo",
    name: "Sirdaryo viloyati",
    title: "Oltin vodiyga eltuvchi obod voha",
    desc: "Sirdaryo sohili bo'yidagi bog'lar, baliqchilik maskanlari va unumdor paxtazorlar o'lkasi.",
    sights: ["Sirdaryo baliqchilik maskanlari", "Guliston xiyoboni", "Sardoba suv ombori"],
    delicacy: "Sirdaryo Qovurma Balig'i",
    delicacyDesc: "Sirdaryoning yangi tutilgan baliqlaridan maxsus usulda tayyorlanadigan qarsildoq taom.",
    bestSeason: "Mart - Iyun, Sentyabr - Noyabr",
    secretTip: "Daryo bo'yida kechki payt baliq sho'rva ichish haqiqiy tabiat hordig'idir.",
    svgPath: "M 505 200 C 515 220 515 240 510 260 C 525 265 535 250 540 260 C 545 240 540 215 535 205 C 520 200 512 198 505 200 Z",
    labelX: 515,
    labelY: 260,
    lat: 40.4851,
    lng: 68.7845,
    hasTours: false,
    paths: [
      { lat: 40.5, lng: 68.5 },
      { lat: 41.0, lng: 69.0 },
      { lat: 40.0, lng: 69.0 },
      { lat: 40.2, lng: 68.5 }
    ]
  },
  {
    id: "Toshkent",
    name: "Toshkent viloyati va Shahri",
    title: "Zamonaviy Sharq darvozasi va poytaxt",
    desc: "Chorvoq ko'lining maftunkor manzaralari, Amirsoy kurorti va tarix va zamonaviylik uyg'unlashgan poytaxt hayoti.",
    sights: ["Amirsoy kurorti", "Chorvoq suv ombori", "Chorsu bozori", "Hazrati Imom majmuasi"],
    delicacy: "Chorsu Norini",
    delicacyDesc: "Yupqa xamir va ot go'shtidan tayyorlanadigan norin hamda maxsus toshkentcha to'y oshi.",
    bestSeason: "Butun yil davomida (Qishda chang'i, yozda tog' salqinligi)",
    secretTip: "Chorsu bozorining markaziy gumbazi ostidan milliy shirinliklar va suzmani eng arzon narxda sotib oling.",
    svgPath: "M 535 205 C 540 215 545 240 540 260 C 555 250 575 230 585 220 C 590 195 625 180 640 160 C 625 145 600 135 570 145 C 555 170 545 190 535 205 Z",
    labelX: 585,
    labelY: 210,
    lat: 41.2995,
    lng: 69.2401,
    hasTours: true,
    paths: [
      { lat: 41.5, lng: 69.0 },
      { lat: 42.0, lng: 70.0 },
      { lat: 41.0, lng: 70.0 },
      { lat: 41.2, lng: 69.0 }
    ]
  },
  {
    id: "Namangan",
    name: "Namangan viloyati",
    title: "Gullar va shifobaxsh buloqlar yurti",
    desc: "Namangan xalqaro gullar festivali, qadimiy Axsikent arxeologik yodgorligi va Chortoq sihatgohi.",
    sights: ["Axsikent qadimiy shahri", "Chortoq sihatgohi", "Namangan gullar bog'i", "Afsonalar vodiysi"],
    delicacy: "Namangan Qozon Kabobi",
    delicacyDesc: "Piyoz va ziravorlar bilan qozonda tayyorlanadigan juda mayin go'shtli kabob.",
    bestSeason: "May - Sentyabr (Ayniqsa May oyidagi Gullar festivali)",
    secretTip: "Axsikent xarobalarida arxeologlar tomonidan topilgan qadimiy er osti yo'llarini tomosha qiling.",
    svgPath: "M 640 160 C 660 150 685 160 710 180 C 720 200 705 220 690 235 C 670 230 650 215 640 160 Z",
    labelX: 680,
    labelY: 220,
    lat: 41.0011,
    lng: 71.6683,
    hasTours: false,
    paths: [
      { lat: 41.0, lng: 71.0 },
      { lat: 41.5, lng: 71.5 },
      { lat: 40.5, lng: 72.0 },
      { lat: 40.7, lng: 71.0 }
    ]
  },
  {
    id: "Farg'ona",
    name: "Farg'ona viloyati",
    title: "Hunarmandchilik va madaniyat beshigi",
    desc: "Qo'qon xoni o'rdasi, Marg'ilonning tabiiy shoyi atlaslari hamda Rishtonning moviy kulolchilik san'ati.",
    sights: ["Xudoyorxon o'rdasi", "Yodgorlik ipak fabrikasi", "Rishton kulolchilik markazi", "Shohimardon"],
    delicacy: "Qo'qon Patiri",
    delicacyDesc: "Sariyog' va qaymoq qo'shib, qatlamli qilib tandirda yopiladigan mashhur va to'yimli non.",
    bestSeason: "Aprel - Sentyabr",
    secretTip: "Marg'ilonda pilladan ip olinishidan tortib mato to'qilishigacha bo'lgan to'liq ipak jarayonini jonli ko'ring.",
    svgPath: "M 585 220 C 595 195 625 180 640 160 C 650 215 670 230 690 235 C 680 255 670 270 650 285 C 620 280 600 260 585 220 Z",
    labelX: 660,
    labelY: 310,
    lat: 40.3864,
    lng: 71.7864,
    hasTours: true,
    paths: [
      { lat: 40.0, lng: 70.5 },
      { lat: 40.5, lng: 71.5 },
      { lat: 40.0, lng: 71.8 },
      { lat: 39.8, lng: 70.8 }
    ]
  },
  {
    id: "Andijon",
    name: "Andijon viloyati",
    title: "Bobur tug'ilgan zamin",
    desc: "Tarixiy obidalar, Bobur yodgorlik bog'i va Farg'ona vodiysining eng unumdor va aholisi eng zich maskani.",
    sights: ["Andijon jome masjidi", "Bobur bog'i", "Mingtepa xarobalari", "Xonobod tog'lari"],
    delicacy: "Andijon Devzira Palovi",
    delicacyDesc: "Noyob devzira qizil guruchidan tayyorlanadigan sershira va betakror Andijon oshi.",
    bestSeason: "Aprel - Oktyabr",
    secretTip: "Xonobod tog'larining shifobaxsh buloq suvlaridan tatib ko'ring, u yerda havo harorati ancha salqin.",
    svgPath: "M 710 180 C 730 190 750 200 765 210 C 760 230 750 250 735 260 C 715 250 700 240 690 235 C 705 220 720 200 710 180 Z",
    labelX: 750,
    labelY: 280,
    lat: 40.7821,
    lng: 72.3442,
    hasTours: false,
    paths: [
      { lat: 40.5, lng: 72.0 },
      { lat: 41.0, lng: 72.8 },
      { lat: 40.6, lng: 73.0 },
      { lat: 40.3, lng: 72.2 }
    ]
  }
];

interface PolygonProps {
  key?: string;
  paths: { lat: number; lng: number }[];
  strokeColor?: string;
  strokeOpacity?: number;
  strokeWeight?: number;
  fillColor?: string;
  fillOpacity?: number;
  onClick?: () => void;
}

// Custom Google Maps Polygon integration component
function MapPolygon({
  paths,
  strokeColor,
  strokeOpacity,
  strokeWeight,
  fillColor,
  fillOpacity,
  onClick
}: PolygonProps) {
  const map = useMap();
  const polygonRef = useRef<any>(null);

  useEffect(() => {
    if (!map) return;

    const googleObj = (window as any).google;
    if (!googleObj || !googleObj.maps) return;

    const polygon = new googleObj.maps.Polygon({
      paths,
      strokeColor: strokeColor || '#15803d',
      strokeOpacity: strokeOpacity || 0.8,
      strokeWeight: strokeWeight || 2,
      fillColor: fillColor || '#22c55e',
      fillOpacity: fillOpacity || 0.25,
    });

    polygon.setMap(map);
    polygonRef.current = polygon;

    let clickListener: any = null;
    if (onClick) {
      clickListener = polygon.addListener("click", onClick);
    }

    return () => {
      if (clickListener) {
        googleObj.maps.event.removeListener(clickListener);
      }
      polygon.setMap(null);
    };
  }, [map, paths, strokeColor, strokeOpacity, strokeWeight, fillColor, fillOpacity, onClick]);

  return null;
}

interface StreetViewProps {
  activeRegion: RegionInfo;
  panoContainerRef: React.RefObject<HTMLDivElement | null>;
}

// Custom Street View Bridge component inspired by the split-map-panes example
function StreetViewBridge({ activeRegion, panoContainerRef }: StreetViewProps) {
  const map = useMap();
  const panoramaRef = useRef<any>(null);

  useEffect(() => {
    if (!map || !panoContainerRef.current) return;
    
    const googleObj = (window as any).google;
    if (!googleObj || !googleObj.maps) return;

    // Wait slightly to ensure container is fully mounted and sized
    const timer = setTimeout(() => {
      try {
        if (!panoramaRef.current) {
          const panorama = new googleObj.maps.StreetViewPanorama(panoContainerRef.current, {
            position: { lat: activeRegion.lat, lng: activeRegion.lng },
            pov: { heading: 180, pitch: 0 },
            zoom: 1,
            visible: true,
            addressControl: false,
            linksControl: true,
            panControl: true,
            enableCloseButton: false
          });
          
          map.setStreetView(panorama);
          panoramaRef.current = panorama;
        } else {
          panoramaRef.current.setPosition({ lat: activeRegion.lat, lng: activeRegion.lng });
        }
      } catch (err) {
        console.warn("Street View error:", err);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [map, activeRegion, panoContainerRef]);

  return null;
}

interface UzbekistanMapProps {
  onSelectRegions: (regions: string[]) => void;
  onRequestCustomTour: () => void;
}

export default function UzbekistanMap({ onSelectRegions, onRequestCustomTour }: UzbekistanMapProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(["Samarqand", "Buxoro", "Toshkent"]);
  const [activeRegionId, setActiveRegionId] = useState<string>("Samarqand");
  const [hoveredRegionId, setHoveredRegionId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showKeySetupHelp, setShowKeySetupHelp] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 41.20, lng: 64.50 });
  const [mapZoom, setMapZoom] = useState(6.0);
  const [mapType, setMapType] = useState<"roadmap" | "satellite" | "hybrid" | "terrain">("roadmap");
  const panoContainerRef = useRef<HTMLDivElement | null>(null);
  const [mapAuthError, setMapAuthError] = useState(false);

  useEffect(() => {
    // Define global handler for Google Maps authentication failures (e.g. InvalidKeyMapError)
    (window as any).gm_authFailure = () => {
      console.warn("Google Maps auth failed. Falling back gracefully to Vector SVG Map.");
      setMapAuthError(true);
    };
    return () => {
      (window as any).gm_authFailure = undefined;
    };
  }, []);

  const isInteractiveMapAvailable = hasValidKey && !mapAuthError;

  const toggleRegion = (id: string) => {
    let updated: string[];
    if (selectedIds.includes(id)) {
      if (selectedIds.length === 1) return; // keep at least one
      updated = selectedIds.filter(item => item !== id);
    } else {
      updated = [...selectedIds, id];
    }
    setSelectedIds(updated);
    onSelectRegions(updated);
  };

  const currentRegion = REGIONS.find(r => r.id === activeRegionId) || REGIONS[0];

  // Handle zooming & panning to selected coordinates
  const handleSelectRegionFromList = (region: RegionInfo) => {
    setActiveRegionId(region.id);
    setMapCenter({ lat: region.lat, lng: region.lng });
    setMapZoom(7.5);
  };

  return (
    <div className="border border-black/15 bg-white p-6 sm:p-8 space-y-8 text-left rounded-lg shadow-lg relative overflow-hidden" id="interactive-uzb-map">
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#C5A059]/10 to-transparent -mr-16 -mt-16 rounded-full pointer-events-none"></div>

      {/* Header Info */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-black/10">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full"></span>
            <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest block">Vizual Sayohat Navigatori</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-1.5">
            <h3 className="font-sans text-2xl font-black uppercase tracking-tight text-brand-900">
              O'zbekiston Interaktiv Milliy Xaritasi
            </h3>
            <span className="bg-[#C5A059]/15 text-[#C5A059] text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 border border-[#C5A059]/30 flex items-center gap-1 shadow-sm rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse"></span>
              Interaktiv Vector (Faol)
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-2 max-w-2xl leading-relaxed">
            Sayohat turlari tayyor bo'lgan viloyatlar xaritada <strong className="text-green-600 font-bold">yashil rangda (Green Zones)</strong> yorqin ajratib ko'rsatilgan. Belgilangan nuqtalarni bosib o'z yo'nalishingizni yarating.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          {/* Secrets guide activator */}
          <button
            onClick={() => setShowKeySetupHelp(!showKeySetupHelp)}
            className="bg-white hover:bg-gray-50 text-gray-700 font-bold text-[10px] uppercase tracking-wider px-4 py-2.5 border border-black/15 shadow-sm transition-all cursor-pointer flex items-center space-x-2"
          >
            <Settings className="w-3.5 h-3.5 text-gray-400" />
            <span>Xarita Sozlamalari</span>
          </button>

          <div className="bg-[#F4F4F2] px-4 py-2.5 border border-black/15 text-[10px] font-bold uppercase tracking-wider text-brand-900 flex items-center space-x-2 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse"></span>
            <span>Yo'nalishda: {selectedIds.length} ta joy</span>
          </div>

          <button
            onClick={() => {
              onSelectRegions(selectedIds);
              onRequestCustomTour();
            }}
            className="bg-[#C5A059] hover:bg-brand-900 hover:text-white text-black font-black text-[10px] uppercase tracking-wider px-5 py-2.5 border border-[#C5A059] transition-all cursor-pointer flex items-center space-x-2 shadow-md hover:shadow-lg"
            id="btn-construct-from-map"
          >
            <Compass className="w-4 h-4" />
            <span>Loyihani Boshlash ⚡</span>
          </button>
        </div>
      </div>

      {/* Google Maps Secrets Setup Help overlay block */}
      {showKeySetupHelp && (
        <div className="bg-amber-50/75 border border-amber-200 p-5 font-sans space-y-3 relative transition-all animate-fadeIn shadow-sm rounded" id="google-maps-instructions">
          <div className="flex items-start space-x-3">
            <Info className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-black uppercase text-brand-900 tracking-wider">Google Maps Platform Integratsiya Qo'llanmasi</h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Tizimda to'liq Google Maps xaritasini faollashtirish uchun shaxsiy kalitingizni ulanishingiz mumkin. Quyidagi bosqichlarni bajaring:
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pl-8 pt-1">
            <div className="space-y-1">
              <p className="font-bold text-gray-800">1-Qadam: Google Maps API kalitini oling</p>
              <a 
                href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#C5A059] underline hover:text-brand-900 font-semibold block"
              >
                Google Cloud Console → Maps API
              </a>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-gray-800">2-Qadam: AI Studio secretsga qo'shing</p>
              <p className="text-gray-500 text-[11px] leading-tight">
                Tepadagi shpindel (⚙️ gear icon) → <strong>Secrets</strong> → Kalit nomi: <code>GOOGLE_MAPS_PLATFORM_KEY</code> deb yozing va qiymatiga Google Maps API kalitini joylang.
              </p>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 italic pl-8 pt-1">
            * Eslatma: Kalit kiritilgandan so'ng sayt avtomatik ravishda qayta yuklanadi va Google Map ishga tushadi.
          </p>
        </div>
      )}

      {/* Main Grid: Map & Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Map Container Area */}
        <div className="lg:col-span-8 bg-[#F4F4F2] border border-black/10 flex flex-col justify-between relative min-h-[440px] lg:min-h-[500px] rounded-lg shadow-inner overflow-hidden">
          
          <div className="absolute top-4 left-4 space-y-2 z-10 bg-white/95 backdrop-blur-md p-3.5 border border-black/15 shadow-lg max-w-xs rounded">
            <span className="text-[9px] font-black uppercase tracking-wider text-gray-500 block">Xarita Yo'riqnomasi:</span>
            <div className="flex items-center space-x-2 text-[10px] text-gray-700 font-bold">
              <span className="w-3 h-3 bg-green-500 rounded-full border border-green-600 flex animate-pulse"></span>
              <span>Tayyor sayohat turi bor (Yashil zona)</span>
            </div>
            <div className="flex items-center space-x-2 text-[10px] text-gray-700 font-bold">
              <span className="w-3 h-3 bg-[#C5A059] rounded-full border border-[#C5A059]/40"></span>
              <span>Siz tanlagan viloyatlar</span>
            </div>
            <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-medium">
              <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
              <span>Individual buyurtma hududi</span>
            </div>
          </div>

          {/* Floating Layer/Map-Type Switch */}
          {isInteractiveMapAvailable && (
            <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-md p-1.5 border border-black/15 shadow-lg flex items-center space-x-1 rounded">
              {(["roadmap", "satellite", "hybrid", "terrain"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setMapType(type)}
                  className={`px-2 py-1 text-[8px] font-bold uppercase tracking-wider rounded transition-all ${
                    mapType === type
                      ? "bg-brand-900 text-[#C5A059]"
                      : "text-gray-500 hover:text-black hover:bg-gray-100"
                  }`}
                >
                  {type === "roadmap" ? "Xarita" : type === "satellite" ? "Yo'ldosh" : type === "hybrid" ? "Gibrid" : "Relyef"}
                </button>
              ))}
            </div>
          )}

          {/* Render real Google Map or SVG Map based on availability */}
          {isInteractiveMapAvailable ? (
            <div className="w-full flex-grow flex flex-col md:flex-row relative overflow-hidden" style={{ minHeight: "450px" }}>
              {/* Map Split pane */}
              <div className="w-full md:w-1/2 h-[260px] md:h-auto relative border-r border-black/10">
                <APIProvider apiKey={API_KEY} version="weekly">
                  <Map
                    center={mapCenter}
                    zoom={mapZoom}
                    mapId="DEMO_MAP_ID"
                    mapTypeId={mapType}
                    gestureHandling="cooperative"
                    disableDefaultUI={false}
                    zoomControl={true}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    {/* Real Advanced Markers for active locations (No artificial polygons) */}
                    {REGIONS.map((region) => {
                      const isSelected = selectedIds.includes(region.id);
                      const isActive = activeRegionId === region.id;
                      const pulseBg = region.hasTours ? "bg-green-500 animate-ping" : "bg-[#C5A059] animate-pulse";
                      const pinColor = region.hasTours ? "bg-green-600 border-green-300" : "bg-brand-900 border-[#C5A059]";

                      return (
                        <AdvancedMarker
                          key={`marker-${region.id}`}
                          position={{ lat: region.lat, lng: region.lng }}
                          onClick={() => {
                            setActiveRegionId(region.id);
                            setMapCenter({ lat: region.lat, lng: region.lng });
                          }}
                        >
                          <div className="relative flex flex-col items-center group cursor-pointer">
                            <div className={`absolute -inset-4 rounded-full opacity-35 ${region.hasTours ? "bg-green-400/40" : isSelected ? "bg-[#C5A059]/30" : "bg-transparent"}`}></div>
                            
                            {(region.hasTours || isSelected) && (
                              <span className={`absolute inline-flex h-7 w-7 rounded-full opacity-75 ${pulseBg}`}></span>
                            )}

                            <div className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-white shadow-lg border-2 ${pinColor} transition-all duration-300 group-hover:scale-110`}>
                              {region.hasTours ? (
                                <Sparkles className="w-4.5 h-4.5 text-white animate-spin-slow" />
                              ) : (
                                <MapPin className="w-4.5 h-4.5 text-[#C5A059]" />
                              )}
                            </div>

                            <div className={`mt-1 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded border shadow-md transition-all ${
                              isActive 
                                ? "bg-brand-900 text-[#C5A059] border-[#C5A059] scale-105" 
                                : isSelected 
                                ? "bg-[#C5A059] text-black border-[#C5A059]" 
                                : "bg-white text-gray-700 border-black/10"
                            }`}>
                              {region.id} {region.hasTours && "🌟"}
                            </div>
                          </div>
                        </AdvancedMarker>
                      );
                    })}

                    {/* Elegant custom InfoWindow overlay */}
                    {activeRegionId && (
                      <InfoWindow
                        position={{ lat: currentRegion.lat, lng: currentRegion.lng }}
                        onCloseClick={() => {}}
                      >
                        <div className="p-3 text-left font-sans max-w-[260px] space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 border ${
                              currentRegion.hasTours 
                                ? "bg-green-50 text-green-700 border-green-200" 
                                : "bg-[#C5A059]/10 text-[#C5A059] border-[#C5A059]/30"
                            }`}>
                              {currentRegion.id} {currentRegion.hasTours ? "• AKTIV TUR BOR" : "• INDIVIDUAL"}
                            </span>
                            {currentRegion.hasTours && (
                              <div className="flex text-[9px] text-[#C5A059] font-bold gap-0.5 items-center">
                                <Star className="w-2.5 h-2.5 fill-[#C5A059]" />
                                <span>4.9</span>
                              </div>
                            )}
                          </div>
                          <h4 className="text-xs font-black uppercase text-brand-900 tracking-tight leading-tight">
                            {currentRegion.name}
                          </h4>
                          <p className="text-[10px] text-gray-500 leading-tight">
                            {currentRegion.title}
                          </p>
                          <div className="pt-2 border-t border-black/5 flex justify-between items-center gap-4">
                            <span className="text-[8px] font-black text-gray-400 block uppercase">{currentRegion.bestSeason}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleRegion(currentRegion.id);
                              }}
                              className={`px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider border cursor-pointer rounded transition-all ${
                                selectedIds.includes(currentRegion.id)
                                  ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
                                  : "bg-green-600 text-white border-green-600 hover:bg-green-700"
                              }`}
                            >
                              {selectedIds.includes(currentRegion.id) ? "O'chirish" : "Yo'nalish +"}
                            </button>
                          </div>
                        </div>
                      </InfoWindow>
                    )}

                    {/* Split View Panorama StreetView Integration */}
                    <StreetViewBridge activeRegion={currentRegion} panoContainerRef={panoContainerRef} />
                  </Map>
                </APIProvider>
              </div>

              {/* Panorama Split pane */}
              <div className="w-full md:w-1/2 h-[260px] md:h-auto relative bg-black flex flex-col justify-center items-center">
                <div ref={panoContainerRef} className="w-full h-full" id="pano" />
                
                {/* Panorama Tag Labels */}
                <div className="absolute top-3 right-3 bg-black/85 backdrop-blur-md px-2.5 py-1 text-[8px] font-bold text-[#C5A059] border border-[#C5A059]/30 uppercase tracking-widest z-10 rounded shadow-md">
                  Live 360° Panorama
                </div>
                
                <div className="absolute bottom-3 left-3 bg-black/85 backdrop-blur-md p-2.5 border border-white/10 text-[9px] text-white font-mono uppercase tracking-wider z-10 rounded shadow-md max-w-[200px]">
                  <p className="font-bold text-[#C5A059]">{currentRegion.id} tarixi</p>
                  <p className="text-gray-300 text-[8px] mt-0.5 normal-case line-clamp-1">{currentRegion.title}</p>
                </div>
              </div>
            </div>
          ) : (
            /* Fallback High-Fidelity SVG Map Vector representation */
            <div 
              className="w-full h-full flex flex-col items-center justify-center py-6 px-4 relative overflow-hidden"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setMousePos({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                });
              }}
            >
              {mapAuthError && (
                <div className="absolute top-4 right-4 left-4 md:left-auto md:w-80 bg-red-50/95 backdrop-blur-md border border-red-200 p-3 text-[10px] text-red-900 shadow-lg rounded flex items-start space-x-2.5 z-10">
                  <span className="text-red-500 font-bold shrink-0 mt-0.5 text-xs">⚠️</span>
                  <div className="space-y-1">
                    <span className="font-sans font-black uppercase tracking-tight block text-red-950">Google Maps Kalit Xatoligi:</span>
                    <p className="leading-relaxed">
                      Siz o'rnatgan <code>GOOGLE_MAPS_PLATFORM_KEY</code> kaliti noto'g'ri yoki faol emas (InvalidKeyMapError). Tizim xavfsiz va chiroyli SVG Vector xaritasiga avtomatik ravishda o'tdi.
                    </p>
                  </div>
                </div>
              )}
              <svg 
                viewBox="0 0 850 550" 
                className="w-full max-h-[420px] select-none filter drop-shadow-md"
              >
                {/* Regional Polygons */}
                <g>
                  {REGIONS.map((region) => {
                    const isSelected = selectedIds.includes(region.id);
                    const isActive = activeRegionId === region.id;
                    const isHovered = hoveredRegionId === region.id;
                    
                    // Determine beautiful fill colors
                    let fillColor = "fill-white";
                    let strokeColor = "stroke-gray-300";

                    if (isActive) {
                      fillColor = "fill-brand-900/90";
                      strokeColor = "stroke-[#C5A059]";
                    } else if (isHovered) {
                      fillColor = "fill-[#C5A059]/25";
                      strokeColor = "stroke-[#C5A059]";
                    } else if (region.hasTours) {
                      fillColor = isSelected ? "fill-green-100" : "fill-green-50/75";
                      strokeColor = "stroke-green-500";
                    } else if (isSelected) {
                      fillColor = "fill-[#C5A059]/15";
                      strokeColor = "stroke-[#C5A059]/60";
                    }

                    return (
                      <g 
                        key={region.id}
                        onClick={() => {
                          setActiveRegionId(region.id);
                        }}
                        onMouseEnter={() => setHoveredRegionId(region.id)}
                        onMouseLeave={() => setHoveredRegionId(null)}
                        className="cursor-pointer group"
                      >
                        {/* Base path */}
                        <path
                           d={region.svgPath}
                           className={`transition-all duration-300 ${fillColor} ${strokeColor}`}
                           strokeWidth={isActive || isHovered ? "2.5" : "1.5"}
                           strokeLinecap="round"
                           strokeLinejoin="round"
                        />

                        {/* Pulse dot if has tours */}
                        {region.hasTours && (
                          <circle
                            cx={region.labelX}
                            cy={region.labelY}
                            r="6"
                            className="fill-green-500/35 animate-ping"
                          />
                        )}

                        {/* Standard pointer dot */}
                        {isSelected && (
                          <circle
                            cx={region.labelX}
                            cy={region.labelY}
                            r="4.5"
                            className={region.hasTours ? "fill-green-600" : "fill-[#C5A059]"}
                          />
                        )}
                      </g>
                    );
                  })}
                </g>

                {/* Labels layer */}
                <g pointerEvents="none">
                  {REGIONS.map((region) => {
                    const isSelected = selectedIds.includes(region.id);
                    const isActive = activeRegionId === region.id;
                    return (
                      <g key={`lbl-${region.id}`}>
                        <rect
                          x={region.labelX - 45}
                          y={region.labelY - 14}
                          width="90"
                          height="16"
                          rx="2"
                          className="fill-[#F4F4F2]/95 stroke-black/5"
                          strokeWidth="0.5"
                        />
                        <text
                          x={region.labelX}
                          y={region.labelY - 3}
                          textAnchor="middle"
                          className={`font-sans text-[8px] font-black uppercase tracking-wider ${
                            isActive 
                              ? "fill-brand-900" 
                              : region.hasTours 
                              ? "fill-green-700" 
                              : isSelected 
                              ? "fill-[#C5A059]" 
                              : "fill-gray-600"
                          }`}
                        >
                          {region.id} {region.hasTours && "🌟"}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Real-time Floating Interactive Tooltip */}
              {(() => {
                const hoveredRegion = REGIONS.find(r => r.id === hoveredRegionId);
                if (!hoveredRegion) return null;
                return (
                  <div 
                    className="absolute bg-slate-900/95 backdrop-blur-md border border-[#C5A059]/60 px-4 py-3 rounded-lg shadow-2xl pointer-events-none z-30 flex flex-col space-y-1 transition-all duration-75 text-left max-w-xs animate-fadeIn text-white"
                    style={{
                      left: `${mousePos.x}px`,
                      top: `${mousePos.y}px`,
                      transform: "translate(-50%, -108%)",
                    }}
                  >
                    <div className="flex items-center space-x-1.5 border-b border-white/10 pb-1 mb-1 justify-between">
                      <span className="text-[10px] font-black uppercase text-[#C5A059] tracking-wider font-sans">
                        📍 {hoveredRegion.name}
                      </span>
                      {hoveredRegion.hasTours && (
                        <span className="text-[8px] bg-green-500/20 text-green-400 font-bold px-1.5 py-0.5 rounded border border-green-500/30">
                          TURLAR MAVJUD
                        </span>
                      )}
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[8px] text-gray-400 block font-mono uppercase tracking-widest font-semibold">
                        Asosiy Attraction (Maskan):
                      </span>
                      <span className="text-[11.5px] font-black text-white block">
                        🏛️ {hoveredRegion.sights[0]}
                      </span>
                      <p className="text-[10px] text-gray-300 leading-normal font-sans pt-0.5">
                        {hoveredRegion.title}
                      </p>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Map bottom controller tabs */}
          <div className="flex flex-wrap justify-between items-center gap-3 border-t border-black/10 p-4 bg-white/80 backdrop-blur-sm z-10">
            <span className="text-[10px] text-gray-400 italic">
              * Hududni bosib ma'lumotlarni ko'ring. Tanlash uchun o'ngdagi knopkadan foydalaning.
            </span>
            <div className="flex flex-wrap gap-1">
              {REGIONS.map((r) => {
                const isSel = selectedIds.includes(r.id);
                return (
                  <button
                    key={r.id}
                    onClick={() => {
                      handleSelectRegionFromList(r);
                    }}
                    className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider border cursor-pointer transition-all rounded ${
                      r.id === activeRegionId
                        ? "bg-brand-900 text-white border-brand-900 shadow"
                        : isSel 
                        ? r.hasTours 
                          ? "bg-green-100 text-green-800 border-green-300"
                          : "bg-[#C5A059] text-black border-[#C5A059]" 
                        : "bg-white text-gray-500 border-black/10 hover:text-black hover:bg-gray-50"
                    }`}
                  >
                    {r.id} {r.hasTours && "⭐"}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Region Information Detail Card (4/12) */}
        <div className="lg:col-span-4 bg-white border border-black/10 p-6 flex flex-col justify-between rounded-lg shadow-sm">
          <div className="space-y-6">
            
            {/* Header section */}
            <div className="space-y-3.5">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 border rounded ${
                  currentRegion.hasTours 
                    ? "bg-green-50 text-green-700 border-green-200" 
                    : "bg-[#C5A059]/10 text-[#C5A059] border-[#C5A059]/20"
                }`}>
                  {currentRegion.name} {currentRegion.hasTours && "• TURLAR MAVJUD 🌟"}
                </span>
                
                {/* Toggle button */}
                <button
                  onClick={() => toggleRegion(currentRegion.id)}
                  className={`px-3 py-1 text-[9px] font-bold uppercase tracking-wider border cursor-pointer transition-all rounded ${
                    selectedIds.includes(currentRegion.id)
                      ? "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                      : currentRegion.hasTours
                      ? "bg-green-600 text-white border-green-600 hover:bg-green-700 shadow-sm"
                      : "bg-[#C5A059] text-black border-[#C5A059] hover:bg-brand-900 hover:text-white"
                  }`}
                  id={`btn-add-remove-${currentRegion.id}`}
                >
                  {selectedIds.includes(currentRegion.id) ? "Yo'nalishdan o'chirish" : "Yo'nalishga qo'shish +"}
                </button>
              </div>

              <h4 className="font-sans text-xl font-black uppercase tracking-tight text-brand-900 mt-2">
                {currentRegion.title}
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed font-sans">
                {currentRegion.desc}
              </p>
            </div>

            {/* Sights list */}
            <div className="space-y-2 pt-4 border-t border-black/10">
              <span className="text-[10px] font-bold text-brand-900 uppercase tracking-widest block flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C5A059]" />
                <span>Asosiy diqqatga sazovor joylar:</span>
              </span>
              <div className="grid grid-cols-2 gap-2">
                {currentRegion.sights.map((sight, idx) => (
                  <div key={idx} className="bg-[#F4F4F2] border border-black/5 p-2 flex items-center space-x-2 rounded shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                    <span className="text-[10px] text-gray-700 font-bold">{sight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Local Delicacy */}
            <div className="bg-[#F4F4F2] p-4 border border-black/10 space-y-1 rounded shadow-sm">
              <span className="text-[10px] font-bold text-brand-900 uppercase tracking-widest flex items-center gap-1.5">
                <Utensils className="w-4 h-4 text-[#C5A059]" />
                <span>Mashhur Milliy Taomi:</span>
              </span>
              <p className="text-xs font-black text-brand-900 uppercase tracking-tight font-sans mt-1">
                {currentRegion.delicacy}
              </p>
              <p className="text-[11px] text-gray-500 leading-normal mt-0.5">
                {currentRegion.delicacyDesc}
              </p>
            </div>

            {/* Travel Guide Tip */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                💡 Turoperator Shaxsiy Maslahati:
              </span>
              <p className="text-[11px] text-[#C5A059] italic bg-[#C5A059]/5 p-3.5 border-l-2 border-[#C5A059] leading-relaxed rounded-r">
                "{currentRegion.secretTip}"
              </p>
            </div>

            {/* Best Season */}
            <div className="flex items-center space-x-2.5 text-[11px] text-gray-600 bg-gray-50 p-3 border border-black/5 rounded">
              <Calendar className="w-4.5 h-4.5 text-[#C5A059]" />
              <span><strong>Tavsiya qilingan fasl:</strong> {currentRegion.bestSeason}</span>
            </div>

          </div>

          <div className="pt-6 border-t border-black/10 mt-6">
            <button
              onClick={() => {
                onSelectRegions(selectedIds);
                onRequestCustomTour();
              }}
              className="w-full bg-brand-900 hover:bg-black text-white font-bold text-xs uppercase tracking-wider py-4 transition-all flex items-center justify-center space-x-2 border border-brand-900 cursor-pointer shadow-md hover:shadow-lg"
              id="btn-confirm-booking-from-region"
            >
              <span>Ushbu {selectedIds.length} ta viloyat bilan sayohatni shakllantirish</span>
              <ChevronRight className="w-4 h-4 text-[#C5A059]" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
