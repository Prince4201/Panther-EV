'use client';
import { MessageCircle } from 'lucide-react';
import { useQuickEnquiry } from './QuickEnquiryProvider';
import { quickGreen } from './QuickEnquiryButton';
import { PantherAIBot } from '@/components/ai/PantherAIBot';

/**
 * Floating corner stack:
 * 1. 3D Panther AI Bot (interactive mascot with real-time cursor eye tracking & 3D tilt)
 * 2. Quick Enquiry button - compact and sleek, placed right below the AI Bot
 */
export function QuickEnquiryFab() {
  const { open, isOpen } = useQuickEnquiry();

  return (
    <aside aria-label="Customer assistance" className="fixed bottom-16 right-4 z-40 flex flex-col items-end gap-2 pointer-events-none lg:bottom-5 lg:right-5 lg:gap-2.5">
      {/* 3D Panther AI Robot Mascot - always floats just above Quick Enquiry */}
      <PantherAIBot className="pointer-events-auto mb-1" />

      {/* Desktop Quick Enquiry Button (smaller, more compact and elegant) */}
      {!isOpen && (
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          className={`pointer-events-auto hidden items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-wider shadow-[0_6px_20px_-4px_rgba(21,128,61,0.7)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-4px_rgba(21,128,61,0.8)] motion-reduce:hover:translate-y-0 transition-all duration-200 lg:inline-flex ${quickGreen}`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          Quick enquiry
        </button>
      )}
    </aside>
  );
}
