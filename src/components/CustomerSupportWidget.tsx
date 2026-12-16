import { useState, useRef, useEffect, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { COMPANY_INFO, SITE_ASSETS } from '../data/nileHorizonData';
import type { PageId } from './Header';

interface SupportAction {
  label: string;
  type: 'navigate' | 'quote' | 'tel' | 'mailto';
  value: string;
}

interface ChatMessage {
  id: string;
  sender: 'support' | 'user';
  text: string;
  time: string;
  actions?: SupportAction[];
}

interface CustomerSupportWidgetProps {
  onNavigate: (page: PageId) => void;
  onRequestQuote: () => void;
}

function getTimeLabel(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function buildInitialMessage(): ChatMessage {
  return {
    id: 'welcome',
    sender: 'support',
    text: 'Welcome to Nile Horizon General Trading PLC. Are you inquiring about EPC contracting, electromechanical works, or equipment procurement?',
    time: getTimeLabel(),
  };
}

function generateSupportReply(rawInput: string): {
  text: string;
  actions?: SupportAction[];
} {
  const q = rawInput.toLowerCase().trim();

  if (/^(hi|hey|hello|selam|salam|good morning|good afternoon|good evening)\b/.test(q)) {
    return {
      text: 'Hello! How can I help with your project today?',
    };
  }

  if (/(thank|thanks|thx|appreciate|bye|goodbye)/.test(q)) {
    return {
      text: `You're welcome! Feel free to reach out anytime at ${COMPANY_INFO.email} or call +251 913 421 883. We look forward to working with you.`,
    };
  }

  if (
    /\b(job|jobs|career|careers|vacancy|vacancies|apply|applying|application|cv|resume|intern|internship|recruit|recruitment|hiring)\b|work (for|with) your team/.test(
      q
    )
  ) {
    return {
      text: `If you're looking to speak with a Project Manager about an upcoming build, please use Request a Quote. If you're inquiring about career opportunities, please check our Vacancies page or send your CV to ${COMPANY_INFO.careersEmail}.`,
      actions: [
        { label: 'View Vacancies', type: 'navigate', value: 'vacancy' },
        { label: 'Request a Quote', type: 'quote', value: 'tenders' },
        { label: 'Email Careers', type: 'mailto', value: COMPANY_INFO.careersEmail },
      ],
    };
  }

  if (
    /\b(manager|human|agent|representative|person|someone|ceo|general manager|director|project lead)\b|speak (to|with)|talk (to|with)|connect me/.test(
      q
    )
  ) {
    return {
      text: 'You can reach our engineering and project management team directly through our Contact page, by phone (+251 91 380 0644 or +251 913 421 883), or by submitting your details via the Request a Quote form so a Project Manager can follow up.',
      actions: [
        { label: 'Contact Us', type: 'navigate', value: 'contact' },
        { label: 'Request a Quote', type: 'quote', value: 'tenders' },
        { label: 'Call Operations', type: 'tel', value: '+251913800644' },
      ],
    };
  }

  if (/(quote|price|pricing|cost|estimate|tender|bid|proposal|rfp|rfq|hire|callback)/.test(q)) {
    return {
      text: `We prepare fast, tailored proposals for both civil construction and electromechanical tenders. Share your project scope, location, and timeline through our Request an Engineering Consultation form, email ${COMPANY_INFO.tendersEmail}, or call our Tender & Bid Management Desk at +251 92 034 3596.`,
      actions: [
        { label: 'Request a Quote', type: 'quote', value: 'tenders' },
        { label: 'Email Tenders Desk', type: 'mailto', value: COMPANY_INFO.tendersEmail },
      ],
    };
  }

  if (/(phone|call|number|email|mail|contact|reach|desk|whatsapp|telegram)/.test(q)) {
    return {
      text: `You can reach our desks directly:\n• Tender & Bid Management Desk: ${COMPANY_INFO.tendersEmail} | +251 92 034 3596\n• Operations Desk: ${COMPANY_INFO.infoEmail} | +251 91 380 0644\n• Projects & Procurement Desk: ${COMPANY_INFO.procurementEmail} | +251 91 900 7225\n• Corporate & General: ${COMPANY_INFO.email} | +251 91 342 1883`,
      actions: [
        { label: 'Contact Us', type: 'navigate', value: 'contact' },
        { label: 'Call Tender Desk', type: 'tel', value: '+251920343596' },
        { label: 'Send Email', type: 'mailto', value: COMPANY_INFO.email },
      ],
    };
  }

  if (/(location|address|where|office|headquarter|hq|sheger|addis|city|map|direction)/.test(q)) {
    return {
      text: `Our corporate headquarters is located at ${COMPANY_INFO.headquarters}. We deliver projects across Addis Ababa, Sheger City, and throughout Ethiopia.`,
      actions: [{ label: 'Request Consultation', type: 'quote', value: 'tenders' }],
    };
  }

  if (/(grade|epc|licen|certif|qualif|register|contractor|turnkey)/.test(q)) {
    return {
      text: 'Nile Horizon General Trading PLC operates as a Grade 5 EPC Contractor — handling full turnkey Engineering, Procurement, and Construction for public utilities, commercial developments, and industrial clients across Ethiopia.',
      actions: [
        { label: 'View Projects', type: 'navigate', value: 'projects' },
        { label: 'About Us', type: 'navigate', value: 'about' },
      ],
    };
  }

  if (/(safety|iso|hse|quality|injury|standard|incident|vigilant)/.test(q)) {
    return {
      text: 'Safety is our core value under the Golden Triad (Safety, Quality & Productivity). Operations are managed in strict alignment with ISO 9001 quality and ISO 45001 occupational health & safety frameworks with daily pre-task hazard analysis (PTHA), Permit-to-Work (PTW) controls, and a zero-LTI site culture.',
      actions: [{ label: 'Safety & Quality', type: 'navigate', value: 'safety' }],
    };
  }

  if (/\bg\s*\+?\s*\d+\b|storey|story|high[- ]?rise|multi[- ]?storey|apartment|warehouse|factory|building/.test(q)) {
    const directPrefix =
      'Yes — as a licensed Grade 5 EPC & Building Contractor, Nile Horizon delivers multi-storey commercial, institutional, and industrial building projects from foundation and structural steelwork through full MEP and finishing.';
    return {
      text: `${directPrefix}\n\nOur Construction & Building capabilities include:\n• Reinforced Concrete & Multi-Storey Buildings\n• Structural Steelwork & Industrial Facilities\n• Site Access, Drainage & Civil Works\n• Integrated Electrical, HVAC & Fire Safety Works\n\nShare your drawings or BOQ with our Tender Desk for a tailored project review.`,
      actions: [
        { label: 'Request a Quote', type: 'quote', value: 'tenders' },
        { label: 'View Construction Projects', type: 'navigate', value: 'projects' },
      ],
    };
  }

  if (
    /(construction|civil|road|highway|bridge|culvert|steel|concrete|earthwork|asphalt|water|drainage|tower|telecom|mast)/.test(
      q
    )
  ) {
    const prefix = /\b(can you|do you|could you|will you|are you)\b/.test(q)
      ? 'Yes — within our Grade 5 EPC scope, our Construction Works division delivers:\n'
      : 'Our Construction Works division covers:\n';
    return {
      text: `${prefix}• Building & Commercial Construction\n• Road & Highway Construction\n• Bridge & Culvert Structures\n• Structural Steelwork & Industrial\n• Water, Drainage & Civil Works\n• Telecom Towers & Masts`,
      actions: [
        { label: 'View Construction Projects', type: 'navigate', value: 'projects' },
        { label: 'Request a Quote', type: 'quote', value: 'tenders' },
      ],
    };
  }

  if (
    /(electro|mechanical|em\b|power|electric|hv\b|mv\b|lv\b|high voltage|transmission|distribution|substation|transformer|solar|renewable|wind|street ?light|scada|automation|low[- ]current|hvac|ev\b|charg|switchgear|pole)/.test(
      q
    )
  ) {
    const prefix = /\b(can you|do you|could you|will you|are you)\b/.test(q)
      ? 'Yes — within our Grade 5 EPC scope, our Electromechanical Works division delivers:\n'
      : 'Our Electromechanical Works division covers:\n';
    return {
      text: `${prefix}• Grid Connections & HV/MV Lines\n• Substations & Critical Power Systems\n• Telecom Hybrid Solar & BESS\n• SCADA, Switchgear & Site Telemetry\n• Data Centre Cooling & Industrial HVAC\n• DC Fast-Charging & Fleet Energy Hubs`,
      actions: [
        { label: 'Explore Capabilities', type: 'navigate', value: 'capabilities' },
        { label: 'Request a Quote', type: 'quote', value: 'tenders' },
      ],
    };
  }

  if (/(project|portfolio|work|experience|delivered|past|sebeta|400kv|client)/.test(q)) {
    return {
      text: 'We deliver projects across all 9 Construction & Electromechanical disciplines — Commercial & Technical Facilities, Site Access & Civil Works, Telecom Towers & Passive Infrastructure, Grid Connections & HV/MV Lines, Substations & Critical Power Systems (including Sebeta 2), SCADA & Telemetry, Telecom Hybrid Solar & BESS, Data Centre Cooling & HVAC, and DC Fast-Charging Hubs.',
      actions: [{ label: 'View Our Projects', type: 'navigate', value: 'projects' }],
    };
  }

  if (/(hour|open|time|24\/7|emergency|dispatch|weekend)/.test(q)) {
    return {
      text: 'Our Procurement and Operations desks respond during business hours with a 24-hour target on tender inquiries. Call +251 91 380 0644 for operations or +251 91 900 7225 for procurement.',
      actions: [{ label: 'Call Operations', type: 'tel', value: '+251913800644' }],
    };
  }

  if (/\bhow are you\b|\bhow('s| is) it going\b/.test(q)) {
    return {
      text: 'Doing well, thank you for asking! How can our engineering and construction team assist you today?',
    };
  }

  const introMatch = rawInput
    .trim()
    .match(/\b(?:my name is|name's|i am|i'm|this is)\s+([a-zA-Z]{2,20})\b/i);
  if (introMatch) {
    const candidate = introMatch[1];
    const nonNameWords = new Set([
      'an',
      'the',
      'from',
      'here',
      'looking',
      'searching',
      'inquiring',
      'enquiring',
      'asking',
      'calling',
      'writing',
      'trying',
      'hoping',
      'planning',
      'interested',
      'fine',
      'good',
      'great',
      'okay',
      'ok',
      'well',
      'doing',
      'working',
      'building',
      'based',
      'located',
      'new',
    ]);
    const formattedName = !nonNameWords.has(candidate.toLowerCase())
      ? candidate.charAt(0).toUpperCase() + candidate.slice(1).toLowerCase()
      : null;

    return {
      text: formattedName
        ? `Nice to meet you, ${formattedName}! How can our engineering and construction team assist you today?`
        : 'Nice to meet you! How can our engineering and construction team assist you today?',
    };
  }

  return {
    text: `Thanks for your question! For specific project or technical details, our engineering desk can help you directly at ${COMPANY_INFO.email} or +251 913 421 883 — or send us a message through the Request an Engineering Consultation form.`,
    actions: [
      { label: 'Request Consultation', type: 'quote', value: 'tenders' },
      { label: 'Email Us', type: 'mailto', value: COMPANY_INFO.email },
      { label: 'Call Desk', type: 'tel', value: '+251913421883' },
    ],
  };
}

export function CustomerSupportWidget({
  onNavigate,
  onRequestQuote,
}: CustomerSupportWidgetProps) {
  const [open, setOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [buildInitialMessage()]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let scrollTimer: number | undefined;
    const checkFooterOverlap = () => {
      const formEl = document.getElementById('expedited-form');
      const atContactOrBelow = formEl
        ? formEl.getBoundingClientRect().top < window.innerHeight - 80
        : window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 400;
      setNearFooter(atContactOrBelow);
    };

    const onScroll = () => {
      setScrolling(true);
      checkFooterOverlap();
      if (scrollTimer) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => setScrolling(false), 1400);
    };

    checkFooterOverlap();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', checkFooterOverlap, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', checkFooterOverlap);
      if (scrollTimer) window.clearTimeout(scrollTimer);
    };
  }, []);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, typing, open]);

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: getTimeLabel(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      const reply = generateSupportReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `s-${Date.now()}`,
          sender: 'support',
          text: reply.text,
          time: getTimeLabel(),
          actions: reply.actions,
        },
      ]);
      setTyping(false);
    }, 320);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([buildInitialMessage()]);
    setTyping(false);
    setInput('');
  };

  const handleAction = (action: SupportAction) => {
    if (action.type === 'navigate') {
      onNavigate(action.value as PageId);
      setOpen(false);
    } else if (action.type === 'quote') {
      onRequestQuote();
      setOpen(false);
    }
  };

  return (
    <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-2.5 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end">
      {open && (
        <section
          aria-label="Customer Support Chat"
          className="mb-3.5 w-[calc(100vw-2.25rem)] max-w-[310px] sm:max-w-[330px] max-h-[54svh] sm:max-h-[58svh] flex flex-col rounded-xl overflow-hidden bg-asher-navy-deep border border-asher-gold/45 shadow-[0_20px_48px_rgba(3,10,20,0.78)]"
        >
          {/* Header */}
          <header className="shrink-0 flex items-center justify-between gap-2 px-3 py-2 bg-gradient-to-r from-[#d99a2e] to-[#c47f20] text-asher-navy-deep">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={SITE_ASSETS.logo}
                alt="Nile Horizon"
                className="h-7 w-7 rounded-full bg-asher-navy-deep p-0.5 object-contain shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-display text-xs font-extrabold leading-tight truncate">
                  Customer Support
                </h3>
                <p className="text-[10px] font-medium text-asher-navy-deep/85 truncate">
                  Nile Horizon General Trading PLC
                </p>
              </div>
            </div>
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart conversation"
                title="Restart chat"
                className="p-1 rounded-md hover:bg-asher-navy-deep/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close customer support chat"
                className="p-1 rounded-md hover:bg-asher-navy-deep/15 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3.5 pt-4 pb-3.5 scroll-pt-4 space-y-3 bg-asher-navy min-h-[140px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <span className="text-[9px] font-mono text-slate-400 mb-0.5 px-0.5">
                  {msg.sender === 'user' ? 'You' : 'Customer Support'} · {msg.time}
                </span>
                <div
                  className={`max-w-[90%] rounded-lg px-2.5 py-2 text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-asher-gold text-asher-navy-deep font-medium rounded-br-xs'
                      : 'bg-asher-card text-slate-100 border border-white/10 rounded-bl-xs'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                    {msg.actions.map((action) => {
                      if (action.type === 'tel') {
                        return (
                          <a
                            key={action.label}
                            href={`tel:${action.value}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold bg-asher-navy-deep border border-asher-gold/55 text-asher-gold hover:bg-asher-gold hover:text-asher-navy-deep transition-colors"
                          >
                            <Phone className="h-3 w-3" aria-hidden="true" />
                            <span>{action.label}</span>
                          </a>
                        );
                      }
                      if (action.type === 'mailto') {
                        return (
                          <a
                            key={action.label}
                            href={`mailto:${action.value}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold bg-asher-navy-deep border border-asher-gold/55 text-asher-gold hover:bg-asher-gold hover:text-asher-navy-deep transition-colors"
                          >
                            <Mail className="h-3 w-3" aria-hidden="true" />
                            <span>{action.label}</span>
                          </a>
                        );
                      }
                      return (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => handleAction(action)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold bg-asher-navy-deep border border-asher-gold/55 text-asher-gold hover:bg-asher-gold hover:text-asher-navy-deep transition-colors cursor-pointer"
                        >
                          <span>{action.label}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {typing && (
              <div className="flex items-start">
                <div className="bg-asher-card border border-white/10 rounded-xl rounded-bl-xs px-3.5 py-2 text-xs text-slate-300">
                  Typing...
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="shrink-0 flex items-center gap-1.5 p-2 bg-asher-navy-deep border-t border-white/10"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Type your support question"
              className="flex-1 min-w-0 bg-asher-card text-xs text-white placeholder:text-slate-400 rounded-md px-2.5 py-2 border border-white/10 focus:outline-none focus:border-asher-gold transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="h-8 w-8 rounded-md bg-asher-gold hover:bg-asher-gold-light text-asher-navy-deep inline-flex items-center justify-center transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Compact floating launcher — tucks neatly at corner and auto-hides while scrolling or near footer */}
      <button
        type="button"
        onClick={handleToggle}
        aria-label={open ? 'Close Customer Support chat' : 'Open Customer Support chat'}
        className={`relative h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-asher-gold hover:bg-asher-gold-light text-asher-navy-deep border-2 border-asher-navy-deep ring-1 ring-white/30 shadow-[0_8px_22px_rgba(2,8,18,0.65)] inline-flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
          !open && (scrolling || nearFooter)
            ? 'opacity-0 pointer-events-none translate-y-4 scale-90'
            : 'opacity-85 hover:opacity-100 translate-y-0 scale-100'
        }`}
      >
        {open ? (
          <X className="h-4 w-4 sm:h-4.5 sm:w-4.5" strokeWidth={2.4} aria-hidden="true" />
        ) : (
          <MessageCircle className="h-4 w-4 sm:h-4.5 sm:w-4.5" strokeWidth={2.2} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
