import React, { useMemo, useState } from 'react';
import { Layers, Search, X } from 'lucide-react';
import {
  CLUBS,
  NOMINEES,
  POSITIONS,
  type Club,
  type Position,
} from './data/nominees';
import { FlipCard } from './components/FlipCard';

export default function App() {
  const [selectedClub, setSelectedClub] = useState<'ALL' | Club>('ALL');
  const [selectedPosition, setSelectedPosition] = useState<'ALL' | Position>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [flippedIds, setFlippedIds] = useState<Set<number>>(() => new Set());
  const [bannerError, setBannerError] = useState(false);

  const filteredNominees = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NOMINEES.filter((nominee) => {
      if (selectedClub !== 'ALL' && nominee.club !== selectedClub) return false;
      if (selectedPosition !== 'ALL' && nominee.position !== selectedPosition) return false;
      if (!q) return true;
      const inName = nominee.name.toLowerCase().includes(q);
      const inClub = nominee.club.toLowerCase().includes(q);
      const inPos = nominee.position.toLowerCase().includes(q);
      const inYear = String(nominee.birthYear).includes(q);
      const inAchievements = nominee.achievements.some((a) =>
        a.text.toLowerCase().includes(q)
      );
      return inName || inClub || inPos || inYear || inAchievements;
    });
  }, [selectedClub, selectedPosition, searchQuery]);

  const hasActiveFilters =
    selectedClub !== 'ALL' ||
    selectedPosition !== 'ALL' ||
    searchQuery.trim().length > 0;

  const handleToggleFlip = (id: number) => {
    setFlippedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleResetFilters = () => {
    setSelectedClub('ALL');
    setSelectedPosition('ALL');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#FAF7FA] text-[#1E1024]">
      <main className="mx-auto max-w-[1240px] px-4 pb-20 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {/* Hero Feature Section */}
        <section id="tong-quan">
          {/* Official Cover Artwork Frame with Animated Title & Rising Speed Lines */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#EADEEB] bg-white shadow-[0_18px_46px_-22px_rgba(70,22,74,0.22)]">
            {!bannerError ? (
              <>
                {/* Layer 1: Clean cover artwork (ball, original speed lines, 3 footballers, purple slope) */}
                <img
                  src="/assets/aistudio/cover-bg-clean.png"
                  alt="Ứng viên Quả bóng vàng Việt Nam 2026 hạng mục Nữ"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerError(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Layer 2: Exact original lettering as a lossless transparent PNG sweeping cleanly upward toward the golden ball */}
                <img
                  src="/assets/aistudio/cover-title-clean.png"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="cover-title-motion pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
              </>
            ) : (
              <div className="card-front-gradient flex aspect-[16/9] w-full flex-col items-center justify-center p-10 text-center text-white">
                <p className="text-xs font-semibold tracking-widest text-[#F5C428]">
                  GIẢI THƯỞNG QUẢ BÓNG VÀNG VIỆT NAM 2026
                </p>
                <h1 className="mt-2 font-display text-5xl font-extrabold italic tracking-tight sm:text-6xl">
                  ỨNG VIÊN QUẢ BÓNG VÀNG NỮ 2026
                </h1>
              </div>
            )}
          </div>
        </section>

        {/* Interactive Flip Cards Showcase */}
        <section id="ung-vien" className="mt-12">
          <div className="flex flex-col gap-3 border-b border-[#E8DCE8] pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#1E1024] sm:text-4xl">
                ĐỀ CỬ HẠNG MỤC QUẢ BÓNG VÀNG NỮ
              </h2>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#614C68]">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="font-semibold text-[#9D166C] hover:underline"
                >
                  Đặt lại bộ lọc
                </button>
              </div>
            )}
          </div>

          {/* Filter & Search Toolbar */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Club Segmented Control */}
            <div
              role="group"
              aria-label="Lọc theo câu lạc bộ"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#EAE0EA] bg-white p-1.5"
            >
              <button
                type="button"
                onClick={() => setSelectedClub('ALL')}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8187E] ${
                  selectedClub === 'ALL'
                    ? 'bg-gradient-to-r from-[#4A1754] via-[#9D166C] to-[#D21D83] text-white shadow-sm'
                    : 'text-[#523D58] hover:bg-[#FAF3FA] hover:text-[#1E1024]'
                }`}
              >
                Tất cả ({NOMINEES.length})
              </button>
              {CLUBS.map((club) => {
                const count = NOMINEES.filter((n) => n.club === club).length;
                const active = selectedClub === club;
                return (
                  <button
                    key={club}
                    type="button"
                    onClick={() => setSelectedClub(club)}
                    className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8187E] ${
                      active
                        ? 'bg-gradient-to-r from-[#4A1754] via-[#9D166C] to-[#D21D83] text-white shadow-sm'
                        : 'text-[#523D58] hover:bg-[#FAF3FA] hover:text-[#1E1024]'
                    }`}
                  >
                    {club} ({count})
                  </button>
                );
              })}
            </div>

            {/* Position Filters + Search Input */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                role="group"
                aria-label="Lọc theo vị trí thi đấu"
                className="flex flex-wrap items-center gap-1 rounded-xl border border-[#EAE0EA] bg-white p-1.5"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPosition('ALL')}
                  className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedPosition === 'ALL'
                      ? 'bg-[#F5E6F3] font-semibold text-[#8F1563]'
                      : 'text-[#5D4963] hover:text-[#1E1024]'
                  }`}
                >
                  Mọi vị trí
                </button>
                {POSITIONS.map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setSelectedPosition(pos)}
                    className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedPosition === pos
                        ? 'bg-[#F5E6F3] font-semibold text-[#8F1563]'
                        : 'text-[#5D4963] hover:text-[#1E1024]'
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>

              <div className="relative min-w-[230px]">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C7492]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm cầu thủ, thành tích..."
                  aria-label="Tìm kiếm ứng viên theo tên hoặc thành tích"
                  className="h-[46px] w-full rounded-xl border border-[#EAE0EA] bg-white pl-10 pr-9 text-sm text-[#1E1024] placeholder:text-[#8E7894] transition-colors focus:border-[#C8187E] focus:outline-none focus:ring-2 focus:ring-[#C8187E]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#7C6582] hover:bg-[#FAF3FA] hover:text-[#1E1024]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 3D Flip Card Grid */}
          {filteredNominees.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredNominees.map((nominee) => (
                <div key={nominee.id} id={`nominee-${nominee.id}`}>
                  <FlipCard
                    nominee={nominee}
                    isFlipped={flippedIds.has(nominee.id)}
                    onToggleFlip={handleToggleFlip}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-[#EAE0EA] bg-white px-6 py-16 text-center">
              <Layers className="h-9 w-9 text-[#C4A5C9]" aria-hidden="true" />
              <p className="mt-3 text-base font-semibold text-[#1E1024]">
                Không tìm thấy ứng viên phù hợp
              </p>
              <p className="mt-1 text-sm text-[#614C68]">
                Thử đổi bộ lọc câu lạc bộ, vị trí thi đấu hoặc xóa từ khóa tìm kiếm.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex min-h-[40px] items-center rounded-xl bg-[#9D166C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7D1256]"
              >
                Hiển thị đủ 13 ứng viên
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
