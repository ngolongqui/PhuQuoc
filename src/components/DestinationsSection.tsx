import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Destination, DestinationRegion } from '../types/travel';
import { DestinationArtwork } from './DestinationArtwork';
import { ResilientImage } from './ResilientImage';

interface DestinationsSectionProps {
  destinations: Destination[];
  onSelectDestination: (destination: Destination) => void;
}

const REGION_TABS: ('Tất cả' | DestinationRegion)[] = [
  'Tất cả',
  'Nam Đảo',
  'Bắc Đảo',
  'Biển & Đảo',
  'Trung tâm',
];

export function DestinationsSection({
  destinations,
  onSelectDestination,
}: DestinationsSectionProps) {
  const [region, setRegion] = useState<'Tất cả' | DestinationRegion>('Tất cả');

  const filtered =
    region === 'Tất cả'
      ? destinations
      : destinations.filter((d) => d.region === region);

  return (
    <section id="destinations" className="bg-white border-y border-slate-200 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0C2D48] tracking-tight mb-3">
              Điểm đến nổi tiếng tại Phú Quốc
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Từ công trình biểu tượng ở Thị trấn Hoàng Hôn đến rừng nguyên sinh Bắc Đảo và rạn san hô An Thới. Chọn từng điểm để xem thời điểm tham quan lý tưởng, giá vé và tour đi qua.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc điểm đến theo khu vực"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {REGION_TABS.map((tab) => {
              const active = region === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRegion(tab)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D48] ${
                    active
                      ? 'bg-[#0C2D48] text-white'
                      : 'text-slate-600 hover:text-[#0C2D48] hover:bg-slate-100'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((dest) => (
            <article
              key={dest.id}
              className="group bg-[#F8FAFC] border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-slate-900/5"
            >
              <button
                type="button"
                onClick={() => onSelectDestination(dest)}
                aria-label={`Xem chi tiết ${dest.name}`}
                className="block w-full aspect-[4/3] overflow-hidden relative bg-slate-100 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0C2D48]"
              >
                {dest.image ? (
                  <ResilientImage
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                ) : dest.artworkVariant ? (
                  <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.04]">
                    <DestinationArtwork variant={dest.artworkVariant} />
                  </div>
                ) : null}
              </button>

              <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    {dest.region} · {dest.durationSuggest}
                  </p>
                  <h3 className="text-base font-bold text-[#0C2D48] leading-snug mb-1.5">
                    <button
                      type="button"
                      onClick={() => onSelectDestination(dest)}
                      className="text-left hover:text-[#D94E28] transition-colors cursor-pointer"
                    >
                      {dest.name}
                    </button>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {dest.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDestination(dest)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C2D48] hover:text-[#D94E28] transition-colors pt-2 border-t border-slate-200/70 w-fit cursor-pointer"
                >
                  <span>Khám phá chi tiết</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
