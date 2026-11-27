import React, { useRef, useState } from 'react';
import { Award, RotateCcw, RotateCw, Trophy } from 'lucide-react';
import type { Nominee } from '../data/nominees';

interface FlipCardProps {
  nominee: Nominee;
  isFlipped: boolean;
  onToggleFlip: (id: number) => void;
}

export const FlipCard: React.FC<FlipCardProps> = ({
  nominee,
  isFlipped,
  onToggleFlip,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [imgError, setImgError] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 7;
    const rx = (0.5 - py) * 7;
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggleFlip(nominee.id);
    }
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${nominee.name}, ${nominee.club}, ${nominee.position}. ${
        isFlipped ? 'Đang xem thành tích, nhấn để quay lại mặt trước' : 'Nhấn để lật xem thành tích 2026'
      }`}
      onClick={() => onToggleFlip(nominee.id)}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="flip-scene group relative h-[380px] w-full cursor-pointer select-none rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8187E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF7FA] sm:h-[430px] md:h-[476px]"
      style={
        {
          '--gx': `${tilt.gx}%`,
          '--gy': `${tilt.gy}%`,
        } as React.CSSProperties
      }
    >
      <div
        className="h-full w-full transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
          {/* FRONT FACE */}
          <div className="flip-face card-front-gradient card-elevated overflow-hidden rounded-2xl border border-white/15 text-white flex flex-col justify-between">
            {/* Specular pointer glare */}
            <div className="card-glare absolute inset-0 z-20 rounded-2xl" aria-hidden="true" />

            {/* Vibrant diagonal ribbons & luminous accents inspired by the color reference */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 476"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <radialGradient id={`halo-${nominee.id}`} cx="50%" cy="46%" r="48%">
                  <stop offset="0%" stopColor="#FF7BB8" stopOpacity="0.58" />
                  <stop offset="58%" stopColor="#FF2E88" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#8E1144" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`beam-a-${nominee.id}`} x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF3D94" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#FF1F7A" stopOpacity="0.18" />
                </linearGradient>
                <linearGradient id={`beam-b-${nominee.id}`} x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF52A4" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#D61A64" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <rect width="360" height="476" fill={`url(#halo-${nominee.id})`} />
              {/* Sweeping diagonal dynamic crimson-pink bands */}
              <polygon points="-20,175 380,15 380,95 -20,240" fill="#A8134E" fillOpacity="0.45" />
              <polygon points="-20,335 340,122 365,134 -20,382" fill={`url(#beam-a-${nominee.id})`} />
              <polygon points="40,420 385,185 385,255 110,430" fill={`url(#beam-b-${nominee.id})`} />
            </svg>

            {/* Top index number */}
            <div className="relative z-20 flex items-start justify-between px-4 pt-4 sm:px-5 sm:pt-5">
              <span className="font-display text-3xl font-extrabold italic leading-none tracking-tight text-white drop-shadow-sm tabular-nums sm:text-4xl">
                {nominee.id}
              </span>
            </div>

            {/* Player Studio Cutout Portrait Stage */}
            <div className="pointer-events-none absolute inset-x-0 top-3 bottom-[70px] z-10 flex items-end justify-center px-1 sm:top-8 sm:bottom-[84px] sm:px-3 md:top-10 md:bottom-[90px]">
              {!imgError ? (
                <img
                  src={nominee.photo}
                  alt={`Chân dung ${nominee.name} — Đề cử số ${nominee.id} Quả bóng vàng Nữ 2026`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className={`max-h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(92,8,44,0.38)] [mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.55)_10%,black_24%)] [-webkit-mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.55)_10%,black_24%)] transition-transform duration-300 ease-out will-change-transform ${
                    nominee.photoScaleClass ?? 'origin-bottom group-hover:scale-[1.04]'
                  }`}
                />
              ) : (
                <div className="mb-8 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-white/40 bg-[#8E1144]/50">
                  <span className="font-display text-4xl font-extrabold italic text-white">
                    {nominee.shortInitials}
                  </span>
                  <span className="text-[11px] font-semibold tracking-widest text-[#F5C428]">
                    {nominee.positionCode}
                  </span>
                </div>
              )}
            </div>

            {/* Lower Measured Contrast Scrim + Editorial Typography & Action Rail */}
            <div className="relative z-20 mt-auto bg-gradient-to-t from-[#6A0A35] via-[#8F1048]/88 via-60% to-transparent px-4 pb-4 pt-12 sm:px-5 sm:pb-5 sm:pt-16">
              <div className="text-center">
                <h3 className="text-[22px] font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-[24px]">
                  {nominee.name}
                </h3>

                <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-xs text-white/90 tabular-nums sm:mt-1.5">
                  <span>Năm sinh: {nominee.birthYear}</span>
                  <span aria-hidden="true" className="text-white/50">·</span>
                  <span>{nominee.position}</span>
                  <span aria-hidden="true" className="text-white/50">·</span>
                  <span>CLB {nominee.club}</span>
                </div>
              </div>

              {/* Bottom action rail */}
              <div className="mt-3 flex items-center justify-center border-t border-white/20 pt-2.5 text-xs sm:mt-4 sm:pt-3">
                <span className="inline-flex items-center gap-1.5 font-medium text-white/95 transition-colors group-hover:text-[#FDE68A]">
                  <RotateCw
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                  <span>Lật xem thành tích</span>
                </span>
              </div>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="flip-face flip-face-back card-back-gradient card-elevated overflow-hidden rounded-2xl border border-[#F5C428]/30 p-4 text-white flex flex-col justify-between sm:p-6">
            <div className="card-glare absolute inset-0 rounded-2xl" aria-hidden="true" />

            {/* Header block on back */}
            <div className="relative z-10 flex min-h-0 flex-1 flex-col">
              <h3 className="text-lg font-bold leading-snug tracking-tight text-white sm:text-xl">
                {nominee.name}
              </h3>

              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-white tabular-nums sm:mt-1.5">
                <span>CLB {nominee.club}</span>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span>{nominee.position}</span>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span>Năm sinh: {nominee.birthYear}</span>
              </div>

              <div className="mt-3 flex min-h-0 flex-1 flex-col border-t border-white/20 pt-3 sm:mt-4 sm:pt-4">
                <p className="text-xs font-semibold tracking-wide text-white">
                  Thành tích nổi bật 2026
                </p>

                <ul className="mt-2 space-y-1.5 overflow-y-auto pr-1 sm:mt-3 sm:space-y-2.5">
                  {nominee.achievements.map((item, idx) => (
                    <li
                      key={`${nominee.id}-ach-${idx}`}
                      className="flex items-start gap-2 text-[12.5px] leading-snug text-white sm:gap-2.5 sm:text-[13.5px]"
                    >
                      {item.tier === 'individual' ? (
                        <Award
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white sm:h-4 sm:w-4"
                          aria-hidden="true"
                        />
                      ) : item.tier === 'champion' ? (
                        <Trophy
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="mt-[6px] h-1.5 w-1.5 shrink-0 rotate-45 bg-white/80 sm:mt-[7px]"
                        />
                      )}
                      <span
                        className={
                          item.tier === 'individual' || item.tier === 'champion'
                            ? 'font-semibold text-white'
                            : 'text-white'
                        }
                      >
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer rail on back */}
            <div className="relative z-10 mt-2 flex items-center justify-center border-t border-white/20 pt-2.5 text-xs sm:mt-0 sm:pt-3.5">
              <span className="inline-flex items-center gap-1.5 font-medium text-white transition-opacity group-hover:opacity-80">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mặt trước</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
