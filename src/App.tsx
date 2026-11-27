import React, { useMemo, useState } from 'react';
import { ChevronDown, Layers, Search, X } from 'lucide-react';
import {
  CLUBS,
  NOMINEES,
  type Club,
  type Position,
} from './data/nominees';
import { FlipCard } from './components/FlipCard';

type SortOption = 'order' | 'name-asc' | 'year-desc' | 'year-asc' | 'achievements';

const ORDERED_POSITIONS: Position[] = ['Thủ môn', 'Hậu vệ', 'Tiền vệ', 'Tiền đạo'];

export default function App() {
  const [selectedClub, setSelectedClub] = useState<'ALL' | Club>('ALL');
  const [selectedPosition, setSelectedPosition] = useState<'ALL' | Position>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('order');
  const [flippedIds, setFlippedIds] = useState<Set<number>>(() => new Set());
  const [bannerError, setBannerError] = useState(false);

  const filteredNominees = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = NOMINEES.filter((nominee) => {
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

    const sorted = [...filtered];
    if (sortBy === 'name-asc') {
      sorted.sort((a, b) => {
        const lastA = a.name.split(' ').pop() ?? a.name;
        const lastB = b.name.split(' ').pop() ?? b.name;
        return lastA.localeCompare(lastB, 'vi') || a.name.localeCompare(b.name, 'vi');
      });
    } else if (sortBy === 'year-desc') {
      sorted.sort((a, b) => b.birthYear - a.birthYear || a.id - b.id);
    } else if (sortBy === 'year-asc') {
      sorted.sort((a, b) => a.birthYear - b.birthYear || a.id - b.id);
    } else if (sortBy === 'achievements') {
      sorted.sort((a, b) => b.achievements.length - a.achievements.length || a.id - b.id);
    } else {
      sorted.sort((a, b) => a.id - b.id);
    }
    return sorted;
  }, [selectedClub, selectedPosition, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedClub !== 'ALL' ||
    selectedPosition !== 'ALL' ||
    searchQuery.trim().length > 0 ||
    sortBy !== 'order';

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
    setSortBy('order');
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
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#EAE6E1] bg-white p-3.5 shadow-[0_2px_10px_-4px_rgba(30,16,36,0.06)] lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-5 lg:py-4">
            {/* Position Segmented Control */}
            <div
              role="group"
              aria-label="Lọc theo vị trí thi đấu"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F3F1EC] p-1.5"
            >
              <button
                type="button"
                onClick={() => setSelectedPosition('ALL')}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-sm transition-all whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8187E] ${
                  selectedPosition === 'ALL'
                    ? 'bg-white font-semibold text-[#181615] shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                    : 'font-medium text-[#5A554F] hover:text-[#181615]'
                }`}
              >
                Tất cả{' '}
                <span className="font-normal text-[#87817A]">({NOMINEES.length})</span>
              </button>
              {ORDERED_POSITIONS.map((pos) => {
                const count = NOMINEES.filter((n) => n.position === pos).length;
                const active = selectedPosition === pos;
                return (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setSelectedPosition(pos)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-sm transition-all whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8187E] ${
                      active
                        ? 'bg-white font-semibold text-[#181615] shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                        : 'font-medium text-[#5A554F] hover:text-[#181615]'
                    }`}
                  >
                    {pos}{' '}
                    <span className="font-normal text-[#87817A]">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Search Input + Club Select + Sort Select */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:flex-nowrap lg:gap-3">
              {/* Search Box */}
              <div className="relative flex-1 sm:min-w-[210px] lg:w-[230px] lg:flex-none">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F6A64]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tên, CLB, thành tích..."
                  aria-label="Tìm kiếm ứng viên theo tên, CLB hoặc thành tích"
                  className="h-[44px] w-full rounded-xl border border-[#E5E2DC] bg-[#FAF9F7] pl-10 pr-8 text-sm text-[#181615] placeholder:text-[#96918A] transition-colors focus:border-[#C8187E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8187E]/15"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#78726B] hover:bg-[#EFECE6] hover:text-[#181615]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Club Dropdown */}
              <div className="relative sm:min-w-[190px]">
                <select
                  value={selectedClub}
                  onChange={(e) => setSelectedClub(e.target.value as 'ALL' | Club)}
                  aria-label="Lọc theo câu lạc bộ"
                  className="h-[44px] w-full appearance-none rounded-xl border border-[#E5E2DC] bg-[#FAF9F7] pl-3.5 pr-9 text-sm font-medium text-[#181615] transition-colors focus:border-[#C8187E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8187E]/15"
                >
                  <option value="ALL">Tất cả câu lạc bộ</option>
                  {CLUBS.map((club) => {
                    const count = NOMINEES.filter((n) => n.club === club).length;
                    return (
                      <option key={club} value={club}>
                        {club} ({count})
                      </option>
                    );
                  })}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A4641]"
                  aria-hidden="true"
                />
              </div>

              {/* Sort Dropdown */}
              <div className="relative sm:min-w-[195px]">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sắp xếp danh sách ứng viên"
                  className="h-[44px] w-full appearance-none rounded-xl border border-[#E5E2DC] bg-[#FAF9F7] pl-3.5 pr-9 text-sm font-medium text-[#181615] transition-colors focus:border-[#C8187E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C8187E]/15"
                >
                  <option value="order">Thứ tự đề cử (1–{NOMINEES.length})</option>
                  <option value="name-asc">Tên cầu thủ (A–Z)</option>
                  <option value="year-desc">Năm sinh (Trẻ nhất)</option>
                  <option value="year-asc">Năm sinh (Kinh nghiệm nhất)</option>
                  <option value="achievements">Nhiều thành tích nhất</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A4641]"
                  aria-hidden="true"
                />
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
