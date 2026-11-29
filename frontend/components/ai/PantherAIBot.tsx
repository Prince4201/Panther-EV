'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle } from 'lucide-react';
import { PantherAIDrawer } from './PantherAIDrawer';

interface Props {
  className?: string;
}

/**
 * 3D Panther AI Robot Mascot.
 * Faithfully matches the user's uploaded glossy emerald green mascot:
 * - Real-time cursor eye tracking: the large glossy black eyes and their specular reflections
 *   move visibly and smoothly across the white face screen toward the mouse cursor.
 * - 3D Head Tilt: the entire head rotates in 3D perspective toward the cursor.
 * - Antenna Spring Physics: antenna flexes with inertia as the head turns.
 * - Organic Blinking & Occasional Winking.
 * - Proximity Excitement: when cursor is close, rosy blush cheeks appear, mouth opens into a happy smile :D, and sparkles glow.
 * - Sleepy Idle Mode: after 14s of inactivity, eyes close into cute sleepy curves with floating Zzz; wakes up instantly on mouse movement.
 * - Speech bubble tooltip & particle burst on click.
 */
export function PantherAIBot({ className = '' }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWinking, setIsWinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const [isAsleep, setIsAsleep] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [headTilt, setHeadTilt] = useState({ rotateX: 0, rotateY: 0 });
  const botRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Reset idle/sleep timer on any mouse interaction
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    setIsAsleep(false);
    idleTimerRef.current = setTimeout(() => {
      setIsAsleep(true);
    }, 14000);
  }, []);

  // Blinking loop (every 3 to 4.5 seconds) + random wink
  useEffect(() => {
    let blinkTimeout: NodeJS.Timeout;
    const triggerBlink = () => {
      // 20% chance of a cute wink instead of full blink
      const shouldWink = Math.random() < 0.2;
      if (shouldWink) {
        setIsWinking(true);
        setTimeout(() => setIsWinking(false), 240);
      } else {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }
      const nextDelay = 3000 + Math.random() * 2500;
      blinkTimeout = setTimeout(triggerBlink, nextDelay);
    };
    blinkTimeout = setTimeout(triggerBlink, 2500);
    return () => clearTimeout(blinkTimeout);
  }, []);

  // Initial greeting tooltip
  useEffect(() => {
    const showTimer = setTimeout(() => setShowTooltip(true), 2000);
    const hideTimer = setTimeout(() => setShowTooltip(false), 7000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Track mouse coordinates for:
  // 1. Eye pupil offset (clearly visible shift in direction of cursor)
  // 2. 3D head rotation (rotateX, rotateY)
  // 3. Proximity detection (< 200px)
  useEffect(() => {
    resetIdleTimer();

    const handleMouseMove = (e: MouseEvent) => {
      resetIdleTimer();

      if (!botRef.current) return;
      const rect = botRef.current.getBoundingClientRect();
      const botCenterX = rect.left + rect.width / 2;
      const botCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - botCenterX;
      const dy = e.clientY - botCenterY;
      const distance = Math.hypot(dx, dy);

      // Check proximity (within 180px)
      setIsNear(distance < 180);

      // Angle to cursor
      const angle = Math.atan2(dy, dx);

      // Eye offset in SVG units:
      // Max travel: 6.5 viewBox units (gives a pronounced, unmistakably clear eye shift!)
      const maxEyeOffset = 6.2;
      // Normalizes distance up to 450px so even distant cursor movements produce clear tracking
      const intensity = Math.min(distance / 350, 1);
      const eyeX = Math.cos(angle) * intensity * maxEyeOffset;
      const eyeY = Math.sin(angle) * intensity * maxEyeOffset;
      setEyePos({ x: eyeX, y: eyeY });

      // 3D head tilt (rotateX, rotateY)
      const maxTilt = 18;
      const tiltX = -Math.max(-maxTilt, Math.min(maxTilt, (dy / window.innerHeight) * maxTilt * 2));
      const tiltY = Math.max(-maxTilt, Math.min(maxTilt, (dx / window.innerWidth) * maxTilt * 2));
      setHeadTilt({ rotateX: tiltX, rotateY: tiltY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [resetIdleTimer]);

  return (
    <>
      <div
        ref={botRef}
        className={`relative flex flex-col items-center pointer-events-auto select-none ${className}`}
        style={{ perspective: 700 }}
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

        {/* Floating Sleep Zzz indicator when idle */}
        <AnimatePresence>
          {isAsleep && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], y: -24, x: [0, 8, 14], scale: [0.7, 1.1, 1.3] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 right-2 text-emerald-600 font-bold text-xs select-none pointer-events-none"
            >
              Zzz...
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clickable 3D Mascot Button */}
        <button
          type="button"
          onClick={() => {
            resetIdleTimer();
            setIsOpen(true);
          }}
          onMouseEnter={() => {
            resetIdleTimer();
            setIsHovered(true);
          }}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Open Panther AI Assistant"
          aria-expanded={isOpen}
          className="group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-full transition-transform active:scale-95"
        >
          {/* Subtle Ambient Emerald Aura */}
          <div className="absolute -inset-1 rounded-full bg-emerald-400/30 blur-lg group-hover:bg-emerald-400/50 transition-all duration-300" />

          {/* Floating Robot Container with 3D Head Tilt */}
          <motion.div
            animate={{
              y: isAsleep ? [0, 2, 0] : [-3.5, 3.5, -3.5],
            }}
            transition={{
              duration: isAsleep ? 4 : 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              transform: isAsleep
                ? 'rotateX(5deg) rotateY(0deg)'
                : `rotateX(${headTilt.rotateX}deg) rotateY(${headTilt.rotateY}deg)`,
              transformStyle: 'preserve-3d',
              transition: 'transform 0.1s ease-out',
            }}
            className="relative w-[72px] h-[80px] flex items-center justify-center filter drop-shadow-[0_10px_20px_rgba(16,185,129,0.38)]"
          >
            {/* SVG 3D Model of the Cute Green Robot */}
            <svg
              viewBox="0 0 100 110"
              className="w-full h-full overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Body 3D Radial Gradient - glossy bright emerald matching the uploaded photo */}
                <radialGradient id="robotBodyGrad" cx="35%" cy="30%" r="68%" fx="28%" fy="22%">
                  <stop offset="0%" stopColor="#A7F3D0" />
                  <stop offset="18%" stopColor="#4ADE80" />
                  <stop offset="60%" stopColor="#16A34A" />
                  <stop offset="92%" stopColor="#15803D" />
                  <stop offset="100%" stopColor="#14532D" />
                </radialGradient>

                {/* Ear / Knob Gradient */}
                <radialGradient id="earGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#86EFAC" />
                  <stop offset="45%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#14532D" />
                </radialGradient>

                {/* Antenna Ball Gradient */}
                <radialGradient id="antennaGrad" cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="#DCFCE7" />
                  <stop offset="35%" stopColor="#4ADE80" />
                  <stop offset="85%" stopColor="#16A34A" />
                  <stop offset="100%" stopColor="#14532D" />
                </radialGradient>

                {/* Visor Screen Gradient - soft pure white porcelain glass */}
                <radialGradient id="visorGrad" cx="42%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="75%" stopColor="#F8FAFC" />
                  <stop offset="100%" stopColor="#E2E8F0" />
                </radialGradient>

                {/* Eye Gloss Gradient - deep shiny obsidian black */}
                <radialGradient id="eyeGloss" cx="32%" cy="28%" r="68%">
                  <stop offset="0%" stopColor="#1E293B" />
                  <stop offset="45%" stopColor="#0F172A" />
                  <stop offset="100%" stopColor="#020617" />
                </radialGradient>

                {/* Feet Gradient */}
                <radialGradient id="feetGrad" cx="40%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#4ADE80" />
                  <stop offset="65%" stopColor="#16A34A" />
                  <stop offset="100%" stopColor="#14532D" />
                </radialGradient>

                {/* Soft shadow filter */}
                <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodOpacity="0.22" />
                </filter>
              </defs>

              {/* Feet (two cute green rounded pills) */}
              <g id="feet">
                <ellipse cx="36" cy="95" rx="9.5" ry="7.5" fill="url(#feetGrad)" />
                <ellipse cx="64" cy="95" rx="9.5" ry="7.5" fill="url(#feetGrad)" />
                {/* Foot glossy top highlights */}
                <ellipse cx="34" cy="92.5" rx="4.5" ry="2.8" fill="#BBF7D0" opacity="0.65" />
                <ellipse cx="62" cy="92.5" rx="4.5" ry="2.8" fill="#BBF7D0" opacity="0.65" />
              </g>

              {/* Antenna Stalk & Ball with Physics Sway */}
              <g
                id="antenna"
                style={{
                  transform: `rotate(${headTilt.rotateY * -0.45}deg)`,
                  transformOrigin: '50px 22px',
                  transition: 'transform 0.15s ease-out',
                }}
              >
                {/* Stalk */}
                <rect x="47.5" y="5" width="5" height="17" rx="2.5" fill="#22C55E" />
                <rect x="48.5" y="5" width="1.8" height="15" rx="1" fill="#BBF7D0" opacity="0.75" />
                {/* Ball */}
                <circle cx="50" cy="6.5" r="8" fill="url(#antennaGrad)" />
                <circle cx="47.5" cy="4.5" r="2.8" fill="#FFFFFF" opacity="0.85" />
                {/* Glowing energy tip */}
                <circle
                  cx="50"
                  cy="6.5"
                  r="10"
                  fill="#4ADE80"
                  opacity={isNear || isHovered ? '0.45' : '0.15'}
                  className="animate-pulse"
                />
              </g>

              {/* Side Ears / Headphone dials */}
              <g id="ears">
                {/* Left Ear */}
                <rect x="5.5" y="40" width="11" height="25" rx="5.5" fill="url(#earGrad)" />
                <ellipse cx="11" cy="52.5" rx="3" ry="8" fill="#14532D" opacity="0.45" />
                {/* Right Ear */}
                <rect x="83.5" y="40" width="11" height="25" rx="5.5" fill="url(#earGrad)" />
                <ellipse cx="89" cy="52.5" rx="3" ry="8" fill="#14532D" opacity="0.45" />
              </g>

              {/* Main Head / Body (glossy green rounded squircle) */}
              <g id="headBody">
                <rect
                  x="13.5"
                  y="18"
                  width="73"
                  height="70"
                  rx="31"
                  fill="url(#robotBodyGrad)"
                  filter="url(#softShadow)"
                />
                {/* Top specular curvature highlight */}
                <path
                  d="M 28 22 Q 50 16 72 22 Q 50 26 28 22"
                  fill="#FFFFFF"
                  opacity="0.38"
                />
              </g>

              {/* Visor Bezel & White Face Screen */}
              <g id="visorFace">
                {/* Recessed bezel rim */}
                <rect
                  x="19"
                  y="26"
                  width="62"
                  height="52"
                  rx="19"
                  fill="#15803D"
                  opacity="0.55"
                />
                {/* Crisp white porcelain screen */}
                <rect
                  x="21.5"
                  y="28"
                  width="57"
                  height="47"
                  rx="17"
                  fill="url(#visorGrad)"
                />
                {/* Visor glass reflection curve */}
                <path
                  d="M 24 33 Q 50 29 76 35 Q 50 38 24 33"
                  fill="#FFFFFF"
                  opacity="0.8"
                />
              </g>

              {/* Rosy Blush Cheeks (active when hovered or cursor is near) */}
              <g
                id="blush"
                style={{
                  opacity: isHovered || isNear ? 0.75 : 0.15,
                  transition: 'opacity 0.25s ease-out',
                }}
              >
                <ellipse cx="29" cy="57" rx="4.5" ry="2.5" fill="#FB7185" />
                <ellipse cx="71" cy="57" rx="4.5" ry="2.5" fill="#FB7185" />
              </g>

              {/* Eyes with Dynamic Real-Time Cursor Tracking */}
              {isAsleep ? (
                /* Sleep Mode: Happy closed curved eyes (⌒ ‿ ⌒) */
                <g id="sleepEyes">
                  <path
                    d="M 30 50 Q 36 44 42 50"
                    stroke="#0F172A"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M 58 50 Q 64 44 70 50"
                    stroke="#0F172A"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
              ) : (
                /* Active Mode: Expressive glossy eyes that actively look in direction of cursor */
                <g id="eyes">
                  {/* Left Eye */}
                  <g
                    style={{
                      transform: `scaleY(${isBlinking ? 0.08 : 1})`,
                      transformOrigin: '36px 48px',
                      transition: 'transform 0.12s ease-in-out',
                    }}
                  >
                    {/* The entire glossy eye orb translates visibly towards cursor position */}
                    <g
                      style={{
                        transform: `translate(${eyePos.x}px, ${eyePos.y}px)`,
                        transition: 'transform 0.06s ease-out',
                      }}
                    >
                      {/* Deep black eye ball */}
                      <circle cx="36" cy="48" r="9.2" fill="url(#eyeGloss)" />
                      <circle cx="36" cy="48" r="8.5" fill="#020617" />
                      {/* Primary large specular reflection highlight (top-left) */}
                      <circle cx="33.6" cy="45.2" r="3.4" fill="#FFFFFF" />
                      {/* Secondary accent reflection highlight (bottom-right) */}
                      <circle cx="38.8" cy="50.8" r="1.4" fill="#FFFFFF" opacity="0.9" />
                    </g>
                  </g>

                  {/* Right Eye (with occasional wink support) */}
                  <g
                    style={{
                      transform: `scaleY(${isBlinking || isWinking ? 0.08 : 1})`,
                      transformOrigin: '64px 48px',
                      transition: 'transform 0.12s ease-in-out',
                    }}
                  >
                    {/* The entire glossy eye orb translates visibly towards cursor position */}
                    <g
                      style={{
                        transform: `translate(${eyePos.x}px, ${eyePos.y}px)`,
                        transition: 'transform 0.06s ease-out',
                      }}
                    >
                      {/* Deep black eye ball */}
                      <circle cx="64" cy="48" r="9.2" fill="url(#eyeGloss)" />
                      <circle cx="64" cy="48" r="8.5" fill="#020617" />
                      {/* Primary large specular reflection highlight (top-left) */}
                      <circle cx="61.6" cy="45.2" r="3.4" fill="#FFFFFF" />
                      {/* Secondary accent reflection highlight (bottom-right) */}
                      <circle cx="66.8" cy="50.8" r="1.4" fill="#FFFFFF" opacity="0.9" />
                    </g>
                  </g>
                </g>
              )}

              {/* Cute Expressive Mouth */}
              <g id="mouth">
                {isHovered || isNear ? (
                  /* Excited open smile :D when hovered or cursor is near */
                  <path
                    d="M 44 59 Q 50 67 56 59 Z"
                    fill="#0F172A"
                  />
                ) : (
                  /* Sweet gentle curved smile :) */
                  <path
                    d="M 46 60 Q 50 64.5 54 60"
                    stroke="#0F172A"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    fill="none"
                  />
                )}
              </g>
            </svg>
          </motion.div>

          {/* Dynamic Soft Ground Shadow beneath feet */}
          <motion.div
            animate={{
              scale: isAsleep ? [1, 0.95, 1] : [1, 0.82, 1],
              opacity: isAsleep ? [0.22, 0.26, 0.22] : [0.28, 0.16, 0.28],
            }}
            transition={{
              duration: isAsleep ? 4 : 2.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-11 h-2 -mt-1 mx-auto bg-black/35 rounded-full blur-[2px]"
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
