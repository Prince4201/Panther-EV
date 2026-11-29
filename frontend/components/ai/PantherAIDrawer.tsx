'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Zap,
  BatteryCharging,
  Calculator,
  ArrowLeft,
  Wrench,
  Building2,
  PhoneCall,
  MessageCircle,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  Truck,
  ExternalLink,
} from 'lucide-react';
import Image from 'next/image';
import { useQuickEnquiry } from '@/components/enquiry/QuickEnquiryProvider';
import { site } from '@/data/site';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatOption {
  id: string;
  label: string;
  icon?: any;
  action?: 'step' | 'quick_enquiry' | 'whatsapp' | 'call' | 'navigate';
  url?: string;
}

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
  options?: ChatOption[];
}

/** Formats message text: handles **bold** text and line breaks cleanly */
function FormattedMessage({ text, isUser }: { text: string; isUser: boolean }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1">
      {lines.map((line, lIdx) => {
        if (!line.trim()) return <div key={lIdx} className="h-1.5" />;
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={lIdx} className="leading-relaxed">
            {parts.map((part, pIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={pIdx} className={isUser ? 'font-bold text-white' : 'font-bold text-ink'}>
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return part;
            })}
          </p>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DECISION TREE STEPS & KNOWLEDGE (PANTHER THEME)
// ─────────────────────────────────────────────────────────────────────────────

const MAIN_MENU_OPTIONS: ChatOption[] = [
  { id: 'cat_vehicles', label: '🚗 Explore Vehicles, Specs & Range', icon: Zap },
  { id: 'cat_service', label: '🔧 Service, Repairs & Maintenance', icon: Wrench },
  { id: 'cat_dealership', label: '🏪 Dealership & Business Partnership', icon: Building2 },
  { id: 'cat_finance', label: '💳 Loans, EMI & Government Subsidies', icon: Calculator },
  { id: 'cat_contact', label: '📞 Speak with Team / Schedule a Call', icon: PhoneCall },
];

const BOT_TREE: Record<string, { reply: string; options: ChatOption[] }> = {
  // ── MAIN MENU ──
  main_menu: {
    reply: "Welcome to Panther EV Customer Support! 🙏\n\nHow can we help power your journey today? Please select an issue or topic below:",
    options: MAIN_MENU_OPTIONS,
  },

  // ── 1. VEHICLES CATEGORY ──
  cat_vehicles: {
    reply: "Which Panther EV model or specification would you like to explore?",
    options: [
      { id: 'veh_xl_plus', label: '⚡ Panther XL Plus (Flagship Passenger)', icon: Zap },
      { id: 'veh_cargo', label: '🚚 Panther Cargo / Commercial Loader', icon: Truck },
      { id: 'veh_battery', label: '🔋 Battery Life, Range & Charging Time', icon: BatteryCharging },
      { id: 'veh_price', label: '💰 On-Road Price & Quotation', icon: Calculator },
      { id: 'cat_contact', label: '📞 Schedule a Call with Vehicle Specialist', icon: PhoneCall },
      { id: 'main_menu', label: '🔙 Back to Main Menu', icon: ArrowLeft },
    ],
  },
  veh_xl_plus: {
    reply: "⚡ **Panther XL Plus (Flagship Electric Rickshaw):**\n\n• **Certified Range:** 140+ KM on a single charge\n• **Motor:** High-torque 1200W heavy-duty BLDC\n• **Seating:** Driver + 4 Passengers + Large Luggage Boot\n• **Chassis:** Robotic-welded heavy-gauge steel for extreme Indian road durability\n• **Brakes:** Front disc brake with regenerative electronic braking\n• **Warranty:** 3 Years standard comprehensive warranty.\n\nWould you like to test drive or receive a formal quotation?",
    options: [
      { id: 'action_test_drive', label: '📋 Book Free Test Drive', icon: CheckCircle2, action: 'quick_enquiry' },
      { id: 'action_whatsapp_quote', label: '💬 Request Quotation on WhatsApp', icon: MessageCircle, action: 'whatsapp' },
      { id: 'cat_vehicles', label: '🔙 Check Another Model', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  veh_cargo: {
    reply: "🚚 **Panther Cargo Loader E-Rickshaw:**\n\n• **Payload Capacity:** Up to 500 KG heavy freight\n• **Cargo Deck:** High-strength reinforced ribbed steel bed\n• **Operating Cost:** Under 50 paise per KM (over 80% cheaper than diesel/CNG)\n• **Suspension:** Heavy-duty leaf spring rear suspension\n• **Battery Options:** Available with Lead-Acid or Lithium-Ion LFP pack.\n\nIdeal for parcel logistics, FMCG distributors, and local transport businesses.",
    options: [
      { id: 'action_quote_cargo', label: '📋 Request Fleet / Bulk Quotation', icon: Calculator, action: 'quick_enquiry' },
      { id: 'action_whatsapp_quote', label: '💬 Discuss Cargo on WhatsApp', icon: MessageCircle, action: 'whatsapp' },
      { id: 'cat_vehicles', label: '🔙 Check Another Model', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  veh_battery: {
    reply: "🔋 **Panther EV Battery & Charging Guide:**\n\n• **Chemistry:** Advanced Lithium-Iron-Phosphate (LFP) optimized for hot Indian summers\n• **Fast Charging:** 0 to 80% charge in just 2.5 – 3 hours\n• **Home Charging:** Plugs into standard 16A 3-pin wall socket (zero special charging station needed)\n• **Lifecycle:** 2,000+ charge cycles (5+ years of daily commercial running)\n• **Smart BMS:** Real-time over-voltage, temperature, and short-circuit protection.",
    options: [
      { id: 'action_test_drive', label: '📋 Experience It: Book Free Test Drive', icon: CheckCircle2, action: 'quick_enquiry' },
      { id: 'cat_vehicles', label: '🔙 Back to Vehicles', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  veh_price: {
    reply: "💰 **Pricing & Quotations:**\n\nPrices vary based on battery type (Lithium-Ion vs Lead-Acid) and state subsidy deductions.\n\n• **Ex-Showroom Starting:** From ₹1,45,000*\n• **Subsidies Available:** Up to ₹25,000 direct deduction in eligible states\n• **Down Payment:** Starting from just 10% to 15%\n\nWould you like our regional sales manager to send you the exact on-road price for your city?",
    options: [
      { id: 'action_get_quote', label: '📋 Get Exact Price for My City', icon: Calculator, action: 'quick_enquiry' },
      { id: 'action_whatsapp_quote', label: '💬 Chat on WhatsApp for Price', icon: MessageCircle, action: 'whatsapp' },
      { id: 'cat_vehicles', label: '🔙 Back to Vehicles', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },

  // ── 2. SERVICE & REPAIRS ──
  cat_service: {
    reply: "🔧 **Panther Service & Support:**\n\nWhat kind of assistance do you need with your Panther vehicle?",
    options: [
      { id: 'srv_maintenance', label: '🛠️ Book Periodic Maintenance / Service', icon: Wrench },
      { id: 'srv_battery_issue', label: '🔋 Battery Issue / Low Mileage Troubleshooting', icon: BatteryCharging },
      { id: 'srv_spares', label: '⚙️ Order Genuine Spare Parts / Accessories', icon: HelpCircle },
      { id: 'srv_emergency', label: '🚨 Roadside Breakdown Emergency', icon: PhoneCall },
      { id: 'main_menu', label: '🔙 Back to Main Menu', icon: ArrowLeft },
    ],
  },
  srv_maintenance: {
    reply: "🛠️ **Service Booking:**\n\nPanther vehicles feature extended 5,000 KM service intervals. We provide:\n• Complete brake & suspension check\n• Motor & controller diagnostic scan\n• Battery cell balancing & BMS health report\n• Grease & hub overhaul\n\nYou can book a verified service slot right now:",
    options: [
      { id: 'action_book_service_online', label: '📅 Open Online Service Booking Page', icon: ExternalLink, action: 'navigate', url: '/services/book' },
      { id: 'action_call_service', label: '📞 Call Service Helpline Now', icon: PhoneCall, action: 'call' },
      { id: 'cat_service', label: '🔙 Back to Service Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  srv_battery_issue: {
    reply: "🔋 **Battery Diagnostic Steps:**\n\n1. **Check Charger LED:** Solid Green = Charged, Blinking Red = BMS Protection or low input voltage.\n2. **Socket Verification:** Ensure your 16A socket has proper earth grounding.\n3. **Low Mileage:** Check tyre pressure (recommended 32-35 PSI). Under-inflated tyres reduce range by up to 25%.\n\nIf the battery still delivers under 80 KM, we provide free warranty battery testing at your nearest service center.",
    options: [
      { id: 'action_book_battery_check', label: '📅 Book Service Center Battery Diagnostic', icon: ExternalLink, action: 'navigate', url: '/services/book' },
      { id: 'action_call_service', label: '📞 Talk to Battery Engineer', icon: PhoneCall, action: 'call' },
      { id: 'cat_service', label: '🔙 Back to Service Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  srv_spares: {
    reply: "⚙️ **Genuine Panther Spare Parts:**\n\nWe maintain 100% stock of OEM parts:\n• BLDC motors, speed controllers & wiring harnesses\n• Heavy-duty shockers, axles & steering columns\n• High-durability commercial EV tyres & alloy rims\n• Windshields, mirrors & high-grade LED headlights\n\nAll genuine parts carry a manufacturer warranty.",
    options: [
      { id: 'action_order_spares', label: '📋 Request Spare Parts Price & Delivery', icon: CheckCircle2, action: 'quick_enquiry' },
      { id: 'action_whatsapp_quote', label: '💬 Send Part Photo on WhatsApp', icon: MessageCircle, action: 'whatsapp' },
      { id: 'cat_service', label: '🔙 Back to Service Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  srv_emergency: {
    reply: "🚨 **Emergency Roadside Assistance:**\n\nIf your vehicle is stranded or experiencing an electrical issue:\n\n• **Direct Emergency Line:** +91 7599117599\n• **WhatsApp Live Location:** Send your GPS pin for immediate mechanic dispatch\n\nPlease tap below to connect immediately:",
    options: [
      { id: 'action_call_now', label: '📞 Dial +91 7599117599 Immediately', icon: PhoneCall, action: 'call' },
      { id: 'action_whatsapp_sos', label: '💬 Send SOS via WhatsApp', icon: MessageCircle, action: 'whatsapp' },
      { id: 'cat_service', label: '🔙 Back to Service Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },

  // ── 3. DEALERSHIP & BUSINESS ──
  cat_dealership: {
    reply: "🏪 **Panther Dealership Network:**\n\nPanther EV is one of India's fastest-growing electric mobility brands with 80,000+ satisfied customers. How would you like to partner with us?",
    options: [
      { id: 'dlr_new', label: '🏢 Apply for New Panther Dealership', icon: Building2 },
      { id: 'dlr_fleet', label: '📦 Bulk Commercial Fleet Orders (5+ units)', icon: Truck },
      { id: 'dlr_roi', label: '📊 Investment, Margins & Dealer ROI', icon: Calculator },
      { id: 'cat_contact', label: '📞 Speak with Head of Business Development', icon: PhoneCall },
      { id: 'main_menu', label: '🔙 Back to Main Menu', icon: ArrowLeft },
    ],
  },
  dlr_new: {
    reply: "🏢 **Dealership Opportunity:**\n\n• **Showroom Requirement:** 800 – 1,500 sq.ft prime location\n• **Initial Capital:** ₹15L – ₹25L (includes inventory, workshop tools & branding)\n• **Panther Support:** 100% showroom branding setup, technician certification, CRM portal, and aggressive local marketing support\n• **Territory Rights:** Exclusive pin-code territory protection.",
    options: [
      { id: 'action_dlr_form', label: '📝 Fill Dealership Application Form', icon: ExternalLink, action: 'navigate', url: '/dealership' },
      { id: 'action_call_now', label: '📞 Speak with Dealership Manager', icon: PhoneCall, action: 'call' },
      { id: 'cat_dealership', label: '🔙 Back to Dealership Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  dlr_fleet: {
    reply: "📦 **Commercial Fleet & Bulk Orders:**\n\nFor logistics companies, e-commerce delivery fleets, and municipal corporations:\n• Special institutional pricing on bulk orders (5+ vehicles)\n• Custom cargo containers & branding paint options\n• Dedicated corporate service manager & spare parts buffer stock.",
    options: [
      { id: 'action_fleet_quote', label: '📋 Request Fleet Corporate Proposal', icon: Calculator, action: 'quick_enquiry' },
      { id: 'action_whatsapp_quote', label: '💬 Chat with Corporate Team', icon: MessageCircle, action: 'whatsapp' },
      { id: 'cat_dealership', label: '🔙 Back to Dealership Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  dlr_roi: {
    reply: "📊 **Dealer Margins & Returns:**\n\n• High gross margin on vehicle sales\n• Recurring revenue stream from spare parts, regular services & battery replacements\n• Average dealership achieves full operational break-even within 6 to 9 months based on historical network performance.",
    options: [
      { id: 'action_dlr_form', label: '📝 Submit Dealership Application', icon: ExternalLink, action: 'navigate', url: '/dealership' },
      { id: 'action_call_now', label: '📞 Discuss Business Projections', icon: PhoneCall, action: 'call' },
      { id: 'cat_dealership', label: '🔙 Back to Dealership Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },

  // ── 4. FINANCE & SUBSIDY ──
  cat_finance: {
    reply: "💳 **Finance, EMI & Government Incentives:**\n\nWhat financial information do you need?",
    options: [
      { id: 'fin_subsidy', label: '🏛️ State EV Subsidies & Tax Benefits', icon: CheckCircle2 },
      { id: 'fin_emi', label: '📊 EMI Calculation & Down Payment Options', icon: Calculator },
      { id: 'fin_docs', label: '📑 Required Documents for Easy Loan', icon: HelpCircle },
      { id: 'cat_contact', label: '📞 Speak with Loan Advisor', icon: PhoneCall },
      { id: 'main_menu', label: '🔙 Back to Main Menu', icon: ArrowLeft },
    ],
  },
  fin_subsidy: {
    reply: "🏛️ **Government Subsidies (PM E-DRIVE & State Policies):**\n\n• Direct upfront subsidy of up to **₹25,000** deducted on vehicle invoice\n• **100% Road Tax Waiver** and free registration in major states (UP, Delhi, Haryana, Punjab, Maharashtra, etc.)\n• No commercial permit fees in supported municipal zones.",
    options: [
      { id: 'action_subsidy_enquiry', label: '📋 Check Subsidy for My State', icon: Calculator, action: 'quick_enquiry' },
      { id: 'cat_finance', label: '🔙 Back to Finance Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  fin_emi: {
    reply: "📊 **EMI & Loan Schemes:**\n\n• **Down Payment:** Low entry schemes starting from ₹15,000 – ₹25,000\n• **Daily / Monthly EMI:** Flexible repayment schemes matched to commercial rickshaw daily earnings\n• **Loan Tenure:** 12 to 36 months\n• **Approval Time:** Same-day instant loan approval at all authorized dealerships.",
    options: [
      { id: 'action_emi_enquiry', label: '📋 Request Custom EMI Calculation', icon: Calculator, action: 'quick_enquiry' },
      { id: 'cat_finance', label: '🔙 Back to Finance Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },
  fin_docs: {
    reply: "📑 **Required Loan Documents:**\n\nOnly basic KYC is required for instant approval:\n1. Aadhaar Card (Address & identity proof)\n2. PAN Card\n3. Bank Passbook / 3-month statement\n4. Electricity bill of residence\n5. 2 Passport-sized photographs\n\nNo complex business financials required for individual operators.",
    options: [
      { id: 'action_emi_enquiry', label: '📋 Apply for Fast Loan Approval', icon: CheckCircle2, action: 'quick_enquiry' },
      { id: 'cat_finance', label: '🔙 Back to Finance Menu', icon: ArrowLeft },
      { id: 'main_menu', label: '🔄 Start Over', icon: RotateCcw },
    ],
  },

  // ── 5. CONTACT / SCHEDULE A CALL ──
  cat_contact: {
    reply: "📞 **Contact Panther EV Team:**\n\nHow would you prefer our team to connect with you?",
    options: [
      { id: 'action_request_callback', label: '📝 Request Instant 15-Min Callback', icon: PhoneCall, action: 'quick_enquiry' },
      { id: 'action_call_now', label: '📞 Call Toll-Free Helpline: +91 7599117599', icon: PhoneCall, action: 'call' },
      { id: 'action_whatsapp_direct', label: '💬 Chat on Official WhatsApp', icon: MessageCircle, action: 'whatsapp' },
      { id: 'main_menu', label: '🔙 Back to Main Menu', icon: ArrowLeft },
    ],
  },
};

export function PantherAIDrawer({ isOpen, onClose }: Props) {
  const { open: openQuickEnquiry } = useQuickEnquiry();
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-0',
      sender: 'bot',
      text: BOT_TREE.main_menu.reply,
      time: 'Just now',
      options: BOT_TREE.main_menu.options,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesBoxRef = useRef<HTMLDivElement>(null);

  // Mount check for React Portal
  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock page scrolling when open
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  // Auto-scroll internal chat container only
  useEffect(() => {
    if (messagesBoxRef.current) {
      messagesBoxRef.current.scrollTop = messagesBoxRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Handle user clicking an option in the decision tree
  const handleOptionClick = useCallback(
    (option: ChatOption) => {
      if (option.action === 'quick_enquiry') {
        onClose();
        openQuickEnquiry();
        return;
      }
      if (option.action === 'whatsapp') {
        window.open(site.social.find((s) => s.key === 'whatsapp')?.href || 'https://wa.me/917599117599', '_blank');
        return;
      }
      if (option.action === 'call') {
        window.location.href = site.phoneHref;
        return;
      }
      if (option.action === 'navigate' && option.url) {
        onClose();
        window.location.href = option.url;
        return;
      }

      // Add user selection bubble
      const userMsg: Message = {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: option.label,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      // Resolve next tree node
      setTimeout(() => {
        const node = BOT_TREE[option.id] || BOT_TREE.main_menu;
        const botMsg: Message = {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: node.reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          options: node.options,
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, 400);
    },
    [onClose, openQuickEnquiry]
  );

  // Handle free-form text input
  const handleTextSubmit = useCallback(() => {
    const q = input.trim();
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
      const lower = q.toLowerCase();
      let targetNode = BOT_TREE.main_menu;

      if (lower.includes('xl') || lower.includes('plus')) {
        targetNode = BOT_TREE.veh_xl_plus;
      } else if (lower.includes('cargo') || lower.includes('delivery') || lower.includes('load')) {
        targetNode = BOT_TREE.veh_cargo;
      } else if (lower.includes('battery') || lower.includes('charge') || lower.includes('charging') || lower.includes('range')) {
        targetNode = BOT_TREE.veh_battery;
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('quotation')) {
        targetNode = BOT_TREE.veh_price;
      } else if (lower.includes('service') || lower.includes('repair') || lower.includes('maintenance')) {
        targetNode = BOT_TREE.cat_service;
      } else if (lower.includes('dealer') || lower.includes('showroom') || lower.includes('franchise')) {
        targetNode = BOT_TREE.cat_dealership;
      } else if (lower.includes('loan') || lower.includes('emi') || lower.includes('subsidy') || lower.includes('finance')) {
        targetNode = BOT_TREE.cat_finance;
      } else if (lower.includes('call') || lower.includes('contact') || lower.includes('phone') || lower.includes('number')) {
        targetNode = BOT_TREE.cat_contact;
      } else {
        targetNode = {
          reply: `I understand you're asking about "${q}". Please choose a category below so I can give you the exact details:`,
          options: MAIN_MENU_OPTIONS,
        };
      }

      const botMsg: Message = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: targetNode.reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        options: targetNode.options,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  }, [input]);

  // Restart chat from main menu
  const handleRestart = useCallback(() => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: BOT_TREE.main_menu.reply,
        time: 'Just now',
        options: BOT_TREE.main_menu.options,
      },
    ]);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] overflow-hidden">
          {/* Backdrop (clicking anywhere closes) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
            className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
          />

          {/* Slide-over Drawer Panel in Panther Brand Theme */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Panther Customer Support"
            className="absolute inset-y-0 right-0 z-[10000] flex w-full max-w-md flex-col bg-white shadow-2xl h-full max-h-[100dvh]"
          >
            {/* Panther Dark Luxury Header - matching the website navbar & header theme */}
            <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#14151A] px-5 py-3.5 text-white shadow-lg shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 border border-white/10 shadow-inner">
                  <div className="relative w-8 h-8">
                    <Image
                      src="/ai/panther-bot.png"
                      alt="Panther Support Bot"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-panther-amber opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-panther-amber" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">
                    Panther Support
                  </h3>
                  <p className="text-[11px] text-white/60 font-medium flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-panther-amber animate-pulse" />
                    24/7 Smart EV Assistant
                  </p>
                </div>
              </div>

              {/* Header Action Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  title="Restart Conversation"
                  aria-label="Restart Conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 transition-all active:scale-95 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>

                {/* Only Close Button (Clean, high-contrast) */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close chat"
                  className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-panther-red text-white px-3 py-1.5 text-xs font-semibold shadow transition-all active:scale-95 cursor-pointer"
                >
                  <X className="h-4 w-4 stroke-[2.5]" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Conversation Messages Box */}
            <div
              ref={messagesBoxRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-fog/60 overscroll-contain"
            >
              {messages.map((m, mIdx) => (
                <div key={m.id} className="space-y-2.5">
                  <div className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    {m.sender === 'bot' && (
                      <div className="relative flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white border border-line overflow-hidden mt-0.5 shadow-xs">
                        <Image src="/ai/panther-bot.png" alt="Bot" fill className="object-contain p-0.5" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-panther-red text-white rounded-br-xs font-medium shadow-[0_4px_14px_rgba(228,32,43,0.25)]'
                          : 'bg-white text-ink rounded-tl-xs border border-line shadow-[0_2px_8px_rgba(0,0,0,0.04)]'
                      }`}
                    >
                      <FormattedMessage text={m.text} isUser={m.sender === 'user'} />
                      <div
                        className={`mt-1.5 text-[9px] text-right ${
                          m.sender === 'user' ? 'text-white/80' : 'text-steel'
                        }`}
                      >
                        {m.time}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Option Pills for this Bot Message */}
                  {m.sender === 'bot' && m.options && mIdx === messages.length - 1 && !isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="pl-9 pr-2 pt-1 flex flex-col gap-1.5"
                    >
                      {m.options.map((opt) => {
                        const Icon = opt.icon;
                        const isPrimary = opt.action === 'quick_enquiry' || opt.action === 'whatsapp' || opt.action === 'call';
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleOptionClick(opt)}
                            className={`group flex items-center justify-between text-left rounded-xl px-3.5 py-2.5 text-xs font-medium transition-all shadow-xs active:scale-[0.98] cursor-pointer ${
                              isPrimary
                                ? 'bg-panther-red hover:bg-[#c91822] text-white font-semibold shadow-[0_4px_14px_rgba(228,32,43,0.3)]'
                                : 'bg-white hover:bg-fog text-ink border border-line hover:border-panther-red/40 hover:shadow-sm'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              {Icon && (
                                <Icon
                                  className={`h-4 w-4 shrink-0 ${
                                    isPrimary ? 'text-white' : 'text-panther-red group-hover:scale-110'
                                  } transition-transform`}
                                />
                              )}
                              <span>{opt.label}</span>
                            </span>
                            <span className={`text-[11px] ${isPrimary ? 'text-white/80' : 'text-steel group-hover:text-panther-red'}`}>→</span>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-steel text-xs pl-9">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-panther-red animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-panther-red animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-panther-red animate-bounce [animation-delay:0.3s]" />
                  </div>
                  <span className="text-[10px]">Panther Bot is typing...</span>
                </div>
              )}
            </div>

            {/* Input Bar & Direct Action Footer in Panther Brand Theme */}
            <div className="border-t border-line bg-white p-3.5 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleTextSubmit();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question or choose an option..."
                  className="flex-1 rounded-full border border-line bg-fog px-4 py-2.5 text-xs text-ink placeholder:text-steel focus:border-panther-red focus:bg-white focus:outline-none focus:ring-1 focus:ring-panther-red/20 transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send query"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-panther-red text-white shadow-md shadow-panther-red/25 transition-all hover:bg-[#c91822] disabled:opacity-40 disabled:hover:bg-panther-red active:scale-95 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>

              {/* Direct Quick Enquiry Shortcut (Clean & elegant) */}
              <div className="mt-2.5 flex items-center justify-end text-[11px] pt-2 border-t border-line">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    openQuickEnquiry();
                  }}
                  className="font-semibold text-panther-red hover:underline cursor-pointer"
                >
                  Direct Sales Form →
                </button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
