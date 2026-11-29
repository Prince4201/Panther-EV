'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquare } from 'lucide-react';
import { PantherAIDrawer } from './PantherAIDrawer';

interface Props {
  className?: string;
}

/**
 * 3D Panther AI Robot Mascot.
 * Matches the user's cute green glossy robot character with:
 * - Real-time cursor eye tracking (pupils follow mouse across screen)
 * - 3D head tilt perspective toward cursor
 * - Realistic organic blinking animation
 * - Buoyant floating idle animation with matching ground shadow
 * - Antenna bounce on movement
 * - Interactive hover reactions & speech tooltip
 * - Opens side popup chat drawer on click
 */
export function PantherAIBot({ className = '' }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [headTilt, setHeadTilt] = useState({ rotateX: 0, rotateY: 0 });
  const botRef = useRef<HTMLDivElement>(null);

  // Organic blinking loop (every 3 to 5 seconds)
  useEffect(() => {
    let blinkTimeout: NodeJS.Timeout;
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 160);
      const nextDelay = 2800 + Math.random() * 2500;
      blinkTimeout = setTimeout(triggerBlink, nextDelay);
    };
    blinkTimeout = setTimeout(triggerBlink, 2000);
    return () => clearTimeout(blinkTimeout);
  }, []);

  // Show friendly teaser tooltip shortly after page loads, then hide
  useEffect(() => {
    const showTimer = setTimeout(() => setShowTooltip(true), 2500);
    const hideTimer = setTimeout(() => setShowTooltip(false), 8000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Track mouse coordinates to rotate 3D head and shift pupils
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!botRef.current) return;
      const rect = botRef.current.getBoundingClientRect();
      const botCenterX = rect.left + rect.width / 2;
      const botCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - botCenterX;
      const dy = e.clientY - botCenterY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(Math.hypot(dx, dy), 600);
      const intensity = distance / 600;

      // Eye offset in pixels (max 5.5px in any direction)
      const maxEyeOffset = 5.2;
      const eyeX = Math.cos(angle) * intensity * maxEyeOffset;
      const eyeY = Math.sin(angle) * intensity * maxEyeOffset;
      setEyePos({ x: eyeX, y: eyeY });

      // 3D head tilt (rotateX, rotateY)
      const maxTilt = 14;
      const tiltX = -Math.max(-maxTilt, Math.min(maxTilt, (dy / window.innerHeight) * maxTilt * 2));
      const tiltY = Math.max(-maxTilt, Math.min(maxTilt, (dx / window.innerWidth) * maxTilt * 2));
      setHeadTilt({ rotateX: tiltX, rotateY: tiltY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div
        ref={botRef}
        className={`relative flex flex-col items-center pointer-events-auto select-none ${className}`}
        style={{ perspective: 600 }}
      >
        {/* Floating Speech Tooltip */}
        <AnimatePresence>
          {(isHovered || showTooltip) && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="absolute -top-12 right-0 whitespace-nowrap z-50 pointer-events-none"
            >
              <div className="relative bg-white text-ink text-xs font-semibold px-3 py-1.5 rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-emerald-100 flex items-center gap-1.5">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Ask Panther AI ✨</span>
                {/* Speech tail */}
                <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white rotate-45 border-r border-b border-emerald-100" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clickable 3D Mascot Button */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Open Panther AI Assistant"
          aria-expanded={isOpen}
          className="group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-full transition-transform active:scale-95"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -inset-1 rounded-full bg-emerald-400/25 blur-lg group-hover:bg-emerald-400/40 transition-all duration-300" />

          {/* Floating Robot Container */}
          <motion.div
            animate={{
              y: [-3, 3, -3],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              transform: `rotateX(${headTilt.rotateX}deg) rotateY(${headTilt.rotateY}deg)`,
              transformStyle: 'preserve-3d',
              transition: 'transform 0.12s ease-out',
            }}
            className="relative w-[70px] h-[78px] flex items-center justify-center filter drop-shadow-[0_8px_16px_rgba(16,185,129,0.35)]"
          >
            {/* SVG 3D Model of the Cute Green Robot */}
            <svg
              viewBox="0 0 100 110"
              className="w-full h-full overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Body 3D Radial Gradient */}
                <radialGradient id="robotBodyGrad" cx="35%" cy="30%" r="65%" fx="30%" fy="25%">
                  <stop offset="0%" stopColor="#86EFAC" />
                  <stop offset="25%" stopColor="#4ADE80" />
                  <stop offset="70%" stopColor="#16A34A" />
                  <stop offset="100%" stopColor="#15803D" />
                </radialGradient>

                {/* Ear / Knob Gradient */}
                <radialGradient id="earGrad" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#86EFAC" />
                  <stop offset="50%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#14532D" />
                </radialGradient>

                {/* Antenna Ball Gradient */}
                <radialGradient id="antennaGrad" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#BBF7D0" />
                  <stop offset="40%" stopColor="#4ADE80" />
                  <stop offset="100%" stopColor="#15803D" />
                </radialGradient>

                {/* Visor Screen Gradient */}
                <radialGradient id="visorGrad" cx="40%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="85%" stopColor="#F1F5F9" />
                  <stop offset="100%" stopColor="#E2E8F0" />
                </radialGradient>

                {/* Eye Gloss Gradient */}
                <radialGradient id="eyeGloss" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#1E293B" />
                  <stop offset="70%" stopColor="#0F172A" />
                  <stop offset="100%" stopColor="#020617" />
                </radialGradient>

                {/* Feet Gradient */}
                <radialGradient id="feetGrad" cx="40%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#4ADE80" />
                  <stop offset="70%" stopColor="#16A34A" />
                  <stop offset="100%" stopColor="#14532D" />
                </radialGradient>

                {/* Drop shadow filter */}
                <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
                </filter>
              </defs>

              {/* Feet (two cute green rounded pills) */}
              <g id="feet">
                <ellipse cx="36" cy="94" rx="9" ry="7" fill="url(#feetGrad)" />
                <ellipse cx="64" cy="94" rx="9" ry="7" fill="url(#feetGrad)" />
                {/* Foot highlights */}
                <ellipse cx="34" cy="92" rx="4" ry="2.5" fill="#BBF7D0" opacity="0.6" />
                <ellipse cx="62" cy="92" rx="4" ry="2.5" fill="#BBF7D0" opacity="0.6" />
              </g>

              {/* Antenna Stalk & Ball */}
              <g
                id="antenna"
                style={{
                  transform: `rotate(${headTilt.rotateY * -0.3}deg)`,
                  transformOrigin: '50px 22px',
                  transition: 'transform 0.15s ease-out',
                }}
              >
                {/* Stalk */}
                <rect x="47.5" y="6" width="5" height="16" rx="2.5" fill="#22C55E" />
                <rect x="48.5" y="6" width="1.8" height="14" rx="1" fill="#86EFAC" opacity="0.7" />
                {/* Ball */}
                <circle cx="50" cy="7" r="7.5" fill="url(#antennaGrad)" />
                <circle cx="48" cy="5" r="2.5" fill="#FFFFFF" opacity="0.8" />
              </g>

              {/* Side Ears / Headphone dials */}
              <g id="ears">
                {/* Left Ear */}
                <rect x="6" y="40" width="10" height="24" rx="5" fill="url(#earGrad)" />
                <ellipse cx="11" cy="52" rx="2.5" ry="7" fill="#14532D" opacity="0.4" />
                {/* Right Ear */}
                <rect x="84" y="40" width="10" height="24" rx="5" fill="url(#earGrad)" />
                <ellipse cx="89" cy="52" rx="2.5" ry="7" fill="#14532D" opacity="0.4" />
              </g>

              {/* Main Head / Body (glossy green rounded squircle) */}
              <g id="headBody">
                <rect
                  x="14"
                  y="18"
                  width="72"
                  height="68"
                  rx="30"
                  fill="url(#robotBodyGrad)"
                  filter="url(#softShadow)"
                />
                {/* Top glossy specular highlight */}
                <path
                  d="M 28 22 Q 50 16 72 22 Q 50 26 28 22"
                  fill="#FFFFFF"
                  opacity="0.35"
                />
              </g>

              {/* Visor Bezel & Face Screen */}
              <g id="visorFace">
                {/* Recessed bezel border */}
                <rect
                  x="20"
                  y="26"
                  width="60"
                  height="50"
                  rx="18"
                  fill="#15803D"
                  opacity="0.5"
                />
                {/* White face screen */}
                <rect
                  x="22"
                  y="28"
                  width="56"
                  height="46"
                  rx="16"
                  fill="url(#visorGrad)"
                />
                {/* Screen glass reflection highlight */}
                <path
                  d="M 24 32 Q 50 28 74 34 Q 48 37 24 32"
                  fill="#FFFFFF"
                  opacity="0.75"
                />
              </g>

              {/* Eyes with Real-Time Pupil Tracking & Blinking */}
              <g id="eyes">
                {/* Left Eye */}
                <g
                  style={{
                    transform: `scaleY(${isBlinking ? 0.08 : 1})`,
                    transformOrigin: '36px 48px',
                    transition: 'transform 0.12s ease-in-out',
                  }}
                >
                  {/* Eye socket / background */}
                  <circle cx="36" cy="48" r="9" fill="url(#eyeGloss)" />
                  {/* Tracking Pupil & Specular dots */}
                  <g
                    style={{
                      transform: `translate(${eyePos.x}px, ${eyePos.y}px)`,
                      transition: 'transform 0.08s ease-out',
                    }}
                  >
                    {/* Deep inner eye core */}
                    <circle cx="36" cy="48" r="8.2" fill="#020617" />
                    {/* Primary large specular reflection */}
                    <circle cx="33.8" cy="45.5" r="3.2" fill="#FFFFFF" />
                    {/* Secondary small accent reflection */}
                    <circle cx="38.5" cy="50.5" r="1.3" fill="#FFFFFF" opacity="0.85" />
                  </g>
                </g>

                {/* Right Eye */}
                <g
                  style={{
                    transform: `scaleY(${isBlinking ? 0.08 : 1})`,
                    transformOrigin: '64px 48px',
                    transition: 'transform 0.12s ease-in-out',
                  }}
                >
                  {/* Eye socket / background */}
                  <circle cx="64" cy="48" r="9" fill="url(#eyeGloss)" />
                  {/* Tracking Pupil & Specular dots */}
                  <g
                    style={{
                      transform: `translate(${eyePos.x}px, ${eyePos.y}px)`,
                      transition: 'transform 0.08s ease-out',
                    }}
                  >
                    {/* Deep inner eye core */}
                    <circle cx="64" cy="48" r="8.2" fill="#020617" />
                    {/* Primary large specular reflection */}
                    <circle cx="61.8" cy="45.5" r="3.2" fill="#FFFFFF" />
                    {/* Secondary small accent reflection */}
                    <circle cx="66.5" cy="50.5" r="1.3" fill="#FFFFFF" opacity="0.85" />
                  </g>
                </g>
              </g>

              {/* Cute Smiling Mouth */}
              <g id="mouth">
                {isHovered ? (
                  /* Happy open smile on hover */
                  <path
                    d="M 45 59 Q 50 66 55 59 Z"
                    fill="#0F172A"
                  />
                ) : (
                  /* Sweet gentle smile */
                  <path
                    d="M 46 60 Q 50 64 54 60"
                    stroke="#0F172A"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                )}
              </g>
            </svg>
          </motion.div>

          {/* Dynamic Ground Shadow underneath */}
          <motion.div
            animate={{
              scale: [1, 0.85, 1],
              opacity: [0.25, 0.15, 0.25],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-10 h-2 -mt-1 mx-auto bg-black/30 rounded-full blur-[2px]"
          />

          {/* AI Sparkle Badge */}
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md shadow-emerald-500/50">
            <Sparkles className="h-3 w-3 fill-current" />
          </span>
        </button>
      </div>

      {/* Side Popup Chat Drawer */}
      <PantherAIDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
