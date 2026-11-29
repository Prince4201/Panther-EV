'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Zap, BatteryCharging, MapPin, Calculator, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { useQuickEnquiry } from '@/components/enquiry/QuickEnquiryProvider';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

const PRESET_QUESTIONS = [
  { icon: Zap, label: 'Panther XL Plus Specs & Range', query: 'What are the specifications and range of Panther XL Plus?' },
  { icon: BatteryCharging, label: 'Battery & Charging Time', query: 'What type of battery is used and how long does it take to charge?' },
  { icon: Calculator, label: 'Subsidies & EMI Options', query: 'What government subsidies and financing options are available?' },
  { icon: MapPin, label: 'Book a Test Drive / Find Dealer', query: 'How can I find the nearest dealership or book a test drive?' },
];

const BOT_KNOWLEDGE: Record<string, string> = {
  default: "Thank you for asking! Panther EV is India's premier electric mobility manufacturer, featuring our flagship Panther XL Plus with 140+ KM range, high-grade steel chassis, fast-charging lithium batteries, and 3-year comprehensive warranty. How else can I assist your journey?",
  specs: "⚡ **Panther XL Plus Highlights:**\n• **Range:** 140+ KM on a single charge\n• **Motor:** High-torque 1200W BLDC motor\n• **Capacity:** Driver + 4 Passengers + Luggage\n• **Chassis:** Robotic-welded heavy-gauge steel\n• **Brakes:** Front disc with regenerative braking\n• **Warranty:** 3 Years standard coverage",
  battery: "🔋 **Battery & Charging:**\n• Advanced Lithium-ion (LFP) chemistry for Indian road temperatures\n• **Fast Charging:** 0 to 80% in just 2.5 - 3 hours\n• **Normal Charging:** Full overnight top-up in 4.5 hours on standard 16A wall socket\n• Ultra-durable 2000+ lifecycle rating with smart BMS protection.",
  subsidies: "💰 **Financing & Incentives:**\n• Up to ₹25,000 state EV subsidy available across eligible states\n• Low down-payment schemes starting from 10%\n• Partnered with major NBFCs & national banks with flexible daily/monthly EMI options\n• Zero road tax in major EV-supportive states.",
  dealer: "📍 **Dealership & Test Drives:**\n• Authorized service and sales outlets across 15+ states\n• You can book a free test drive right here on our website\n• Click 'Find Dealer' or tap 'Quick Enquiry' below to connect directly with your regional representative!",
};

export function PantherAIDrawer({ isOpen, onClose }: Props) {
  const { open: openQuickEnquiry } = useQuickEnquiry();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: "Namaste! 🙏 I'm your Panther EV intelligent assistant. How can I help you explore our electric vehicles, pricing, or dealerships today?",
      time: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesBoxRef = useRef<HTMLDivElement>(null);

  // Close on Escape key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock page scrolling while drawer is active
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  // Scroll ONLY the internal chat container (never the browser window)
  useEffect(() => {
    if (messagesBoxRef.current) {
      messagesBoxRef.current.scrollTop = messagesBoxRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = useCallback((textToSend?: string) => {
    const q = (textToSend || input).trim();
    if (!q) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: q,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = BOT_KNOWLEDGE.default;
      const lower = q.toLowerCase();
      if (lower.includes('spec') || lower.includes('xl') || lower.includes('range') || lower.includes('speed')) {
        reply = BOT_KNOWLEDGE.specs;
      } else if (lower.includes('battery') || lower.includes('charge') || lower.includes('charging')) {
        reply = BOT_KNOWLEDGE.battery;
      } else if (lower.includes('subsidy') || lower.includes('emi') || lower.includes('finance') || lower.includes('price') || lower.includes('cost')) {
        reply = BOT_KNOWLEDGE.subsidies;
      } else if (lower.includes('dealer') || lower.includes('test') || lower.includes('drive') || lower.includes('showroom')) {
        reply = BOT_KNOWLEDGE.dealer;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 600);
  }, [input]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] overflow-hidden">
          {/* Backdrop with click-to-close */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
          />

          {/* Floating Back Button on Backdrop (Desktop) */}
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            onClick={onClose}
            className="absolute top-5 left-5 z-[85] hidden md:flex items-center gap-2 rounded-full bg-black/75 hover:bg-black/90 text-white px-4 py-2 text-xs font-bold tracking-wide shadow-xl border border-white/20 transition-all active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to website</span>
          </motion.button>

          {/* Slide-over Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            role="dialog"
            aria-modal="true"
            aria-label="Panther AI Assistant"
            className="absolute inset-y-0 right-0 z-[82] flex w-full max-w-md flex-col bg-white shadow-2xl h-full max-h-[100dvh]"
          >
            {/* Sticky Permanent Header - NEVER scrolls out of view */}
            <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-gradient-to-r from-emerald-600 to-emerald-700 px-5 py-3.5 text-white shadow-md shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md shadow-inner">
                  <div className="relative w-8 h-8">
                    <Image
                      src="/ai/panther-bot.png"
                      alt="Panther AI"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-300" />
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-base font-bold tracking-tight">Panther AI Assistant</h3>
                    <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  </div>
                  <p className="text-[11px] text-emerald-100 font-medium">Online • 24/7 Smart EV Guide</p>
                </div>
              </div>

              {/* Prominent High-Contrast Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close assistant"
                className="flex items-center gap-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 text-xs font-bold shadow transition-all active:scale-95"
              >
                <X className="h-4 w-4 stroke-[2.5]" />
                <span>Close</span>
              </button>
            </div>

            {/* Conversation Messages Box */}
            <div
              ref={messagesBoxRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 overscroll-contain"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {m.sender === 'bot' && (
                    <div className="relative flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 overflow-hidden mt-0.5 shadow-xs">
                      <Image src="/ai/panther-bot.png" alt="Bot" fill className="object-contain p-0.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-xs ${
                      m.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-xs font-medium'
                        : 'bg-white text-ink rounded-tl-xs border border-slate-200/80 whitespace-pre-line'
                    }`}
                  >
                    {m.text}
                    <div
                      className={`mt-1 text-[9px] text-right ${
                        m.sender === 'user' ? 'text-emerald-200' : 'text-muted'
                      }`}
                    >
                      {m.time}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-muted text-xs pl-9">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.3s]" />
                  </div>
                  <span className="text-[10px]">Panther AI is typing...</span>
                </div>
              )}
            </div>

            {/* Suggested Prompt Chips */}
            <div className="border-t border-slate-200 bg-white p-3 shrink-0">
              <p className="text-[10px] font-semibold text-muted uppercase tracking-wider mb-2">Frequently Asked:</p>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_QUESTIONS.map((q, i) => {
                  const Icon = q.icon;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSend(q.query)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50/70 px-2.5 py-1 text-[11px] font-medium text-emerald-900 transition-all hover:bg-emerald-100 hover:border-emerald-300 active:scale-95 text-left"
                    >
                      <Icon className="h-3 w-3 text-emerald-600 flex-shrink-0" />
                      <span>{q.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input Bar & Bottom Navigation */}
            <div className="border-t border-line bg-white p-3 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about Panther EV..."
                  className="flex-1 rounded-full border border-line bg-slate-50 px-4 py-2.5 text-xs text-ink placeholder:text-muted focus:border-emerald-500 focus:bg-white focus:outline-none transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send query"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md transition-all hover:bg-emerald-700 disabled:opacity-40 disabled:hover:bg-emerald-600 active:scale-95"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>

              {/* Bottom return & direct enquiry controls */}
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex items-center gap-1 font-semibold text-slate-500 hover:text-ink transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to website</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openQuickEnquiry();
                  }}
                  className="font-semibold text-emerald-700 hover:underline"
                >
                  Quick Enquiry Form →
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
