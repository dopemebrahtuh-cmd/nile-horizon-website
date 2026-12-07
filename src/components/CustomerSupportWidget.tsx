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

const QUICK_TOPICS = [
  'Construction Works',
  'Electromechanical Works',
  'Request a Quote',
  'Phone & Email',
  'Office Location',
  'Grade 5 EPC',
];

function getTimeLabel(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function buildInitialMessage(): ChatMessage {
  return {
    id: 'welcome',
    sender: 'support',
    text: 'Welcome to Nile Horizon General Trading PLC! If you need help, simply type your question below or tap a topic — we are ready to assist you.',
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
      text: 'Hello! Thank you for contacting Nile Horizon General Trading PLC. You can ask me about our Construction Works, Electromechanical Works, delivered projects, Grade 5 EPC qualifications, quotes, or contact details.',
    };
  }

  if (/(thank|thanks|thx|appreciate|bye|goodbye)/.test(q)) {
    return {
      text: `You're welcome! Feel free to reach out anytime at ${COMPANY_INFO.email} or call +251 913 421 883. We look forward to working with you.`,
    };
  }

  if (/(quote|price|pricing|cost|estimate|tender|bid|proposal|rfp|rfq|hire|callback)/.test(q)) {
    return {
      text: `We prepare fast, tailored proposals for both civil construction and electromechanical tenders. Share your project scope, location, and timeline through our Request a Callback form, email ${COMPANY_INFO.email}, or call our Procurement Desk at +251 913 421 883.`,
      actions: [
        { label: 'Request a Quote', type: 'quote', value: 'tenders' },
        { label: 'Email Us', type: 'mailto', value: COMPANY_INFO.email },
      ],
    };
  }

  if (/(phone|call|number|email|mail|contact|reach|desk|whatsapp|telegram)/.test(q)) {
    return {
      text: `You can reach our team directly:\n• Procurement Desk: +251 913 421 883\n• Operations Desk: +251 913 800 644\n• Projects Desk: +251 713 421 883\n• Email: ${COMPANY_INFO.email}`,
      actions: [
        { label: 'Call Procurement', type: 'tel', value: '+251913421883' },
        { label: 'Send Email', type: 'mailto', value: COMPANY_INFO.email },
      ],
    };
  }

  if (/(location|address|where|office|headquarter|hq|sheger|addis|city|map|direction)/.test(q)) {
    return {
      text: `Our corporate headquarters is located at ${COMPANY_INFO.headquarters}. We deliver projects across Addis Ababa, Sheger City, and throughout Ethiopia.`,
      actions: [{ label: 'Request a Callback', type: 'quote', value: 'tenders' }],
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
      text: 'Safety is our core value under the Golden Triad (Safety, Quality & Productivity). We operate ISO 9001 & ISO 45001 aligned procedures with a 52% lower incident rate than the industry average and a zero lost-time injury target.',
      actions: [{ label: 'Safety & Quality', type: 'navigate', value: 'safety' }],
    };
  }

  if (
    /(construction|civil|building|road|highway|bridge|culvert|steel|concrete|earthwork|asphalt|water|drainage|tower|telecom|mast)/.test(
      q
    )
  ) {
    return {
      text: 'Our Construction Works division covers:\n• Building & Commercial Construction\n• Road & Highway Construction\n• Bridge & Culvert Structures\n• Structural Steelwork & Industrial\n• Water, Drainage & Civil Works\n• Telecom Towers & Masts',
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
    return {
      text: 'Our Electromechanical Works division covers:\n• High-Voltage & MV/LV Transmission Lines\n• Substations & Power Transformers (up to 400kV)\n• Solar & Renewable Energy Grid Tie\n• Street Lighting & Distribution\n• Automation, Low-Current & SCADA\n• EV Charging & Commercial HVAC Plant',
      actions: [
        { label: 'Explore Capabilities', type: 'navigate', value: 'capabilities' },
        { label: 'Request a Quote', type: 'quote', value: 'tenders' },
      ],
    };
  }

  if (/(project|portfolio|work|experience|delivered|past|sebeta|400kv|client)/.test(q)) {
    return {
      text: 'We have delivered numerous projects across all construction and electromechanical categories — starting with Construction & Steelwork, Road & Civil Works, and Telecom Towers, followed by HV Transmission, Substations (including Sebeta 2), Automation, Renewable Energy, HVAC, and EV Charging.',
      actions: [{ label: 'View Our Projects', type: 'navigate', value: 'projects' }],
    };
  }

  if (/(hour|open|time|24\/7|emergency|dispatch|weekend)/.test(q)) {
    return {
      text: 'Our Operations & Emergency Dispatch desk supports clients 24/7. Call +251 913 800 644 for operations or +251 913 421 883 for procurement and tender inquiries.',
      actions: [{ label: 'Call Operations', type: 'tel', value: '+251913800644' }],
    };
  }

  return {
    text: `Thanks for your question! For specific project or technical details, our engineering desk can help you directly at ${COMPANY_INFO.email} or +251 913 421 883 — or send us a message through the Request a Callback form.`,
    actions: [
      { label: 'Request a Callback', type: 'quote', value: 'tenders' },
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
  const [hasUnread, setHasUnread] = useState(true);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [buildInitialMessage()]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, typing, open]);

  const handleToggle = () => {
    setOpen((prev) => !prev);
    setHasUnread(false);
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
    <div className="fixed bottom-5 right-4 sm:right-6 z-50 flex flex-col items-end">
      {open && (
        <section
          aria-label="Customer Support Chat"
          className="mb-3 w-[calc(100vw-2rem)] max-w-[370px] max-h-[76svh] flex flex-col rounded-2xl overflow-hidden bg-asher-navy-deep border border-asher-gold/40 shadow-[0_24px_60px_rgba(3,10,20,0.75)]"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-3 px-4 py-3.5 bg-gradient-to-r from-[#d99a2e] to-[#c47f20] text-asher-navy-deep">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={SITE_ASSETS.logo}
                alt="Nile Horizon"
                className="h-9 w-9 rounded-full bg-asher-navy-deep p-1 object-contain shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-display text-sm font-extrabold leading-tight truncate">
                  Customer Support
                </h3>
                <p className="text-[11px] font-medium text-asher-navy-deep/85 truncate">
                  Nile Horizon General Trading PLC
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart conversation"
                title="Restart chat"
                className="p-1.5 rounded-md hover:bg-asher-navy-deep/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close customer support chat"
                className="p-1.5 rounded-md hover:bg-asher-navy-deep/15 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-asher-navy">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <span className="text-[10px] font-mono text-slate-400 mb-1 px-1">
                  {msg.sender === 'user' ? 'You' : 'Customer Support'} · {msg.time}
                </span>
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-line ${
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

            {/* Quick topic buttons */}
            {messages.length <= 2 && !typing && (
              <div className="pt-1">
                <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2 px-0.5">
                  Quick topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => sendMessage(topic)}
                      className="px-2.5 py-1.5 rounded-md text-xs font-medium text-white bg-asher-card hover:bg-asher-card-hover border border-asher-gold/35 hover:border-asher-gold transition-colors cursor-pointer"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 p-2.5 bg-asher-navy-deep border-t border-white/10"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              aria-label="Type your support question"
              className="flex-1 bg-asher-card text-sm text-white placeholder:text-slate-400 rounded-lg px-3.5 py-2.5 border border-white/10 focus:outline-none focus:border-asher-gold transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="h-10 w-10 rounded-lg bg-asher-gold hover:bg-asher-gold-light text-asher-navy-deep inline-flex items-center justify-center transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating launcher button */}
      <button
        type="button"
        onClick={handleToggle}
        aria-label={open ? 'Close Customer Support chat' : 'Open Customer Support chat'}
        className="relative h-14 w-14 rounded-full bg-asher-gold hover:bg-asher-gold-light text-asher-navy-deep shadow-[0_12px_28px_rgba(3,10,20,0.6)] inline-flex items-center justify-center transition-transform hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
      >
        {open ? (
          <X className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" strokeWidth={2.3} aria-hidden="true" />
        )}
        {!open && hasUnread && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-rose-500 text-white text-[11px] font-bold inline-flex items-center justify-center ring-2 ring-asher-navy"
          >
            1
          </span>
        )}
      </button>
    </div>
  );
}
