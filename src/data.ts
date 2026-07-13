import { TourPackage, Destination, Testimonial, FAQ } from "./types";

export const destinations: Destination[] = [
  {
    id: "dest-samarkand",
    name: "Samarqand",
    region: "Samarqand viloyati",
    image: "https://images.unsplash.com/photo-1627844714647-753123fe474e?auto=format&fit=crop&q=80&w=800",
    description: "Yer yuzining sayqali, Amir Temur saltanatining qadimiy poytaxti. Registon maydoni va afsonaviy moviy gumbazlar yurti.",
    topAttractions: ["Registon maydoni", "Go'ri Amir maqbarasi", "Shohi Zinda majmuasi", "Siyob bozori"]
  },
  {
    id: "dest-bukhara",
    name: "Buxoro",
    region: "Buxoro viloyati",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800",
    description: "Buxoroi Sharif - islom madaniyatining poytaxti, o'rta asrlar atmosferasini o'zida to'liq saqlab qolgan ertaknamo shahar.",
    topAttractions: ["Ark qal'asi", "Minorai Kalon", "Labihovuz majmuasi", "Savdo gumbazlari"]
  },
  {
    id: "dest-khiva",
    name: "Xiva",
    region: "Xorazm viloyati",
    image: "https://images.unsplash.com/photo-1601931163309-fa9a272337d1?auto=format&fit=crop&q=80&w=800",
    description: "Ichan-Qala ochiq osmon ostidagi haqiqiy muzey-shahar. Ming bir kecha ertaklari ichiga sayohat hissini beruvchi mo'jiza.",
    topAttractions: ["Kalta Minor", "Islomxo'ja minorasi", "Kuhna Ark", "Tosh hovli saroyi"]
  },
  {
    id: "dest-zaamin",
    name: "Zomin",
    region: "Jizzax viloyati",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800",
    description: "O'zbek Shveytsariyasi deb ataladigan, archazorlar, toza tog' havosi va shifobaxsh buloqlar yurti. Ekologik turizm maskani.",
    topAttractions: ["Zomin milliy bog'i", "Sherbuloq", "Tog' kanyonlari", "Zomin osma ko'prigi"]
  },
  {
    id: "dest-tashkent",
    name: "Toshkent",
    region: "Toshkent shahri",
    image: "https://images.unsplash.com/photo-1584646098975-67aff94d1933?auto=format&fit=crop&q=80&w=800",
    description: "Zamonaviy megapolis va qadimiy tarix tutashgan joy. Keng xiyobonlar, go'zal metro bekatlari va ulkan Chorsu bozori.",
    topAttractions: ["Hazrati Imom majmuasi", "Chorsu bozori", "Toshkent teleminorasi", "Mustaqillik maydoni"]
  }
];

export const tours: TourPackage[] = [
  {
    id: "tour-silk-road",
    title: "Ipak Yo'li Afsonasi: Klassik Sayohat",
    duration: "7 kun, 6 kecha",
    price: 499,
    rating: 4.9,
    reviewsCount: 124,
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1200",
    destination: "Toshkent - Samarqand - Buxoro",
    tag: "Klassik",
    description: "O'zbekistonning eng mashhur tarixiy uchburchagi bo'ylab unutilmas sayohat. Sharqona hashamat va qadimiy me'morchilik uyg'unligi.",
    highlights: [
      "Afrosiyob tezyurar poyezdida sayohat",
      "Registon maydonida 3D yorug'lik shousi",
      "Qadimiy Buxoro gumbazlarida xaridlar",
      "Haqiqiy Samarqand palovini tayyorlash bo'yicha mahorat darsi"
    ],
    itinerary: [
      { day: 1, title: "Toshkentga yetib kelish", desc: "Mehmonxonaga joylashish, Hazrati Imom majmuasi va Chorsu bozoriga ekskursiya." },
      { day: 2, title: "Samarqandga jo'nash", desc: "Afrosiyob poyezdida Samarqandga borish. Go'ri Amir va Registon maydonini tomosha qilish." },
      { day: 3, title: "Samarqand sirlari", desc: "Shohi Zinda, Ulug'bek rasadxonasi va mashhur Samarqand nonini tayyorlash jarayoni." },
      { day: 4, title: "Buxoroga yo'l olish", desc: "Buxoroga kelish. Labihovuz bo'yida dam olish, qadimiy choyxonalardan bahra olish." },
      { day: 5, title: "Muqaddas Buxoro", desc: "Ark qal'asi, Minorai Kalon va Somoniylar maqbarasini ziyorat qilish." },
      { day: 6, title: "Toshkentga qaytish", desc: "Tushdan keyin Toshkentga qaytish, guruh bilan xayrlashuv kechki ovqati." },
      { day: 7, title: "Uzatish", desc: "Aeroportga kuzatib qo'yish." }
    ]
  },
  {
    id: "tour-khiva-fairy",
    title: "Xiva Ertagi: Ichan Qala Bo'ylab",
    duration: "4 kun, 3 kecha",
    price: 349,
    rating: 4.8,
    reviewsCount: 86,
    image: "https://images.unsplash.com/photo-1601931163309-fa9a272337d1?auto=format&fit=crop&q=80&w=1200",
    destination: "Urganch - Xiva",
    tag: "Tarixiy",
    description: "Xorazm diyorining yuragi - ochiq osmon ostidagi muzey Xiva shahriga ekskursiya. 1000 yillik me'morchilik va xonlar madaniyati.",
    highlights: [
      "Ichan Qala ichidagi milliy mehmonxonada tunash",
      "Kalta Minor va Islomxo'ja minoralariga chiqish",
      "Xorazm milliy 'Tuxum barak' taomini tatib ko'rish",
      "Kuhna Ark peshtoqidan shahar quyosh botishini tomosha qilish"
    ],
    itinerary: [
      { day: 1, title: "Urganchga kelish & Xiva", desc: "Urganch aeroportida kutib olish, Xivaga transfer. Ichan Qalaga kirish va joylashish." },
      { day: 2, title: "Ichan Qala mo'jizalari", desc: "To'liq kun piyoda ekskursiya: Muhammad Aminxon madrasasi, Kalta Minor, Juma masjidi." },
      { day: 3, title: "Tosh Hovli va Saroylar", desc: "Xonlarning hashamatli qarorgohlari, xonlik davri madaniyati va milliy folklor shou." },
      { day: 4, title: "Xayrlashuv", desc: "Xorazm suvenirlarini xarid qilish va Urganch aeroportiga transfer." }
    ]
  },
  {
    id: "tour-zaamin-nature",
    title: "Zomin Tog'lari & Ekologik Dam Olish",
    duration: "3 kun, 2 kecha",
    price: 199,
    rating: 4.9,
    reviewsCount: 52,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200",
    destination: "Zomin Milliy Bog'i",
    tag: "Ekologik",
    description: "Tog' cho'qqilaridagi sarguzashtlar, toza havo va archazorlar orasida jismoniy hamda ruhiy dam olish. Ekologik toza muhit.",
    highlights: [
      "Hashamatli tog' kottejlarida dam olish",
      "Zomin osma oynavand ko'prigidan hayajonli o'tish",
      "Sherbuloq va muzdek tog' sharsharalari",
      "Tog' tandir go'shti (asl go'sht mazasi) tatib ko'rish"
    ],
    itinerary: [
      { day: 1, title: "Toshkentdan jo'nash va Zominga yetib kelish", desc: "Zominga yo'l olish, tog' resortiga joylashish. Zomin osma ko'prigi bo'ylab sayr." },
      { day: 2, title: "Tog' kanyonlari bo'ylab trekking", desc: "Sherbuloq bulog'i, qadimiy archalar bog'i va kanyonlar ichiga hayajonli ekskursiya." },
      { day: 3, title: "Tandir kabob tatib ko'rish & Qaytish", desc: "Mashhur Zomin tandir go'shtidan tushlik qilish, milliy asal sotib olish va qaytish." }
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    author: "Richard Müller",
    country: "Germaniya",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
    content: "UZTRAVEL orqali Samarqand va Buxoroga oilaviy sayohat qildik. Tashkilotchilik a'lo darajada bo'ldi, poyezd chiptalari va mehmonxonalar hammasi o'z vaqtida taqdim etildi. Ayniqsa sayt orqali yozganimizda tezkor javob olishimiz bizga juda ma'qul keldi!",
    rating: 5,
    tourName: "Ipak Yo'li Afsonasi"
  },
  {
    id: "test-2",
    author: "Madina Aliyeva",
    country: "O'zbekiston",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    content: "Zomin tog'laridagi dam olishimiz unutilmas bo'ldi! Tog' resorti shinam, manzara hayratlanarli. Arizamizni saytda qoldirganimizdan 5 daqiqa o'tmay operator bog'landi va hamma narsani hal qilib berdi. Tavsiya qilaman!",
    rating: 5,
    tourName: "Zomin Tog'lari"
  },
  {
    id: "test-3",
    author: "Elena Petrova",
    country: "Qozog'iston",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    content: "Xiva ertaknamo shahar ekan! Mehmonxona to'g'ridan-to'g'ri Ichan Qala ichida joylashgani bizni lol qoldirdi. Bizga hamrohlik qilgan gid esa o'z ishining ustasi ekan. Katta rahmat, UZTRAVEL!",
    rating: 5,
    tourName: "Xiva Ertagi"
  }
];

export const faqs: FAQ[] = [
  {
    id: "faq-1",
    question: "Turlarni buyurtma qilish qanday amalga oshiriladi?",
    answer: "Saytimizdagi istalgan tur sahifasida 'Buyurtma berish' tugmasini bosib ismingiz va telefon raqamingizni qoldiring. Bizning xizmatimiz amoCRM tizimi bilan birlashtirilgan bo'lib, arizangiz bir soniyada sotuv menejerlarimizga yetib boradi va 10 daqiqa ichida siz bilan bog'lanishadi."
  },
  {
    id: "faq-2",
    question: "Afrosiyob tezyurar poyezd chiptalarini oldindan band qilsa bo'ladimi?",
    answer: "Ha, albatta! Biz sayyohlarimiz uchun Afrosiyob tezyurar poezdi chiptalarini (VIP, Biznes yoki Ekonom) sayohat sanasidan 45 kun oldin kafolatlangan holda sotib olamiz va rasmiylashtiramiz."
  },
  {
    id: "faq-3",
    question: "Xorijiy sayyohlar uchun viza masalalari qanday hal qilinadi?",
    answer: "Hozirda 90 dan ortiq davlat fuqarolari uchun O'zbekistonga vizasiz kirish rejimi joriy etilgan. Agar viza talab qilinadigan davlat bo'lsa, UZTRAVEL sizga viza qo'llab-quvvatlash xati (LOI) tayyorlab beradi."
  },
  {
    id: "faq-4",
    question: "Turlar narxiga nimalar kiradi?",
    answer: "Standart paketlarimizga odatda: 3 yoki 4 yulduzli shinam mehmonxonalar, milliy nonushtalar, barcha shaharlararo qatnovlar (samolyot yoki poyezd), sertifikatlangan tarixchi gid xizmati, va muzeylarga kirish chiptalari kiritilgan bo'ladi."
  }
];
