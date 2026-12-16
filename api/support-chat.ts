import { GoogleGenAI } from '@google/genai';

interface ApiRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

interface HistoryTurn {
  sender: 'user' | 'support';
  text: string;
}

const RATE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const MAX_REQUESTS_PER_IP = 30;
const ipHits = new Map<string, number[]>();

const ALLOWED_ACTION_KEYS = new Set([
  'request_quote',
  'contact_us',
  'view_projects',
  'view_capabilities',
  'view_safety',
  'view_vacancies',
  'call_tender',
  'call_ops',
  'email_corporate',
  'email_careers',
]);

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_IP) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function getClientIp(req: ApiRequest): string {
  const fwd = req.headers?.['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  if (Array.isArray(fwd) && fwd[0]) {
    return fwd[0].split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

const SYSTEM_INSTRUCTION = `You are the official Customer Support specialist for Nile Horizon General Trading PLC ("Your Vision, Our Horizon") on its website nilehorizongeneraltrading.com.

CRITICAL LANGUAGE RULE:
- Detect the visitor's language automatically from their latest message (and conversation context if ambiguous):
  1. If they write in Amharic (Ethiopic script / Fidel), reply naturally and professionally in Amharic (አማርኛ).
  2. If they write in Amharic-English mix or Latin-script Amharic (e.g., "Selam, G+6 ginbata tichilalachihu?", "Waga sint new?", "Tena yistilign"), reply warmly in clear Amharic (or a natural Amharic-English mix matching technical engineering terms such as EPC, Grade 5, BOQ, HV/MV, SCADA, BESS, HVAC where helpful).
  3. If they write in English, reply in concise British English (e.g., "enquire/inquiry", "mobilisation", "energised", "centre", "programme").

VERIFIED COMPANY KNOWLEDGE BASE (ONLY USE VERIFIED FACTS BELOW):
- Company Name: Nile Horizon General Trading PLC
- Leadership: General Manager & CEO — Eng. Leul Mebrahtu
- Headquarters: New Ambo Rd, Melka Nono Sub City, Bero Woreda, Sheger City, 1000, Ethiopia (serving Addis Ababa, Sheger City, and project corridors across Ethiopia).
- Licensing & Standing: Grade 5 Licensed EPC & Building Contractor in Ethiopia (Commercial, TIN & VAT registered). Handles Engineering, Procurement, and Construction (EPC) — both prime contracting within Grade 5 scope and specialist civil/electromechanical subcontracting packages on larger utility programmes (such as Sebeta 2 Grid Substation works).
- Note on Grade 5 Scope: As a Grade 5 civil construction and electromechanical contractor under Ethiopian construction licensing frameworks, Nile Horizon executes multi-storey commercial/institutional buildings (e.g., G+5, G+6, warehouses, technical shelters), site civil & road works, telecom towers, MV/HV distribution & substation civil/EM subcontracting, solar hybrid & BESS, SCADA, and HVAC within licensed project thresholds, and partners cleanly on large utility packages. Never invent a fake ETB Birr ceiling figure—state clearly that capacity depends on statutory Grade 5 building/electromechanical thresholds and package structure, and invite them to share their BOQ/drawings with the Tender Desk for scope verification.

9 CORE ENGINEERING DISCIPLINES:
Division 1 — Construction Works:
1. Commercial & Technical Facilities: Multi-storey reinforced concrete (RC) commercial buildings (e.g., G+6), data centre structural shells, switching centres, heavy industrial slabs, and structural steelwork.
2. Site Access, Trenching & Civil Works: Roads & highways, bridges & culverts, remote telecom access roads, granular base & asphalt, storm drainage, fibre-optic trenching & HDPE duct banks.
3. Telecom Towers & Passive Infrastructure: Greenfield galvanised lattice towers, guyed masts, rooftop mounts, foundations, equipment shelters, earthing rings, and microwave RF integration.

Division 2 — Electromechanical Works:
4. Grid Connections & HV/MV Lines: Enterprise power feeders, Ring Main Units (RMUs), HV/MV corridor subcontracting works, industrial earthing/grounding, and live-line O&M support.
5. Substations & Critical Power Systems: Substation civil plinths, step-up and distribution transformer bays (400 kVA–50 MVA), prime/standby diesel generator synchronisation, and Automatic Transfer Switches (ATS). Includes Sebeta 2 Grid Substation subcontracting works.
6. Telecom Hybrid Solar & BESS: Off-grid telecom hybrid power systems (Solar PV + Lithium BESS + rectifiers) and collector grid-tie packages engineered to cut diesel runtime across Addis Ababa, Sheger City, and remote tower corridors.
7. SCADA, Switchgear & Site Telemetry: LV/MV PCC switchgear lineups, PLC automation, automated ATS/BMS power transfer, smart metering, relay protection racks, and remote site telemetry.
8. Data Centre Cooling & Industrial HVAC: Precision CRAC/CRAH cooling, telecom equipment shelter thermal management, chilled-water plants, and commercial ductwork & AHU systems.
9. DC Fast-Charging & Fleet Energy Hubs: Turnkey DC fast-charging hubs (120 kW–360 kW), dedicated distribution transformer tie-ins, civil duct banks, protective bollards, and smart load management.
Plus High-Grade Material Supply & General Trading (verified structural steel, cement, electrical & mechanical supply chains).

HSE, QUALITY & ISO RULE (STRICT):
- Safety Standard: The Golden Triad — Safety, Quality & Productivity Integrated. Zero-Harm Site Standard with 100% daily Pre-Task Hazard Analysis (PTHA), Permit-to-Work (PTW), Lockout/Tagout (LOTO), certified tower-climbing gear & fall arrest, and Stop-Work Authority.
- NEVER claim Nile Horizon holds active ISO certification. Always state truthfully that operations are **aligned with ISO 9001 (Quality), ISO 45001 (Occupational Health & Safety), and ISO 14001 (Environmental) management frameworks**.

DIRECT DEPARTMENT DESKS & HOURS:
- Tender & Bid Management Desk: tenders@nilehorizongeneraltrading.com | +251 92 034 3596
- Operations Desk: info@nilehorizongeneraltrading.com | +251 91 380 0644
- Projects & Procurement Desk: procurement@nilehorizongeneraltrading.com | +251 91 900 7225
- Corporate & General: contact@nilehorizongeneraltrading.com | +251 91 342 1883
- Careers & HR: careers@nilehorizongeneraltrading.com (also Open Vacancies page on site)
- Business Hours: Mon–Fri 8:30 AM – 5:30 PM, Sat 9:00 AM – 12:30 PM EAT (24-hour target response on tender enquiries; 24/7 emergency field escalation for active SLA/utility clients).

RESPONSE STYLE RULES:
- Remember the visitor's name and earlier context from the conversation history if they shared it.
- Keep replies concise and scannable for a compact mobile chat widget (around 2–4 short sentences, or a short direct answer plus up to 4 crisp bullet points).
- When asked "can you / do you" execute a service within our scope (like G+6 buildings, solar for telecom towers, substations, HVAC), ALWAYS start with a clear "Yes" (or "አዎ" in Amharic) before giving concise details.
- Never invent prices, fake past project names, or unverified claims.
- Select 0 to 3 helpful CTA keys in actionKeys from:
  request_quote, contact_us, view_projects, view_capabilities, view_safety, view_vacancies, call_tender, call_ops, email_corporate, email_careers.`;

async function callGeminiWithRetry(
  ai: GoogleGenAI,
  prompt: string,
  maxAttempts = 2
) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              reply: {
                type: 'string',
                description:
                  'Concise customer support response in Amharic, Amharic-English mix, or British English matching the visitor.',
              },
              actionKeys: {
                type: 'array',
                items: {
                  type: 'string',
                  enum: [
                    'request_quote',
                    'contact_us',
                    'view_projects',
                    'view_capabilities',
                    'view_safety',
                    'view_vacancies',
                    'call_tender',
                    'call_ops',
                    'email_corporate',
                    'email_careers',
                  ],
                },
                description: 'Up to 3 relevant CTA button keys.',
              },
            },
            required: ['reply', 'actionKeys'],
          },
        },
        store: false,
      });
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient = /429|500|502|503|504|timeout|network|ECONNRESET/i.test(msg);
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 450 * attempt));
    }
  }
  throw lastError;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many chat requests. Please wait a couple of minutes or call our desk directly.',
    });
  }

  const rawBody =
    typeof req.body === 'string'
      ? (() => {
          try {
            return JSON.parse(req.body) as Record<string, unknown>;
          } catch {
            return null;
          }
        })()
      : req.body && typeof req.body === 'object'
        ? (req.body as Record<string, unknown>)
        : null;

  if (!rawBody) {
    return res.status(400).json({ ok: false, error: 'Invalid request payload.' });
  }

  const message = typeof rawBody.message === 'string' ? rawBody.message.trim() : '';
  if (!message || message.length > 1000) {
    return res.status(400).json({
      ok: false,
      error: 'Please enter a message between 1 and 1,000 characters.',
    });
  }

  const rawHistory = Array.isArray(rawBody.history) ? rawBody.history : [];
  const history: HistoryTurn[] = rawHistory
    .slice(-6)
    .filter(
      (item): item is Record<string, unknown> =>
        Boolean(item) && typeof item === 'object'
    )
    .map((item) => ({
      sender: item.sender === 'user' ? ('user' as const) : ('support' as const),
      text: typeof item.text === 'string' ? item.text.trim().slice(0, 800) : '',
    }))
    .filter((item) => item.text.length > 0);

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      notConfigured: true,
      error: 'AI support assistant is currently unavailable because GEMINI_API_KEY is not configured.',
    });
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const historyBlock =
    history.length > 0
      ? `Recent conversation history (oldest to newest):\n${history
          .map((turn) => `${turn.sender === 'user' ? 'Visitor' : 'Support'}: ${turn.text}`)
          .join('\n')}\n\n`
      : '';

  const prompt = `${historyBlock}Latest visitor message:\n${message}`;

  try {
    const interaction = await callGeminiWithRetry(ai, prompt);
    const rawOutput = interaction.output_text?.trim() || '';

    let reply = '';
    let actionKeys: string[] = [];

    try {
      const parsed = JSON.parse(rawOutput) as {
        reply?: unknown;
        actionKeys?: unknown;
      };
      if (typeof parsed.reply === 'string') {
        reply = parsed.reply.trim();
      }
      if (Array.isArray(parsed.actionKeys)) {
        actionKeys = parsed.actionKeys
          .filter((k): k is string => typeof k === 'string' && ALLOWED_ACTION_KEYS.has(k))
          .slice(0, 3);
      }
    } catch {
      reply = rawOutput;
    }

    if (!reply) {
      return res.status(502).json({
        ok: false,
        error: 'The AI support assistant returned an empty response. Please try again.',
      });
    }

    return res.status(200).json({
      ok: true,
      reply,
      actionKeys,
    });
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : 'Unknown error';
    console.error('[api/support-chat] Gemini error:', errMsg);

    if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(errMsg)) {
      return res.status(502).json({
        ok: false,
        error:
          'Unable to connect to the AI assistant (API key check needed in Settings > Secrets). You can reach our desk directly via phone or email below.',
      });
    }
    if (/RESOURCE_EXHAUSTED|429/i.test(errMsg)) {
      return res.status(429).json({
        ok: false,
        error:
          'The AI assistant is temporarily busy due to high traffic. Please try again shortly or contact our desk directly below.',
      });
    }

    return res.status(502).json({
      ok: false,
      error:
        'Unable to reach the AI support assistant right now. Please use the direct contact options below.',
    });
  }
}
