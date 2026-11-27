import React from 'react';
import { ArrowUpRight, Award } from 'lucide-react';
import { CLUBS, CLUB_SUMMARIES, NOMINEES, type Club } from '../data/nominees';

interface ClubBreakdownProps {
  onSelectClub: (club: Club) => void;
  onFocusNominee: (id: number) => void;
}

export const ClubBreakdown: React.FC<ClubBreakdownProps> = ({
  onSelectClub,
  onFocusNominee,
}) => {
  const individualWinners = NOMINEES.filter((n) => n.individualHonors.length > 0);
  const totalNominees = NOMINEES.length;

  return (
    <div className="space-y-20">
      {/* Section: Phân bổ theo Câu lạc bộ */}
      <section id="theo-clb" className="scroll-mt-24">
        <div className="flex flex-col gap-2 border-b border-[#E8DCE8] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9D166C]">
              Phân bổ đề cử theo đơn vị
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#1E1024] sm:text-4xl">
              Dấu ấn ba trung tâm bóng đá nữ hàng đầu
            </h2>
          </div>
          <p className="text-sm text-[#5D4963] tabular-nums">
            Tổng cộng 13 cầu thủ thuộc 3 CLB
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CLUBS.map((club) => {
            const info = CLUB_SUMMARIES[club];
            const percent = Math.round((info.count / totalNominees) * 100);
            return (
              <div
                key={club}
                className="flex flex-col justify-between rounded-2xl border border-[#EADEEB] bg-white p-6 transition-shadow duration-200 hover:shadow-[0_12px_28px_-14px_rgba(125,18,82,0.2)]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-bold text-[#1E1024]">CLB {club}</h3>
                    <span className="font-display text-3xl font-extrabold italic text-[#9D166C] tabular-nums">
                      {info.count}
                      <span className="ml-1 font-sans text-xs font-medium not-italic text-[#6F5A75]">
                        đề cử
                      </span>
                    </span>
                  </div>

                  {/* Proportional gradient bar */}
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#F3E9F3]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#4E1856] via-[#9D166C] to-[#DF1F8A]"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#5D4963]">
                    {info.highlight}
                  </p>

                  <div className="mt-5 border-t border-[#F2E9F2] pt-4">
                    <p className="text-xs font-medium text-[#7C6582]">
                      Gương mặt góp mặt ({percent}%)
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#2D1A35]">
                      {info.players.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectClub(club)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9D166C] transition-colors hover:text-[#D21D83] focus-visible:outline-none focus-visible:underline"
                  >
                    <span>Lọc thẻ CLB {club}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section: Danh hiệu cá nhân nổi bật 2026 */}
      <section id="danh-hieu-ca-nhan" className="scroll-mt-24">
        <div className="flex flex-col gap-2 border-b border-[#E8DCE8] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9D166C]">
              Điểm nhấn mùa giải 2026
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#1E1024] sm:text-4xl">
              Những chủ nhân giải thưởng cá nhân quốc nội
            </h2>
          </div>
          <p className="text-sm text-[#5D4963] tabular-nums">
            4 ứng viên sở hữu danh hiệu cá nhân năm 2026
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {individualWinners.map((player) => (
            <button
              key={player.id}
              type="button"
              onClick={() => onFocusNominee(player.id)}
              className="group flex items-start justify-between gap-4 rounded-2xl border border-[#EADEEB] bg-white p-5 text-left transition-all duration-200 hover:border-[#C8187E]/40 hover:shadow-[0_14px_30px_-14px_rgba(157,22,108,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8187E]"
            >
              <div className="card-front-gradient flex h-20 w-20 shrink-0 items-end justify-center overflow-hidden rounded-xl border border-[#EADEEB]">
                <img
                  src={player.photo}
                  alt={player.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="max-h-full w-auto object-contain object-bottom transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6E5974] tabular-nums">
                  <span className="font-semibold text-[#9D166C]">#{player.orderLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>CLB {player.club}</span>
                  <span aria-hidden="true">·</span>
                  <span>{player.position}</span>
                  <span aria-hidden="true">·</span>
                  <span>{player.birthYear}</span>
                </div>

                <h3 className="mt-1 text-lg font-bold text-[#1E1024] transition-colors group-hover:text-[#9D166C]">
                  {player.name}
                </h3>

                <ul className="mt-2.5 space-y-1.5">
                  {player.individualHonors.map((honor) => (
                    <li
                      key={honor}
                      className="flex items-start gap-2 text-sm font-medium text-[#3C2247]"
                    >
                      <Award
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C68A0A]"
                        aria-hidden="true"
                      />
                      <span>{honor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8EFF8] text-[#9D166C] transition-colors group-hover:bg-[#9D166C] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
