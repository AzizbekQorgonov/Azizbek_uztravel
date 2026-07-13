import React, { useState, useEffect } from "react";
import { Lead, CRMConfig } from "../types";
import { 
  Sliders, Settings, Database, BookOpen, AlertCircle, 
  CheckCircle, RefreshCw, Copy, Save, Zap, HelpCircle, ArrowRight,
  Check, FileText, MessageSquare, Briefcase, Sparkles
} from "lucide-react";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<"leads" | "settings" | "guide">("leads");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [config, setConfig] = useState<CRMConfig>({
    subdomain: "",
    integrationToken: "",
    webhookUrl: "",
    pipelineId: "",
    statusId: "",
    enabled: true
  });

  const [loadingLeads, setLoadingLeads] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [configMsg, setConfigMsg] = useState("");
  const [expandedPayloadId, setExpandedPayloadId] = useState<string | null>(null);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  // Manager Workspace interactive states
  const [expandedWorkspaceId, setExpandedWorkspaceId] = useState<string | null>(null);
  const [leadStatuses, setLeadStatuses] = useState<Record<string, string>>({});
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [managerNotes, setManagerNotes] = useState<Record<string, string>>({});

  // Fetch data
  const fetchData = async () => {
    setLoadingLeads(true);
    try {
      const [leadsRes, configRes] = await Promise.all([
        fetch("/api/crm/leads"),
        fetch("/api/crm/config")
      ]);
      if (leadsRes.ok) {
        const leadsData = await leadsRes.json();
        setLeads(leadsData);
      }
      if (configRes.ok) {
        const configData = await configRes.json();
        setConfig(configData);
      }
    } catch (err) {
      console.error("Error fetching admin data:", err);
    } finally {
      setLoadingLeads(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingConfig(true);
    setConfigMsg("");
    try {
      const res = await fetch("/api/crm/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config)
      });
      const data = await res.json();
      if (res.ok) {
        setConfigMsg("amoCRM sozlamalari muvaffaqiyatli saqlandi!");
        setTimeout(() => setConfigMsg(""), 3000);
      } else {
        setConfigMsg("Sozlamalarni saqlashda xatolik.");
      }
    } catch (err) {
      setConfigMsg("Sozlamalarni saqlashda ulanish xatosi.");
    } finally {
      setSavingConfig(false);
    }
  };

  const handleSendTestLead = async () => {
    try {
      const res = await fetch("/api/crm/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Test amocrm user",
          phone: "+998 90 777 77 77",
          email: "test_amocrm@gmail.com",
          tourName: "Test amoCRM ulanishi",
          peopleCount: 1,
          date: new Date().toISOString().split('T')[0],
          notes: "Bu amoCRM integratsiyasini tekshirish uchun tizim tomonidan yuborilgan test buyurtma hisoblanadi."
        })
      });
      if (res.ok) {
        fetchData(); // reload leads list
        alert("Test xabar muvaffaqiyatli jo'natildi va amoCRM formatiga o'girildi! Quyidagi logs ro'yxatida tekshiring.");
      }
    } catch (err) {
      alert("Test buyurtmani yuborishda xatolik.");
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  // Preformed code snippets for the guides
  const nodejsCode = `// amoCRM Lead Connector using API v4
// Express / Node.js da ulanish namunasi
import fetch from "node-fetch";

export async function createAmoLead(leadData) {
  const subdomain = "${config.subdomain || "uztravelcrm"}";
  const accessToken = "YOUR_LONG_LIVED_ACCESS_TOKEN"; // amocrm dan olingan token
  
  const payload = {
    leads: [{
      name: \`UZTRAVEL saytidan yangi ariza: \${leadData.tourName}\`,
      price: leadData.price,
      pipeline_id: ${config.pipelineId || "142055"},
      status_id: ${config.statusId || "14205510"},
      _embedded: {
        contacts: [{
          name: leadData.name,
          custom_fields_values: [
            {
              field_id: 112233, // PHONE field ID in your amoCRM
              values: [{ value: leadData.phone }]
            },
            {
              field_id: 445566, // EMAIL field ID in your amoCRM
              values: [{ value: leadData.email }]
            }
          ]
        }]
      }
    }]
  };

  try {
    const response = await fetch(\`https://\${subdomain}.amocrm.ru/api/v4/leads/complex\`, {
      method: "POST",
      headers: {
        "Authorization": \`Bearer \${accessToken}\`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    
    return await response.json();
  } catch (error) {
    console.error("amoCRM error:", error);
    throw error;
  }
}`;

  const phpCode = `<?php
// PHP da amoCRM REST API v4 ulanish namunasi
function create_amocrm_lead($lead_data) {
    $subdomain = "${config.subdomain || "uztravelcrm"}";
    $access_token = "YOUR_ACCESS_TOKEN";
    
    $url = "https://" . $subdomain . ".amocrm.ru/api/v4/leads/complex";
    
    $payload = [
        "leads" => [
            [
                "name" => "UZTRAVEL buyurtma: " . $lead_data['tourName'],
                "price" => $lead_data['price'],
                "pipeline_id" => ${config.pipelineId || 142055},
                "status_id" => ${config.statusId || 14205510},
                "_embedded" => [
                    "contacts" => [
                        [
                            "name" => $lead_data['name'],
                            "custom_fields_values" => [
                                [
                                    "field_id" => 112233, // Phone
                                    "values" => [["value" => $lead_data['phone']]]
                                ],
                                [
                                    "field_id" => 445566, // Email
                                    "values" => [["value" => $lead_data['email']]]
                                ]
                            ]
                        ]
                    ]
                ]
            ]
        ]
    ];
    
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        "Authorization: Bearer " . $access_token,
        "Content-Type: application/json"
    ]);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
    
    $response = curl_exec($ch);
    curl_close($ch);
    
    return json_decode($response, true);
}`;

  const parseLeadDetails = (lead: Lead) => {
    const notesStr = lead.notes || "";
    
    let cities = "Belgilanmagan (Menejer bilan aniqlanadi)";
    let duration = "5 kun";
    let hotel = "Kiritilmagan";
    let transport = "Tezyurar Afrosiyob Poyezdi";
    let guide = "Professional Gid";
    let budget = lead.crmPayload?.leads?.[0]?.price || 0;
    
    // Check if it's custom diagnostic note
    if (notesStr.includes("[BUYURTMA MULTI-STEP DIAGNOSTIKA]")) {
      const citiesMatch = notesStr.match(/Tashrif viloyatlari:\s*([^\n]+)/);
      if (citiesMatch) cities = citiesMatch[1].trim();
      
      const durationMatch = notesStr.match(/Sayohat davomiyligi:\s*([^\n]+)/);
      if (durationMatch) duration = durationMatch[1].trim();
      
      const hotelMatch = notesStr.match(/Mehmonxona darajasi:\s*([^\n]+)/);
      if (hotelMatch) hotel = hotelMatch[1].trim();
      
      const transportMatch = notesStr.match(/Transport turi:\s*([^\n]+)/);
      if (transportMatch) transport = transportMatch[1].trim();
      
      const guideMatch = notesStr.match(/Gid xizmati:\s*([^\n]+)/);
      if (guideMatch) guide = guideMatch[1].trim();
      
      const budgetMatch = notesStr.match(/Taxminiy hisoblangan byudjet:\s*\$([^\n\r]+)/);
      if (budgetMatch) budget = parseInt(budgetMatch[1].trim()) || budget;
    } else {
      // Parse classical tour values if possible
      cities = lead.tourName;
      if (lead.tourName.includes("7 kun")) duration = "7 kun";
      else if (lead.tourName.includes("4 kun")) duration = "4 kun";
      else if (lead.tourName.includes("3 kun")) duration = "3 kun";
      
      hotel = "4★ Premium Biznes";
      transport = "Tezyurar Afrosiyob Poyezdi";
      guide = "Ha (Professional Gid)";
      if (budget === 0) {
        if (lead.tourName.includes("Ipak")) budget = 650;
        else if (lead.tourName.includes("Xiva")) budget = 420;
        else if (lead.tourName.includes("Zomin")) budget = 280;
        else budget = 150;
      }
    }
    
    return { cities, duration, hotel, transport, guide, budget };
  };

  const generateTelegramTemplate = (lead: Lead, parsed: any) => {
    return `🇺🇿 *UZTRAVEL Premium Sayohat Taklifi* 🇺🇿

Assalomu alaykum, *${lead.name}*! UZTRAVEL orqali yuborgan sayohat so'rovingiz uchun sizga moslashtirilgan maxsus sayohat dasturini taqdim etishdan mamnunmiz.

📌 *Sayohat tafsilotlari:*
📍 *Yo'nalish:* ${parsed.cities}
🕒 *Davomiyligi:* ${parsed.duration}
🗓 *Siz tanlagan sana:* ${lead.date || "Kelishilgan holda"}
👥 *Sayohatchilar soni:* ${lead.peopleCount} kishi

🏨 *Yashash sharoiti:* ${parsed.hotel}
🚞 *Transport xizmati:* ${parsed.transport}
👤 *Gid xizmati:* ${parsed.guide}

💰 *Umumiy taxminiy byudjet:* $${parsed.budget * (lead.peopleCount || 1)} (Barcha soliqlar va xizmatlar kiritilgan)

_Ushbu dastur sizning xohishingizga ko'ra istalgancha o'zgartirilishi mumkin. Afrosiyob poyezd chiptalari va mehmonxonalar bandligi tez o'zgarishi sababli, biz bilan hoziroq bog'lanishingizni tavsiya qilamiz!_

📞 *Menejer bilan bog'lanish:* +998 71 200 00 00
💬 *Sotuv bo'limi:* @uztravel_premium`;
  };

  const generateContractTemplate = (lead: Lead, parsed: any) => {
    return `SAYOHAT XIZMATLARINI KO'RSATISH BO'YICHA SHARTNOMA № UT-${lead.id.substring(0,6).toUpperCase()}

Toshkent sh.                                              "${new Date(lead.createdAt).toLocaleDateString()}"

"UZTRAVEL Premium" MChJ (keyingi o'rinlarda "Ijrochi") nomidan Nizom asosida ish yurituvchi Sotuv menejeri bir tomondan, va fuqaro ${lead.name} (keyingi o'rinlarda "Buyurtmachi") ikkinchi tomondan quyidagilar bo'yicha kelishdilar:

1. SHARTNOMA MAZMUNI
1.1. Ijrochi Buyurtmachining buyurtmasiga ko'ra quyidagi ko'rsatilgan sayohat yo'nalishi bo'yicha xizmatlar kompleksini tashkil etish majburiyatini oladi:
- Yo'nalish: ${parsed.cities}
- Davomiyligi: ${parsed.duration}
- Sayohat sanasi: ${lead.date || "Kelishuv bo'yicha"}
- Sayohatchilar soni: ${lead.peopleCount} nafar.

2. SHARTNOMA QIYMATI VA TO'LOV TARTIBI
2.1. Mazkur shartnoma bo'yicha ko'rsatiladigan xizmatlarning umumiy bahosi ${parsed.budget * (lead.peopleCount || 1)} AQSh dollarini tashkil etadi (To'lov milliy valyuta so'mda, Markaziy Bank kursi bo'yicha amalga oshiriladi).
2.2. Buyurtmachi shartnoma imzolangan paytdan boshlab 3 (uch) bank kuni ichida 100% yoki 50% miqdorda oldindan to'lovni amalga oshirishi shart.

3. TOMONLARNING MAJBURIYATLARI
3.1. Ijrochi tanlangan toifadagi mehmonxonalarni (${parsed.hotel}), poyezd yoki transport chiptalarini (${parsed.transport}), va tajribali gidni (${parsed.guide}) o'z vaqtida ta'minlashni o'z zimmasiga oladi.
3.2. Buyurtmachi shaxsini tasdiqlovchi pasport ma'lumotlarini o'z vaqtida va to'liq taqdim etishi lozim.

IMZOLAR:
Ijrochi: "UZTRAVEL Premium" MChJ ____________
Buyurtmachi: ${lead.name} ____________`;
  };

  const getTasksForLead = (lead: Lead, parsed: any) => {
    const tasks = [
      { id: "call", title: "Mijozga telefon orqali qo'ng'iroq qilish va salomlashish", desc: `Tel: ${lead.phone}` },
      { id: "verify", title: `Sayohat sanasini (${lead.date || "Kelishuv sanasi"}) va kishilar sonini (${lead.peopleCount}) tasdiqlash` },
      { id: "telegram", title: "Menejer taklifi matnini Telegram/WhatsApp orqali jo'natish" },
    ];
    
    if (parsed.transport.toLowerCase().includes("train") || parsed.transport.toLowerCase().includes("poyezd")) {
      tasks.push({ id: "train", title: "Tezyurar 'Afrosiyob' poyezd chiptalari bandligi va joylarini bron qilish" });
    } else {
      tasks.push({ id: "car", title: `Sayohat uchun VIP/Standart transport xizmatini band qilish` });
    }
    
    if (parsed.hotel.toLowerCase().includes("5★") || parsed.hotel.toLowerCase().includes("hashamatli")) {
      tasks.push({ id: "hotel5", title: "5-yulduzli mehmonxonadan hashamatli lyuks xonalar mavjudligini tasdiqlash" });
    } else if (parsed.hotel.toLowerCase().includes("4★") || parsed.hotel.toLowerCase().includes("premium")) {
      tasks.push({ id: "hotel4", title: "4-yulduzli biznes toifasidagi mehmonxonada xonalar bronini ochish" });
    } else {
      tasks.push({ id: "hotel3", title: "Shinam mehmon uyi yoki 3-yulduzli shinam mehmonxonani bron qilish" });
    }
    
    if (parsed.guide.toLowerCase().includes("ha") || parsed.guide.toLowerCase().includes("professional")) {
      tasks.push({ id: "guide", title: "Tarixchi professional gidni (Samarqand/Buxoro shaharlarida) grafik bo'yicha band qilish" });
    }
    
    tasks.push({ id: "crm_status", title: "amoCRM portalida liding bosqichini yangilash" });
    tasks.push({ id: "payment", title: "Buyurtmachidan to'lovni yoki 50% depozitni qabul qilish" });
    
    return tasks;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-900/60 backdrop-blur-xs">
      <div 
        className="bg-[#F4F4F2] w-full max-w-5xl h-[85vh] overflow-hidden border border-black flex flex-col"
        id="admin-panel-container"
      >
        {/* Header */}
        <div className="bg-brand-900 text-white p-6 flex justify-between items-center flex-shrink-0 border-b border-black">
          <div className="flex items-center space-x-3">
            <div className="bg-[#C5A059] text-black p-2.5 flex items-center justify-center border border-black/15">
              <Sliders className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h3 className="font-sans text-xl font-black uppercase tracking-tight">UZTRAVEL Integratsiya Markazi</h3>
              <p className="text-[10px] uppercase tracking-widest text-[#C5A059] font-bold">Sayyohlar arizalari, amoCRM sozlamalari va API xizmatlari</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-transparent hover:bg-[#C5A059] hover:text-black border border-white/20 hover:border-[#C5A059] text-white text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-all"
            id="btn-close-admin-panel"
          >
            Saytga Qaytish
          </button>
        </div>

        {/* Tab Controls */}
        <div className="bg-white border-b border-black/10 px-6 py-2 flex space-x-1 flex-shrink-0">
          <button
            onClick={() => setActiveSubTab("leads")}
            className={`px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer border ${
              activeSubTab === "leads" 
                ? "bg-brand-900 text-white border-black" 
                : "text-gray-500 border-transparent hover:text-black hover:bg-[#F4F4F2]"
            }`}
            id="tab-btn-leads"
          >
            <Database className="w-3.5 h-3.5" />
            <span>Arizalar ({leads.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab("settings")}
            className={`px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer border ${
              activeSubTab === "settings" 
                ? "bg-brand-900 text-white border-black" 
                : "text-gray-500 border-transparent hover:text-black hover:bg-[#F4F4F2]"
            }`}
            id="tab-btn-settings"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>amoCRM Sozlamalari</span>
          </button>

          <button
            onClick={() => setActiveSubTab("guide")}
            className={`px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer border ${
              activeSubTab === "guide" 
                ? "bg-brand-900 text-white border-black" 
                : "text-gray-500 border-transparent hover:text-black hover:bg-[#F4F4F2]"
            }`}
            id="tab-btn-guide"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Qo'llanma</span>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8">
          
          {/* Tab 1: Leads & CRM Logs */}
          {activeSubTab === "leads" && (
            <div className="space-y-6 text-left" id="panel-tab-leads">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/5 pb-4">
                <div>
                  <h4 className="font-sans text-lg font-black uppercase tracking-tight text-gray-950">Mijozlar Buyurtmalari Ro'yxati</h4>
                  <p className="text-xs text-gray-500">Mijozlar tomonidan qoldirilgan buyurtmalarning amoCRM tizimidagi holati.</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleSendTestLead}
                    className="bg-white hover:bg-black hover:text-white text-brand-900 font-bold px-4 py-2 text-[10px] uppercase tracking-widest flex items-center space-x-1.5 cursor-pointer transition-all border border-black"
                    id="btn-send-test-lead"
                  >
                    <Zap className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Test Buyurtma Jo'natish</span>
                  </button>

                  <button
                    onClick={fetchData}
                    disabled={loadingLeads}
                    className="p-2 bg-white hover:bg-[#F4F4F2] text-gray-700 border border-black/10 transition-all cursor-pointer"
                    id="btn-refresh-leads"
                  >
                    <RefreshCw className={`w-4 h-4 ${loadingLeads ? "animate-spin" : ""}`} />
                  </button>
                </div>
              </div>

              {/* Grid / Table List */}
              {leads.length === 0 ? (
                <div className="bg-white border border-dashed border-black/10 py-12 text-center text-gray-400 text-xs uppercase tracking-wider">
                  Hech qanday ariza mavjud emas. Bosh sahifada buyurtma berib ko'ring!
                </div>
              ) : (
                <div className="space-y-4">
                  {leads.map((lead) => (
                    <div 
                      key={lead.id} 
                      className="bg-white border border-black/10 p-5 hover:border-black transition-all space-y-4"
                      id={`lead-log-item-${lead.id}`}
                    >
                      {/* Top Summary Row */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-gray-950 text-sm font-sans uppercase tracking-wide">{lead.name}</span>
                            <span className="text-xs text-gray-300">|</span>
                            <span className="text-[10px] font-bold text-brand-900 bg-[#F4F4F2] border border-black/5 px-2 py-0.5 uppercase tracking-wider">
                              {lead.tourName}
                            </span>
                          </div>
                          <div className="text-[10px] text-gray-500 font-sans flex flex-wrap gap-x-4">
                            <span><strong>Tel:</strong> {lead.phone}</span>
                            {lead.email && <span><strong>Email:</strong> {lead.email}</span>}
                            <span><strong>Kishi:</strong> {lead.peopleCount}</span>
                            <span><strong>Sana:</strong> {lead.date}</span>
                            <span><strong>Vaqt:</strong> {new Date(lead.createdAt).toLocaleTimeString()}</span>
                          </div>
                        </div>

                        {/* CRM Status Badge */}
                        <div className="flex items-center space-x-2">
                          <span className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest border ${
                            lead.crmStatus === 'sent' 
                              ? "bg-green-50 border-green-600/35 text-green-800" 
                              : lead.crmStatus === 'failed' 
                              ? "bg-red-50 border-red-600/35 text-red-800"
                              : "bg-[#F4F4F2] border-black/10 text-brand-900"
                          }`}>
                            {lead.crmStatus === 'sent' && "✓ Webhook Jo'natildi"}
                            {lead.crmStatus === 'failed' && "✗ Webhook Xatosi"}
                            {lead.crmStatus === 'simulated' && "⚡ amoCRM Simulyatsiya"}
                          </span>
                        </div>
                      </div>

                      {/* Notes (if any) */}
                      {lead.notes && (
                        <div className="bg-[#F4F4F2] px-4 py-2.5 text-xs text-gray-600 border border-black/5 italic">
                          " {lead.notes} "
                        </div>
                      )}

                      {/* amoCRM Xodimlari uchun Maxsus Ish Stoli */}
                      {(() => {
                        const parsed = parseLeadDetails(lead);
                        const tasks = getTasksForLead(lead, parsed);
                        const completedCount = tasks.filter(t => completedTasks[`${lead.id}_${t.id}`]).length;
                        const totalCount = tasks.length;
                        const isAllCompleted = completedCount === totalCount;
                        const currentStatus = leadStatuses[lead.id] || "Yangi";
                        const isWorkspaceOpen = expandedWorkspaceId === lead.id;

                        const stages = [
                          { name: "Yangi", color: "bg-blue-500" },
                          { name: "Muzokara", color: "bg-orange-500" },
                          { name: "Transport Bron", color: "bg-purple-500" },
                          { name: "Mehmonxona Bron", color: "bg-indigo-500" },
                          { name: "To'lov", color: "bg-yellow-600" },
                          { name: "Sotildi 🎉", color: "bg-emerald-600" }
                        ];

                        return (
                          <div className="border border-black/10 bg-white/60 p-4 space-y-3" id={`manager-workspace-${lead.id}`}>
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                              <div className="flex items-center space-x-2">
                                <div className="p-1.5 bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
                                  <Briefcase className="w-4 h-4" />
                                </div>
                                <div>
                                  <h5 className="text-[11px] font-black uppercase tracking-wider text-brand-900 flex items-center gap-1.5">
                                    <span>👔 amoCRM Xodimi Ish Stoli</span>
                                    <span className="text-[9px] font-bold text-[#C5A059] bg-[#C5A059]/10 px-1.5 py-0.5 uppercase tracking-normal">
                                      Vazifalar: {completedCount}/{totalCount}
                                    </span>
                                  </h5>
                                  <p className="text-[9px] text-gray-400">Tizim arizani avtomatik formatladi. Xodimlar uchun qolgan vazifalar ro'yxati:</p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => setExpandedWorkspaceId(isWorkspaceOpen ? null : lead.id)}
                                className={`px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                                  isWorkspaceOpen 
                                    ? "bg-brand-900 text-white border-brand-900" 
                                    : "bg-white text-gray-700 hover:bg-gray-50 border-black/10"
                                }`}
                                id={`btn-toggle-workspace-${lead.id}`}
                              >
                                {isWorkspaceOpen ? "Ish stolini yopish" : "Ish stolini ochish ⚡"}
                              </button>
                            </div>

                            {/* Expanded Workspace Content */}
                            {isWorkspaceOpen && (
                              <div className="pt-3 border-t border-black/5 grid grid-cols-1 lg:grid-cols-12 gap-6 text-left" id={`workspace-detail-${lead.id}`}>
                                
                                {/* Left Side: Checklist and Stages */}
                                <div className="lg:col-span-6 space-y-5">
                                  {/* amoCRM Stages / Progress */}
                                  <div className="space-y-2 bg-[#F4F4F2] p-3 border border-black/5">
                                    <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold block">Hozirgi bosqich (Simulyatsiya):</span>
                                    <div className="flex items-center space-x-1">
                                      <span className="text-xs font-bold text-gray-800 bg-white px-2 py-0.5 border border-black/10 font-sans uppercase">
                                        {currentStatus}
                                      </span>
                                      <span className="text-xs text-gray-400">→</span>
                                      <span className="text-[9px] text-gray-500 font-sans italic">bosqichini tanlang:</span>
                                    </div>

                                    {/* Stage selectors */}
                                    <div className="grid grid-cols-3 gap-1.5 pt-1.5">
                                      {stages.map((st) => (
                                        <button
                                          key={st.name}
                                          type="button"
                                          onClick={() => setLeadStatuses({ ...leadStatuses, [lead.id]: st.name })}
                                          className={`px-1.5 py-1 text-[8px] font-bold uppercase tracking-wider text-center transition-all border cursor-pointer ${
                                            currentStatus === st.name 
                                              ? `${st.color} text-white border-transparent` 
                                              : "bg-white text-gray-600 hover:text-black hover:bg-gray-50 border-black/10"
                                          }`}
                                        >
                                          {st.name}
                                        </button>
                                      ))}
                                    </div>

                                    {/* Visual Progress Bar */}
                                    <div className="w-full bg-gray-200 h-1 mt-3">
                                      <div 
                                        className="bg-[#C5A059] h-1 transition-all duration-500"
                                        style={{ 
                                          width: `${
                                            currentStatus === "Yangi" ? "16%" :
                                            currentStatus === "Muzokara" ? "33%" :
                                            currentStatus === "Transport Bron" ? "50%" :
                                            currentStatus === "Mehmonxona Bron" ? "66%" :
                                            currentStatus === "To'lov" ? "83%" : "100%"
                                          }` 
                                        }}
                                      ></div>
                                    </div>
                                  </div>

                                  {/* Interactive Checklist */}
                                  <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                      <span className="text-[10px] font-black uppercase tracking-wider text-brand-900 block">✓ Menejer Vazifalar Ro'yxati:</span>
                                      <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">
                                        Bajorildi: {completedCount}/{totalCount}
                                      </span>
                                    </div>

                                    <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                                      {tasks.map((task) => {
                                        const isChecked = completedTasks[`${lead.id}_${task.id}`] || false;
                                        return (
                                          <label
                                            key={task.id}
                                            className={`flex items-start space-x-2.5 p-2 border transition-all cursor-pointer ${
                                              isChecked 
                                                ? "bg-green-50/50 border-green-200/50 text-gray-400" 
                                                : "bg-white hover:bg-gray-50 border-black/5 text-gray-700"
                                            }`}
                                          >
                                            <input
                                              type="checkbox"
                                              checked={isChecked}
                                              onChange={(e) => setCompletedTasks({
                                                ...completedTasks,
                                                [`${lead.id}_${task.id}`]: e.target.checked
                                              })}
                                              className="mt-0.5 w-3.5 h-3.5 text-brand-900 border-black/20 focus:ring-brand-900"
                                            />
                                            <div className="text-left">
                                              <p className={`text-xs font-medium leading-tight ${isChecked ? "line-through text-gray-400" : "text-gray-800"}`}>
                                                {task.title}
                                              </p>
                                              {task.desc && (
                                                <p className="text-[9px] text-gray-400 font-mono mt-0.5">{task.desc}</p>
                                              )}
                                            </div>
                                          </label>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>

                                {/* Right Side: Dynamic Helpers */}
                                <div className="lg:col-span-6 space-y-4">
                                  
                                  {/* Copyable Quick Telegram Pitch */}
                                  <div className="space-y-1">
                                    <div className="flex justify-between items-center">
                                      <span className="text-[10px] font-black uppercase tracking-wider text-[#C5A059] flex items-center gap-1">
                                        <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
                                        <span>Telegram/WhatsApp Mijoz Taklifi (1-Click)</span>
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => copyToClipboard(generateTelegramTemplate(lead, parsed), `${lead.id}-tg`)}
                                        className="bg-[#C5A059] hover:bg-brand-900 hover:text-white text-black font-bold px-2 py-1 text-[9px] uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-all border border-[#C5A059]"
                                      >
                                        <Copy className="w-3 h-3" />
                                        <span>{copiedCodeId === `${lead.id}-tg` ? "Ko'chirildi!" : "Matnni nusxalash"}</span>
                                      </button>
                                    </div>
                                    <textarea
                                      readOnly
                                      rows={5}
                                      value={generateTelegramTemplate(lead, parsed)}
                                      className="w-full p-3 bg-gray-950 text-gray-100 font-mono text-[10px] border border-black resize-none leading-relaxed focus:outline-none"
                                    />
                                  </div>

                                  {/* Custom Agreement/Contract template */}
                                  <div className="space-y-1">
                                    <div className="flex justify-between items-center">
                                      <span className="text-[10px] font-black uppercase tracking-wider text-[#C5A059] flex items-center gap-1">
                                        <FileText className="w-3.5 h-3.5 text-[#C5A059]" />
                                        <span>Mijoz bilan Shartnoma Qoralamasi</span>
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => copyToClipboard(generateContractTemplate(lead, parsed), `${lead.id}-contract`)}
                                        className="bg-brand-900 hover:bg-black text-white font-bold px-2 py-1 text-[9px] uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-all border border-brand-900"
                                      >
                                        <Copy className="w-3 h-3" />
                                        <span>{copiedCodeId === `${lead.id}-contract` ? "Ko'chirildi!" : "Shartnomani nusxalash"}</span>
                                      </button>
                                    </div>
                                    <textarea
                                      readOnly
                                      rows={4}
                                      value={generateContractTemplate(lead, parsed)}
                                      className="w-full p-3 bg-white text-gray-700 font-mono text-[9px] border border-black/10 resize-none leading-normal focus:outline-none"
                                    />
                                  </div>

                                  {/* Private Manager Notes */}
                                  <div className="space-y-1 bg-[#F4F4F2] p-3 border border-black/5">
                                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Menejerning Shaxsiy Ichki Izohlari (CRM-Only):</span>
                                    <textarea
                                      rows={1}
                                      placeholder="Masalan: Mijoz bilan kelishdik, poyezd o'rniga samolyot so'radi..."
                                      value={managerNotes[lead.id] || ""}
                                      onChange={(e) => setManagerNotes({ ...managerNotes, [lead.id]: e.target.value })}
                                      className="w-full px-2.5 py-1.5 bg-white border border-black/10 text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#C5A059] transition-all resize-none mt-1"
                                    />
                                  </div>

                                </div>

                              </div>
                            )}

                            {/* Checklist completion status badge */}
                            {isAllCompleted && isWorkspaceOpen && (
                              <div className="bg-emerald-50 border border-emerald-200/50 p-3 text-center flex items-center justify-center space-x-2 animate-pulse mt-2">
                                <CheckCircle className="w-4 h-4 text-emerald-600" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                                  Ajoyib ish! Ushbu buyurtma bo'yicha barcha vazifalar to'liq bajarildi va amoCRM simulyatsiyasi yakunlandi.
                                </span>
                              </div>
                            )}

                          </div>
                        );
                      })()}

                      {/* Expand JSON Payload toggle */}
                      <div>
                        <button
                          onClick={() => setExpandedPayloadId(expandedPayloadId === lead.id ? null : lead.id)}
                          className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] hover:text-brand-900 flex items-center space-x-1.5 cursor-pointer"
                          id={`btn-toggle-payload-${lead.id}`}
                        >
                          <span>{expandedPayloadId === lead.id ? "amoCRM Payloadni yopish" : "amoCRM API v4 Payloadini ko'rish"}</span>
                          <ArrowRight className={`w-3 h-3 transform transition-transform ${expandedPayloadId === lead.id ? "rotate-90" : ""}`} />
                        </button>

                        {expandedPayloadId === lead.id && (
                          <div className="mt-3 space-y-2" id={`payload-inspector-${lead.id}`}>
                            <div className="bg-gray-950 text-gray-100 p-4 font-mono text-[10px] overflow-x-auto relative border border-black">
                              <button
                                onClick={() => copyToClipboard(JSON.stringify(lead.crmPayload, null, 2), lead.id)}
                                className="absolute top-2 right-2 bg-gray-800 hover:bg-gray-750 text-gray-300 p-1 rounded-none text-[9px] font-sans uppercase tracking-wider flex items-center space-x-1 cursor-pointer border border-white/10"
                              >
                                <Copy className="w-3 h-3" />
                                <span>{copiedCodeId === lead.id ? "Nusxalandi!" : "Nusxa olish"}</span>
                              </button>
                              <pre>{JSON.stringify(lead.crmPayload, null, 2)}</pre>
                            </div>
                            <p className="text-[10px] text-gray-400 font-mono">
                              <strong>CRM Server javobi:</strong> <span className="text-brand-900 font-semibold">{lead.crmResponse}</span>
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Settings Form */}
          {activeSubTab === "settings" && (
            <div className="max-w-3xl text-left space-y-6" id="panel-tab-settings">
              <div>
                <h4 className="font-sans text-lg font-black uppercase tracking-tight text-gray-950">amoCRM Integratsiya Sozlamalari</h4>
                <p className="text-xs text-gray-500">Ushbu shakldan foydalanib web-saytingizni amoCRM akkauntingizga ulashingiz mumkin.</p>
              </div>

              {configMsg && (
                <div className="bg-white border border-black text-brand-900 p-4 text-xs font-mono">
                  {configMsg}
                </div>
              )}

              <form onSubmit={handleSaveConfig} className="bg-white border border-black/10 p-6 md:p-8 space-y-6">
                
                {/* Enabled checkbox */}
                <div className="flex items-center space-x-3 bg-[#F4F4F2] p-4 border border-black/10">
                  <input
                    type="checkbox"
                    id="crm-enabled"
                    checked={config.enabled}
                    onChange={(e) => setConfig({ ...config, enabled: e.target.checked })}
                    className="w-4 h-4 text-brand-900 focus:ring-black border-black/20 rounded-none bg-white"
                  />
                  <label htmlFor="crm-enabled" className="text-[10px] font-bold text-brand-900 uppercase tracking-widest cursor-pointer">
                    amoCRM Integratsiyasini yoqish (Active Webhook Forwarding)
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* amoCRM Subdomain */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">amoCRM Subdomaini</label>
                    <div className="flex items-center">
                      <input
                        type="text"
                        value={config.subdomain}
                        onChange={(e) => setConfig({ ...config, subdomain: e.target.value })}
                        placeholder="Masalan: uztravel"
                        className="w-full px-4 py-2.5 border border-black/10 text-xs focus:outline-none focus:ring-1 focus:ring-[#C5A059] bg-white text-gray-900"
                        id="setting-subdomain"
                      />
                      <span className="bg-[#F4F4F2] border border-l-0 border-black/10 text-gray-500 px-3 py-2.5 text-xs font-bold font-sans">
                        .amocrm.ru
                      </span>
                    </div>
                    <p className="text-[9px] text-gray-400">Sizning amoCRM kiringizda ko'rinadigan subdomain.</p>
                  </div>

                  {/* Webhook Endpoint URL */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">Integratsiya Webhook URL</label>
                    <input
                      type="url"
                      value={config.webhookUrl}
                      onChange={(e) => setConfig({ ...config, webhookUrl: e.target.value })}
                      placeholder="https://your-crm-bridge.com/leads"
                      className="w-full px-4 py-2.5 border border-black/10 text-xs focus:outline-none focus:ring-1 focus:ring-[#C5A059] bg-white text-gray-900"
                      id="setting-webhook"
                    />
                    <p className="text-[9px] text-gray-400">Yangi buyurtma tushganda uning barcha detallarini real vaqtda uzatadigan endpoint.</p>
                  </div>

                  {/* Pipeline ID */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">Voronka ID (Pipeline ID)</label>
                    <input
                      type="text"
                      value={config.pipelineId}
                      onChange={(e) => setConfig({ ...config, pipelineId: e.target.value })}
                      placeholder="Masalan: 142055"
                      className="w-full px-4 py-2.5 border border-black/10 text-xs focus:outline-none focus:ring-1 focus:ring-[#C5A059] bg-white text-gray-900"
                      id="setting-pipeline"
                    />
                    <p className="text-[9px] text-gray-400">amoCRM voronkasining raqamli identifikatori.</p>
                  </div>

                  {/* Status ID */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">Bosqich ID (Status ID)</label>
                    <input
                      type="text"
                      value={config.statusId}
                      onChange={(e) => setConfig({ ...config, statusId: e.target.value })}
                      placeholder="Masalan: 14205510"
                      className="w-full px-4 py-2.5 border border-black/10 text-xs focus:outline-none focus:ring-1 focus:ring-[#C5A059] bg-white text-gray-900"
                      id="setting-status"
                    />
                    <p className="text-[9px] text-gray-400">Lidingiz tushishi kerak bo'lgan bosqich ID si.</p>
                  </div>
                </div>

                {/* Long-lived Access Token */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">amoCRM API Long-Lived Access Token</label>
                  <textarea
                    rows={2}
                    value={config.integrationToken}
                    onChange={(e) => setConfig({ ...config, integrationToken: e.target.value })}
                    placeholder="eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIs..."
                    className="w-full px-4 py-2.5 border border-black/10 text-[10px] font-mono focus:outline-none focus:ring-1 focus:ring-[#C5A059] bg-white text-gray-900 resize-none"
                    id="setting-token"
                  />
                  <p className="text-[9px] text-gray-400">amoCRM maxfiy sozlamalaridan olingan va integratsiyani xavfsiz qilishga xizmat qiladigan token.</p>
                </div>

                {/* Submit button */}
                <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleSendTestLead}
                    className="bg-[#F4F4F2] hover:bg-black hover:text-white text-brand-900 font-bold px-5 py-3 text-[10px] uppercase tracking-widest border border-black transition-all cursor-pointer"
                    id="setting-btn-test"
                  >
                    Integratsiyani Test Qilish
                  </button>

                  <button
                    type="submit"
                    disabled={savingConfig}
                    className="bg-brand-900 hover:bg-black text-white font-bold px-6 py-3 text-[10px] uppercase tracking-widest flex items-center justify-center space-x-1.5 transition-all cursor-pointer disabled:opacity-50 border border-brand-900"
                    id="setting-btn-save"
                  >
                    <Save className="w-4 h-4 text-[#C5A059]" />
                    <span>{savingConfig ? "Saqlanmoqda..." : "Sozlamalarni Saqlash"}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Tab 3: Connecting Guides */}
          {activeSubTab === "guide" && (
            <div className="text-left space-y-8 max-w-4xl" id="panel-tab-guide">
              <div>
                <h4 className="font-sans text-lg font-black uppercase tracking-tight text-gray-950">amoCRM ga Oson va Tez Ulanish</h4>
                <p className="text-xs text-gray-500">Buyurtma berish arizasini o'zingizning shaxsiy amoCRM tizimingizga ulash uchun ushbu oddiy bosqichlarni bajaring.</p>
              </div>

              {/* Step 1 */}
              <div className="space-y-2 border-l-2 border-[#C5A059] pl-4">
                <span className="text-[9px] font-bold text-brand-900 bg-[#F4F4F2] border border-black/10 px-2 py-0.5 uppercase tracking-wider">1-Bosqich</span>
                <h5 className="font-sans text-sm font-black uppercase tracking-tight text-gray-950">amoCRM da Integratsiya yaratish</h5>
                <p className="text-xs text-gray-500 leading-relaxed">
                  amoCRM tizimingizga kiring. So'ng <strong>АмоМаркет (amoMarket) &gt; Настройки (Settings) &gt; Создать интеграцию (Create Integration)</strong> bo'limiga o'ting. Integratsiyaga ruxsat bering va yaratilgandan so'ng sizga <strong>Long-Lived Access Token</strong> (Ko'p martalik ruxsat kaliti) taqdim etiladi. Ushbu token hisobingizga xavfsiz ulanish imkonini beradi.
                </p>
              </div>

              {/* Step 2 */}
              <div className="space-y-2 border-l-2 border-[#C5A059] pl-4">
                <span className="text-[9px] font-bold text-brand-900 bg-[#F4F4F2] border border-black/10 px-2 py-0.5 uppercase tracking-wider">2-Bosqich</span>
                <h5 className="font-sans text-sm font-black uppercase tracking-tight text-gray-950">Identifikatorlarni (ID) Aniqlash</h5>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Sizga mos keluvchi Voronka (Pipeline) va uning statuslarini aniqlang. O'zingizning amoCRM ish stolidagi istalgan lidingizni ochganingizda, URL manzilda <code>pipeline_id=XXXX</code> va <code>status_id=YYYY</code> raqamlarini ko'rishingiz mumkin. Ularni yuqoridagi 'amoCRM Sozlamalari' tabidagi tegishli maydonlarga kiriting.
                </p>
              </div>

              {/* Step 3 */}
              <div className="space-y-3 border-l-2 border-[#C5A059] pl-4">
                <span className="text-[9px] font-bold text-brand-900 bg-[#F4F4F2] border border-black/10 px-2 py-0.5 uppercase tracking-wider">3-Bosqich</span>
                <h5 className="font-sans text-sm font-black uppercase tracking-tight text-gray-950">Ulanish Kodini O'rnatish</h5>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Web-saytingiz arizalarni qabul qilganda, quyidagi tayyor namunaviy kodlardan foydalanib ma'lumotlarni amoCRM ga yuboring:
                </p>

                {/* Code snippets block */}
                <div className="space-y-6 pt-2">
                  
                  {/* Node.js Block */}
                  <div className="space-y-2" id="guide-code-nodejs">
                    <div className="flex justify-between items-center bg-[#F4F4F2] px-4 py-2 border border-black/10">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-gray-700">Node.js (Express / Fetch) ulanish kodi:</span>
                      <button
                        onClick={() => copyToClipboard(nodejsCode, "nodejs")}
                        className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] hover:text-black cursor-pointer"
                      >
                        {copiedCodeId === "nodejs" ? "Nusxalandi!" : "Nusxa ko'chirish"}
                      </button>
                    </div>
                    <pre className="bg-gray-950 text-gray-100 p-4 font-mono text-[10px] overflow-x-auto text-left border border-black">
                      {nodejsCode}
                    </pre>
                  </div>

                  {/* PHP Block */}
                  <div className="space-y-2" id="guide-code-php">
                    <div className="flex justify-between items-center bg-[#F4F4F2] px-4 py-2 border border-black/10">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-gray-700">PHP (cURL) ulanish kodi:</span>
                      <button
                        onClick={() => copyToClipboard(phpCode, "php")}
                        className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] hover:text-black cursor-pointer"
                      >
                        {copiedCodeId === "php" ? "Nusxalandi!" : "Nusxa ko'chirish"}
                      </button>
                    </div>
                    <pre className="bg-gray-950 text-gray-100 p-4 font-mono text-[10px] overflow-x-auto text-left border border-black">
                      {phpCode}
                    </pre>
                  </div>

                </div>
              </div>

              {/* Tips Callout */}
              <div className="bg-white p-5 border border-black text-xs text-gray-700 space-y-2">
                <h6 className="font-sans font-black uppercase tracking-wider flex items-center space-x-1.5 text-brand-900 text-[10px]">
                  <AlertCircle className="w-4 h-4 text-[#C5A059]" />
                  <span>Menejerlar uchun foydali maslahat</span>
                </h6>
                <p className="leading-relaxed text-xs">
                  Agar siz dasturchi yollamasdan ulamoqchi bo'lsangiz, integratsiya maydonidagi <strong>Webhook URL</strong> maydoniga <em>Make.com (Integromat)</em>, <em>Zapier</em> yoki o'zingizning telegram-botingiz webhook manzilini joylashtirishingiz mumkin. Bizning saytimiz har safar yangi buyurtma tushganda o'sha webhook manziliga avtomatik tarzda unutilmas, tartibli JSON ko'rinishida ariza tafsilotlarini jo'natadi!
                </p>
              </div>

              {/* TOP 10 Professional integration suggestions */}
              <div className="pt-6 border-t border-black/10 space-y-6">
                <div>
                  <h4 className="font-sans text-base font-black uppercase tracking-tight text-brand-900 flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-[#C5A059] animate-pulse" />
                    <span>amoCRM Integratsiyasini Professional Darajaga Olib Chiqish: TOP 10 Amaliy Taklif</span>
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                    Ushbu takliflar 100% haqiqiy sayyohlik agentliklari tajribasidan olingan bo'lib, sotuvlarni kamida 25-40% gacha oshirish va buyurtmalarni yo'qotmaslikka xizmat qiladi.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Suggestion 1 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">01 • Avtomatlashtirish</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">Avtomatik Vazifalar (Digital Pipeline)</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Lid tushishi bilan menegerga avtomatik ravishda "Mijoz bilan 15 daqiqa ichida bog'lanish" vazifasini yuklang. Bu sotuv tezligini 3 barobar oshiradi.
                    </p>
                  </div>

                  {/* Suggestion 2 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">02 • Kommunikatsiya</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">Telegram & WhatsApp Integratsiyasi</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      amoCRM-ga rasmiy Telegram Bot yoki WhatsApp Business API-ni bog'lang. Mijozga "Sizning so'rovingiz qabul qilindi, hozir menedjerimiz yozadi" deb avtomatik salomlashish xabarini yuboring.
                    </p>
                  </div>

                  {/* Suggestion 3 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">03 • Ma'lumot Sifati</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">Custom Fields (Maxsus Maydonlar)</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      amoCRM-da "Tanlangan Viloyatlar", "Mehmonxona Yulduzi", "Sayohat Sanasi", "Byudjet" maydonlarini oching. Ushbu saytdan o'tgan buyurtma tafsilotlarini o'sha maydonlarga aniq joylang.
                    </p>
                  </div>

                  {/* Suggestion 4 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">04 • Analitika</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">UTM Metkalar va UTM Tracking</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Reklamadan (Instagram, Facebook, Google) kelgan mijozlar UTM parametrlarini (utm_source, utm_medium, utm_campaign) amoCRM kartochkasida saqlang. Qaysi reklama foyda keltirayotganini aniqlang.
                    </p>
                  </div>

                  {/* Suggestion 5 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">05 • Dublikat nazorati</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">Dublikatlarni Avtomatik Birlashtirish</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Bitta mijoz bir kunda 3 marta saytga ariza qoldirsa, amoCRM-da 3 ta alohida lid ochilmasdan, bitta lid ichiga yangi so'rovlar izoh bo'lib tushishini sozlang.
                    </p>
                  </div>

                  {/* Suggestion 6 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">06 • Biznes Jarayon</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">Sales Funnel (Sotuv Voronkasi)</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Turizmga mos bosqichlarni yarating: "Yangi so'rov" → "Aloqaga chiqildi" → "Taklif yuborildi" → "Hujjatlar to'ldirilmoqda" → "To'lov kutilyapti" → "Sotuv yakunlandi 🌟".
                    </p>
                  </div>

                  {/* Suggestion 7 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">07 • Mijoz Sadoqati</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">NPS so'rovnomasi va Feedback</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Mijoz sayohatdan qaytgan kuni uning Telegramiga avtomatik tarzda: "Sayohatimiz sizga yoqdimi? 1 dan 10 gacha baholang" so'rovnomasini jo'nating.
                    </p>
                  </div>

                  {/* Suggestion 8 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">08 • KPI va Nazorat</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">IP-Telefoniya Integratsiyasi</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Menejerlar suhbatini yozib olish va bevosita CRM-dan bitta tugma orqali qo'ng'iroq qilish uchun IP-telefoniyani (masalan Zadarma, Sipuni) bog'lang.
                    </p>
                  </div>

                  {/* Suggestion 9 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">09 • Xavfsizlik</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">Ruxsat Cheklovlari (Permissions)</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Menejerlarga mijozlar bazasini Excelga eksport qilish ruxsatini cheklang. Bu firmaning intellektual mulki va ma'lumotlar bazasini himoyalaydi.
                    </p>
                  </div>

                  {/* Suggestion 10 */}
                  <div className="bg-[#F4F4F2]/50 p-4 border border-black/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black uppercase bg-[#C5A059]/20 text-brand-900 px-2 py-0.5 rounded">10 • AI & Bashorat</span>
                      <Check className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    <h5 className="font-sans text-xs font-bold text-gray-950 uppercase tracking-tight">AI Lead Scoring (Sun'iy intellekt bahosi)</h5>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Mijozlarning yozishmalari va tanlagan turlari asosida, AI yordamida lidlarning sotib olish ehtimolini ("Issiq", "Iliq", "Soviq") avtomatik baholab boruvchi AI integratsiyani yo'lga qo'ying.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
