import React, { useEffect } from 'react';
import { Award, Trophy, X } from 'lucide-react';
import type { Nominee } from '../data/nominees';

interface CompareModalProps {
  nominees: Nominee[];
  onClose: () => void;
  onRemove: (id: number) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  nominees,
  onClose,
  onRemove,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (nominees.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#180820]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#EADEEB] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#EFE4F0] px-6 py-5">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9D166C]">
              Đối chiếu hồ sơ đề cử 2026
            </p>
            <h2
              id="compare-modal-title"
              className="mt-0.5 font-display text-2xl font-bold text-[#1E1024] sm:text-3xl"
            >
              So sánh {nominees.length} ứng viên Quả bóng vàng Nữ
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng so sánh"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EADEEB] text-[#4E3854] transition-colors hover:bg-[#FAF3FA] hover:text-[#1E1024] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8187E]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div
          className={`grid grid-cols-1 divide-y divide-[#EFE4F0] md:divide-x md:divide-y-0 ${
            nominees.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
          }`}
        >
          {nominees.map((player) => (
            <div key={player.id} className="flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="card-front-gradient flex h-16 w-16 shrink-0 items-end justify-center overflow-hidden rounded-xl border border-[#EADEEB]">
                    <img
                      src={player.photo}
                      alt={player.name}
                      referrerPolicy="no-referrer"
                      className="max-h-full w-auto object-contain object-bottom"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-display text-xl font-extrabold italic leading-none text-[#9D166C] tabular-nums">
                      #{player.orderLabel}
                    </span>
                    <h3 className="mt-0.5 truncate text-lg font-bold text-[#1E1024]">
                      {player.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#644E6B] tabular-nums">
                      CLB {player.club} · {player.position}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(player.id)}
                  className="shrink-0 text-xs font-medium text-[#7C6582] transition-colors hover:text-[#B91C6C]"
                >
                  Bỏ chọn
                </button>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-[#F2E9F2] py-4 text-xs tabular-nums">
                <div>
                  <dt className="text-[#7C6582]">Tuổi (2026)</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#1E1024]">
                    {2026 - player.birthYear} tuổi
                  </dd>
                </div>
                <div>
                  <dt className="text-[#7C6582]">Số thành tích</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[#1E1024]">
                    {player.achievements.length} mục
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <p className="text-xs font-semibold text-[#9D166C]">Thành tích 2026</p>
                <ul className="mt-3 space-y-2.5">
                  {player.achievements.map((item, idx) => (
                    <li
                      key={`${player.id}-cmp-${idx}`}
                      className="flex items-start gap-2 text-sm leading-snug text-[#2A1732]"
                    >
                      {item.tier === 'individual' ? (
                        <Award
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C68A0A]"
                          aria-hidden="true"
                        />
                      ) : item.tier === 'champion' ? (
                        <Trophy
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#9D166C]"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C8187E]"
                        />
                      )}
                      <span className={item.tier === 'individual' ? 'font-semibold text-[#7A4B00]' : ''}>
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
