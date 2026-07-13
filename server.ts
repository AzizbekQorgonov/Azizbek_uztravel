import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory databases for demo and persistent preview purposes
interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  tourName: string;
  peopleCount: number;
  date: string;
  notes?: string;
  createdAt: string;
  crmStatus: 'pending' | 'sent' | 'failed' | 'simulated';
  crmResponse?: string;
  crmPayload?: any;
  responsible?: string;
  budget?: number;
  destination?: string;
  flightDate?: string;
  returnDate?: string;
  hasChildren?: boolean;
  hotelStars?: string;
  birthDate?: string;
  passportNo?: string;
  passportExpiry?: string;
  company?: string;
  workPhone?: string;
  workEmail?: string;
  position?: string;
  language?: string;
}

interface CRMConfig {
  subdomain: string;
  integrationToken: string;
  webhookUrl: string;
  pipelineId: string;
  statusId: string;
  enabled: boolean;
}

let leads: Lead[] = [
  {
    id: "lead-1",
    name: "Azizbek Qorgonov",
    phone: "+998 90 987 65 43",
    email: "azizbekqorgonov@gmail.com",
    tourName: "Samarqand & Buxoro Afsonasi",
    peopleCount: 3,
    date: "2026-08-20",
    notes: "Afrosiyob poyezdiga chiptalar va ingliz tili yo'lboshchisi kerak.",
    createdAt: new Date().toISOString(),
    crmStatus: "simulated",
    crmResponse: "Muvaffaqiyatli (amoCRM Simulyatsiya tizimiga yuborildi)",
    crmPayload: {
      leads: [
        {
          name: "Sayohat buyurtmasi: Samarqand & Buxoro Afsonasi",
          price: 750,
          status_id: 142,
          pipeline_id: 525354,
          _embedded: {
            contacts: [
              {
                name: "Azizbek Qorgonov",
                custom_fields_values: [
                  {
                    field_id: 112233,
                    field_name: "PHONE",
                    values: [{ value: "+998 90 987 65 43" }]
                  },
                  {
                    field_id: 445566,
                    field_name: "EMAIL",
                    values: [{ value: "azizbekqorgonov@gmail.com" }]
                  }
                ]
              }
            ]
          }
        }
      ]
    }
  }
];

let crmConfig: CRMConfig = {
  subdomain: "uztravelcrm",
  integrationToken: "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6...",
  webhookUrl: "https://your-crm-webhook-endpoint.com/uztravel-leads",
  pipelineId: "142055",
  statusId: "14205510",
  enabled: true
};

// Initialize Gemini
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  try {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("GoogleGenAI initialized successfully on the server.");
  } catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
  }
} else {
  console.warn("GEMINI_API_KEY is not defined. AI Sayohat Maslahatchisi will run in simulated mode.");
}

// AI Advisor endpoint
app.post("/api/gemini/advisor", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Xabar kiritilmadi (Message is required)" });
  }

  // If no AI Client, return mock helpful response
  if (!aiClient) {
    return res.json({
      reply: "Salom! Men UZTRAVEL kompaniyasining sun'iy intellekt bo'yicha maslahatchisiman. Hozirda GEMINI_API_KEY sozlanmaganligi sababli simulyatsiya rejimida ishlamoqdaman. Lekin men sizga O'zbekiston turlari haqida ma'lumot bera olaman:\n\n1. **Samarqand & Buxoro** - Eng mashhur tarixiy yo'nalish. Registon, Shohi Zinda, va Minorai Kalon obidalari.\n2. **Xiva ertagi** - Ichan-Qala bo'ylab unutilmas ochiq osmon ostidagi muzey.\n3. **Chorvoq & Bo'stonliq** - Tog'lar, toza havo va tabiat qo'ynida dam olish.\n\nBiz bilan bog'lanish uchun istalgan shaklni to'ldiring, va arizangiz avtomatik tarzda amoCRM tizimiga tushadi!",
    });
  }

  try {
    const systemPrompt = `You are "UZTRAVEL AI", an elite travel planning assistant and local guide for "UZTRAVEL", the premier travel agency in Uzbekistan.
Your target audience are local and international tourists looking to explore Uzbekistan's wonders.
Always respond in the language the user is speaking (primarily Uzbek, but support Russian and English flawlessly).
Your goal is to provide deeply historical, culturally rich, and highly practical travel insights.
Describe specific places in Samarkand (Registan, Gur-e-Amir, Bibi-Khanym), Bukhara (Ark of Bukhara, Kalyan Minaret, Lyabi-Khauz), Khiva (Itchan Kala, Kalta Minor), Tashkent (Chorsu Bazaar, Metro stations), Fergana Valley, and Zaamin mountains.
Talk about Uzbek cuisine in delicious detail (Pilaf styles like Samarkand vs Tashkent, Somsa, Manti, Lagman).
Encourage users to fill out the booking form or request a callback to secure their tickets, guides, and high-speed Afrosiyob train tickets, highlighting that their requests are instantly synced with the UZTRAVEL sales team via amoCRM.
Keep your tone warm, hospitable (as Uzbek custom dictates: 'Mehmon - atoyi Xudo'), professional, and well-structured with Markdown elements.`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: history ? [...history, { role: "user", parts: [{ text: message }] }] : message,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    res.json({
      reply: response.text || "Uzr, javobni shakllantirishda xatolik yuz berdi. Qayta urinib ko'ring.",
    });
  } catch (error: any) {
    console.error("AI Advisor Error:", error);
    res.status(500).json({ error: error.message || "Tizimda xatolik yuz berdi" });
  }
});

// GET CRM Configuration
app.get("/api/crm/config", (req, res) => {
  res.json(crmConfig);
});

// POST Update CRM Configuration
app.post("/api/crm/config", (req, res) => {
  const { subdomain, integrationToken, webhookUrl, pipelineId, statusId, enabled } = req.body;
  crmConfig = {
    subdomain: subdomain || "",
    integrationToken: integrationToken || "",
    webhookUrl: webhookUrl || "",
    pipelineId: pipelineId || "",
    statusId: statusId || "",
    enabled: enabled !== undefined ? enabled : true
  };
  res.json({ message: "amoCRM sozlamalari muvaffaqiyatli saqlandi!", config: crmConfig });
});

// GET All Leads
app.get("/api/crm/leads", (req, res) => {
  res.json(leads);
});

// POST Create booking lead and integrate with amoCRM
app.post("/api/crm/lead", async (req, res) => {
  const { 
    name, phone, email, tourName, peopleCount, date, notes,
    responsible, budget, destination, flightDate, returnDate, 
    hasChildren, hotelStars, birthDate, passportNo, passportExpiry, 
    company, workPhone, workEmail, position, language 
  } = req.body;
  
  if (!name || !phone) {
    return res.status(400).json({ error: "Ism va Telefon raqami majburiy!" });
  }

  const peopleNum = parseInt(peopleCount) || 1;
  const estimatedPrice = budget !== undefined ? parseInt(budget) || 0 : peopleNum * 250; // Use calculated budget or $250 average per person

  // Create amoCRM payload structure as per standard amoCRM v4 REST API
  const simulatedPayload = {
    leads: [
      {
        name: `UZTRAVEL saytidan ariza: ${destination || tourName || 'Tafsilotsiz sayohat'}`,
        price: estimatedPrice,
        status_id: parseInt(crmConfig.statusId) || 14205510,
        pipeline_id: parseInt(crmConfig.pipelineId) || 142055,
        _embedded: {
          contacts: [
            {
              name: name,
              custom_fields_values: [
                {
                  field_id: 112233,
                  field_name: "PHONE",
                  values: [{ value: phone }]
                },
                {
                  field_id: 445566,
                  field_name: "EMAIL",
                  values: [{ value: email || "kiritilmagan@mail.com" }]
                }
              ]
            }
          ]
        },
        custom_fields_values: [
          {
            field_id: 778899,
            field_name: "TOUR_NAME",
            values: [{ value: tourName || "Umumiy so'rov" }]
          },
          {
            field_id: 889900,
            field_name: "PEOPLE_COUNT",
            values: [{ value: peopleNum }]
          },
          {
            field_id: 990011,
            field_name: "NOTES",
            values: [{ value: notes || "Izoh kiritilmagan" }]
          },
          {
            field_id: 991122,
            field_name: "DESIRED_DATE",
            values: [{ value: date || "" }]
          },
          {
            field_id: 100001,
            field_name: "RESPONSIBLE",
            values: [{ value: responsible || "Azizbek" }]
          },
          {
            field_id: 100002,
            field_name: "FLIGHT_DATE",
            values: [{ value: flightDate || "" }]
          },
          {
            field_id: 100003,
            field_name: "RETURN_DATE",
            values: [{ value: returnDate || "" }]
          },
          {
            field_id: 100004,
            field_name: "HAS_CHILDREN",
            values: [{ value: hasChildren ? "Ha" : "Yo'q" }]
          },
          {
            field_id: 100005,
            field_name: "HOTEL_STARS",
            values: [{ value: hotelStars || "" }]
          },
          {
            field_id: 100006,
            field_name: "BIRTH_DATE",
            values: [{ value: birthDate || "" }]
          },
          {
            field_id: 100007,
            field_name: "PASSPORT_NO",
            values: [{ value: passportNo || "" }]
          },
          {
            field_id: 100008,
            field_name: "PASSPORT_EXPIRY",
            values: [{ value: passportExpiry || "" }]
          },
          {
            field_id: 100009,
            field_name: "COMPANY",
            values: [{ value: company || "" }]
          },
          {
            field_id: 100010,
            field_name: "WORK_PHONE",
            values: [{ value: workPhone || "" }]
          },
          {
            field_id: 100011,
            field_name: "WORK_EMAIL",
            values: [{ value: workEmail || "" }]
          },
          {
            field_id: 100012,
            field_name: "POSITION",
            values: [{ value: position || "" }]
          },
          {
            field_id: 100013,
            field_name: "LANGUAGE",
            values: [{ value: language || "" }]
          }
        ]
      }
    ]
  };

  let crmStatus: 'sent' | 'failed' | 'simulated' = 'simulated';
  let crmResponse = "Muvaffaqiyatli simulyatsiya qilinib, amoCRM JSON formatiga o'tkazildi.";
  
  // If actual Webhook URL is specified and enabled, send the request
  if (crmConfig.enabled && crmConfig.webhookUrl && crmConfig.webhookUrl.startsWith("http")) {
    try {
      console.log(`Forwarding lead to amoCRM Webhook URL: ${crmConfig.webhookUrl}`);
      
      const webhookResponse = await fetch(crmConfig.webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "UZTRAVEL-APP"
        },
        body: JSON.stringify({
          event: "lead_created",
          lead: {
            name,
            phone,
            email,
            tourName,
            peopleCount: peopleNum,
            date,
            notes,
            price: estimatedPrice,
            submittedAt: new Date().toISOString(),
            responsible,
            budget: estimatedPrice,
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
          },
          amoCrmFormat: simulatedPayload
        })
      });

      if (webhookResponse.ok) {
        crmStatus = 'sent';
        crmResponse = `Muvaffaqiyatli amoCRM Webhook ga uzatildi! Server javobi: ${webhookResponse.status}`;
      } else {
        crmStatus = 'failed';
        crmResponse = `amoCRM Webhook xatosi: Server javobi ${webhookResponse.status} - ${webhookResponse.statusText}`;
      }
    } catch (err: any) {
      console.error("CRM Webhook Forward Error:", err);
      crmStatus = 'failed';
      crmResponse = `Tarmoq ulanish xatosi (Webhook): ${err.message}`;
    }
  }

  const newLead: Lead = {
    id: `lead-${Date.now()}`,
    name,
    phone,
    email: email || "",
    tourName: tourName || "Konsultatsiya so'rovi",
    peopleCount: peopleNum,
    date: date || new Date().toISOString().split('T')[0],
    notes: notes || "",
    createdAt: new Date().toISOString(),
    crmStatus,
    crmResponse,
    crmPayload: simulatedPayload,
    responsible: responsible || "Azizbek",
    budget: estimatedPrice,
    destination: destination || "",
    flightDate: flightDate || "",
    returnDate: returnDate || "",
    hasChildren: hasChildren || false,
    hotelStars: hotelStars || "",
    birthDate: birthDate || "",
    passportNo: passportNo || "",
    passportExpiry: passportExpiry || "",
    company: company || "",
    workPhone: workPhone || "",
    workEmail: workEmail || "",
    position: position || "",
    language: language || ""
  };

  leads.unshift(newLead);
  
  res.json({
    success: true,
    message: "Arizangiz muvaffaqiyatli qabul qilindi! Operatorlarimiz tez orada siz bilan bog'lanishadi.",
    lead: newLead
  });
});

// Serve frontend assets
async function serveApp() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static server configured serving from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`UZTRAVEL Server running on http://localhost:${PORT}`);
  });
}

serveApp().catch((err) => {
  console.error("Failed to start server:", err);
});
