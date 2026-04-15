import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, MessageCircle, Waves } from "lucide-react";

interface Message {
  id: number;
  from: "bot" | "user";
  text: string;
}

const QA: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["price", "cost", "rate", "charges", "fees", "quote", "estimate"],
    answer:
      "Pool pricing depends on the type, size, and features you choose. We offer free site visits with a detailed quote — no obligation! Call us at +91 95525 26371 or click 'Get Free Site Visit' in the navbar.",
  },
  {
    keywords: ["how long", "time", "duration", "days", "weeks", "months", "construct"],
    answer:
      "A standard residential pool typically takes 45–90 days from design approval to handover, depending on size and complexity. Commercial projects may take longer.",
  },
  {
    keywords: ["warranty", "guarantee", "guarantee"],
    answer:
      "Crystal Pools offers structural warranty options on all projects. Our pools are built with RCC/Shotcrete construction and go through rigorous quality checks at every stage.",
  },
  {
    keywords: ["location", "branch", "office", "pune", "nashik", "goa", "where", "address"],
    answer:
      "Our head office is at Karve Nagar, Dhayari, Pune 411041. We have 9 branch offices across Maharashtra and beyond — including Nashik, Mumbai, Goa and more. Call +91 95525 26371 for the nearest branch.",
  },
  {
    keywords: ["service", "services", "what do you", "offer", "do you"],
    answer:
      "We offer: Turnkey pool construction, Filtration & equipment, Waterfall & fountain installations, Glass mosaic tiles, Pool maintenance, and import-grade accessories. Check the Services page for full details!",
  },
  {
    keywords: ["filtration", "filter", "water quality", "clean", "chemical"],
    answer:
      "We supply, install and maintain complete filtration systems — sand filters, UV disinfection, chemical dosing, variable-speed pumps, and smart controls. We carry all leading international brands.",
  },
  {
    keywords: ["tile", "tiles", "mosaic", "glass mosaic"],
    answer:
      "Crystal Pools is one of India's largest glass mosaic pool tile suppliers! We carry an enormous range of colors, patterns and sizes — for new builds and renovations alike.",
  },
  {
    keywords: ["infinity", "overflow", "rooftop", "fiberglass", "frp", "lap", "competition"],
    answer:
      "We build all pool types: Infinity/Overflow, Residential, Commercial, FRP/Fiberglass, Lap, Competition (FINA standard), and Rooftop pools. Every design is custom.",
  },
  {
    keywords: ["maintenance", "cleaning", "service", "amc"],
    answer:
      "Yes! We offer Annual Maintenance Contracts (AMC), regular cleaning, water balancing, equipment servicing, and 24/7 emergency support for all our clients.",
  },
  {
    keywords: ["contact", "phone", "number", "call", "email", "reach"],
    answer:
      "📞 +91 95525 26371 / +91 99220 56371\n📍 Karve Nagar, Dhayari, Pune 411041\nYou can also fill our Contact form or chat on WhatsApp using the green button.",
  },
  {
    keywords: ["about", "company", "founded", "history", "experience", "years"],
    answer:
      "Crystal Swimming Pools was founded in 1992 by Nilesh Shukla — a Civil Engineer with 25+ years of expertise. We've built 2000+ pools across India with 9 branch offices and a team of 100+ professionals.",
  },
  {
    keywords: ["waterfall", "fountain", "water feature", "jets", "deck jet"],
    answer:
      "We design and install stunning water features — natural rock waterfalls, sheer descents, laminor deck jets, illuminated commercial fountains, and fully recirculating systems.",
  },
  {
    keywords: ["hi", "hello", "hey", "hii", "helo", "namaste", "good morning", "good evening"],
    answer:
      "Hello! 👋 Welcome to Crystal Pools. I'm here to help with any questions about our swimming pools, services, pricing or branches. What can I help you with today?",
  },
  {
    keywords: ["thank", "thanks", "thankyou", "great", "awesome", "perfect"],
    answer:
      "You're welcome! 😊 Feel free to ask anything else, or reach out at +91 95525 26371 anytime.",
  },
  {
    keywords: ["bye", "goodbye", "see you", "cya"],
    answer:
      "Thanks for chatting with us! Have a wonderful day. Feel free to come back anytime. 🌊",
  },
];

const QUICK_REPLIES = [
  "What's the cost?",
  "How long does it take?",
  "Services you offer",
  "Contact details",
  "Warranty info",
];

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const qa of QA) {
    if (qa.keywords.some((k) => lower.includes(k))) {
      return qa.answer;
    }
  }
  return "That's a great question! For the most accurate answer, please call us at +91 95525 26371 or send a message on WhatsApp and our team will get back to you promptly.";
}

let msgId = 0;
const uid = () => ++msgId;

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: uid(),
      from: "bot",
      text: "Hi there! 👋 I'm Crystal, your pool assistant. Ask me anything about our pools, services, pricing or location!",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: uid(), from: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: uid(), from: "bot", text: getBotResponse(text) },
      ]);
    }, 900);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") send(input);
  };

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="chatbot-window fixed z-[1001] flex flex-col"
            style={{
              background: "rgba(6,15,34,0.97)",
              border: "1px solid rgba(0,207,255,0.22)",
              borderRadius: 20,
              boxShadow: "0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,207,255,0.08)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Responsive positioning: full-width on mobile, fixed card on sm+ */}
            <style>{`
              .chatbot-window {
                left: 12px;
                right: 12px;
                bottom: 88px;
                max-height: calc(100dvh - 130px);
              }
              @media (min-width: 640px) {
                .chatbot-window {
                  left: 20px;
                  right: auto;
                  width: 300px;
                  bottom: 96px;
                  max-height: 440px;
                }
              }
            `}</style>
            <div className="flex flex-col flex-1 overflow-hidden rounded-[20px]" style={{ maxHeight: "inherit" }}>
            {/* Header */}
            <div
              className="flex items-center gap-3 px-4 py-3 border-b shrink-0"
              style={{ borderColor: "rgba(0,207,255,0.15)" }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg,#00CFFF,#0099CC)", boxShadow: "0 0 14px rgba(0,207,255,0.45)" }}
              >
                <Waves className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm font-bold" style={{ fontFamily: "'Syne',sans-serif" }}>
                  Crystal Assistant
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="text-white/45 text-xs">Online · Crystal Pools</span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ scrollbarWidth: "none" }}>
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className="max-w-[85%] px-3.5 py-2.5 text-sm leading-relaxed"
                    style={{
                      borderRadius: m.from === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      background:
                        m.from === "user"
                          ? "linear-gradient(135deg,#00CFFF,#0099CC)"
                          : "rgba(255,255,255,0.07)",
                      color: m.from === "user" ? "#06101f" : "rgba(255,255,255,0.88)",
                      fontWeight: m.from === "user" ? 600 : 400,
                      border: m.from === "bot" ? "1px solid rgba(255,255,255,0.09)" : "none",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start">
                  <div
                    className="px-4 py-3 flex items-center gap-1"
                    style={{
                      borderRadius: "16px 16px 16px 4px",
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.09)",
                    }}
                  >
                    {[0, 0.2, 0.4].map((delay, i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-[#00CFFF]"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && !typing && (
              <div className="px-3 pb-2 flex gap-1.5 flex-wrap shrink-0">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="text-[11px] px-3 py-1.5 rounded-full border transition-colors text-[#00CFFF] hover:bg-[#00CFFF]/10"
                    style={{ borderColor: "rgba(0,207,255,0.3)" }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div
              className="flex items-center gap-2 px-3 py-2.5 border-t shrink-0"
              style={{ borderColor: "rgba(0,207,255,0.12)" }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Type a message…"
                className="flex-1 bg-transparent text-sm text-white placeholder-white/30 outline-none"
              />
              <motion.button
                whileTap={{ scale: 0.88 }}
                onClick={() => send(input)}
                disabled={!input.trim()}
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 disabled:opacity-30 transition-opacity"
                style={{ background: "linear-gradient(135deg,#00CFFF,#0099CC)" }}
              >
                <Send className="w-3.5 h-3.5 text-white" />
              </motion.button>
            </div>
            </div>{/* end chatbot-window */}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 220 }}
        className="fixed bottom-8 left-5 z-[1001] w-14 h-14 rounded-full flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg,#00CFFF,#0099CC)",
          boxShadow: "0 4px 30px rgba(0,207,255,0.45)",
        }}
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
              <X className="w-5 h-5 text-white" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
              <MessageCircle className="w-5 h-5 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring — always mounted, fades away when chat is open */}
        <motion.span
          className="absolute inset-0 rounded-full pointer-events-none"
          animate={
            open
              ? { scale: 1, opacity: 0 }
              : {
                  scale: [1, 1.55, 1.55],
                  opacity: [0.55, 0, 0],
                }
          }
          transition={
            open
              ? { duration: 0.2 }
              : { duration: 1.6, ease: "easeOut", repeat: Infinity, repeatDelay: 0.6 }
          }
          style={{ background: "rgba(0,207,255,0.38)", borderRadius: "50%" }}
        />
      </motion.button>
    </>
  );
}
