'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, Bot, Zap, BatteryCharging, MapPin, Calculator, PhoneCall, RefreshCw } from 'lucide-react';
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
  default: "Thank you for asking! Panther EV is India's premier electric mobility manufacturer, featuring our flagship Panther XL Plus with 140+ KM range, high-grade steel chassis, fast-charging lithium batteries, and 3-year comprehensive warranty. How else can I help your journey?",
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
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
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
    }, 700);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity"
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-line bg-gradient-to-r from-emerald-600 to-emerald-700 px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md shadow-inner">
                  <div className="relative w-8 h-8">
                    <Image
                      src="/ai/panther-bot.png"
                      alt="Panther AI Assistant"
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

              <button
                type="button"
                onClick={onClose}
                aria-label="Close assistant"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/90 hover:bg-white/20 transition-all active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {m.sender === 'bot' && (
                    <div className="relative flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 overflow-hidden mt-0.5">
                      <Image src="/ai/panther-bot.png" alt="Bot" fill className="object-contain p-0.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-sm ${
                      m.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-xs font-medium'
                        : 'bg-white text-ink rounded-tl-xs border border-slate-200/70 whitespace-pre-line'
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

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="border-t border-slate-200 bg-white p-3">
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

            {/* Input Bar */}
            <div className="border-t border-line bg-white p-3">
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

              {/* Direct human enquiry fallback */}
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted pt-2 border-t border-slate-100">
                <span>Need direct sales quotes?</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openQuickEnquiry();
                  }}
                  className="font-semibold text-emerald-700 hover:underline"
                >
                  Open Quick Enquiry →
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
