import { Search } from 'lucide-react';
import type { TourFilters } from '../types/travel';
import { HERO_IMAGE } from '../data/phuQuocData';
import { ResilientImage } from './ResilientImage';

interface HeroSearchProps {
  filters: TourFilters;
  onChange: (patch: Partial<TourFilters>) => void;
  onSubmitSearch: () => void;
  tourCount: number;
}

const DEPARTURE_CITIES = ['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ'];

export function HeroSearch({
  filters,
  onChange,
  onSubmitSearch,
  tourCount,
}: HeroSearchProps) {
  return (
    <section className="relative bg-[#081F33]">
      {/* Hero Banner */}
      <div className="relative h-[430px] sm:h-[460px] lg:h-[500px] overflow-hidden">
        <ResilientImage
          src={HERO_IMAGE}
          alt="Toàn cảnh đảo Phú Quốc lúc hoàng hôn với tuyến cáp treo vượt biển và thị trấn ven vịnh"
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#081F33]/95 via-[#081F33]/62 to-[#081F33]/38"
          aria-hidden="true"
        />

        <div className="absolute inset-0 flex items-end">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-20 sm:pb-24">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-amber-200 mb-2.5 tracking-wide">
                Khởi hành định kỳ hàng tuần · {tourCount} chương trình chọn lọc
              </p>
              <h1
                className="font-display font-bold text-white leading-[1.12] tracking-tight mb-4"
                style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', textWrap: 'balance' }}
              >
                Du lịch Phú{'\u00A0'}Quốc trọn gói
              </h1>
              <p className="text-base sm:text-lg text-white/92 leading-relaxed max-w-xl">
                Khám phá Cầu Hôn, cáp treo Hòn Thơm, Bãi Sao, Grand World và quần đảo An Thới với lịch trình rõ ràng, giá niêm yết minh bạch và giữ chỗ trực tuyến tức thì.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Search Panel */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 -mt-12 sm:-mt-14 pb-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitSearch();
          }}
          aria-label="Tìm kiếm tour Phú Quốc"
          className="bg-white rounded-lg border border-slate-200 shadow-lg shadow-slate-900/8 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
        >
          <div className="lg:col-span-3">
            <label
              htmlFor="hero-keyword"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Bạn muốn đi đâu ở Phú Quốc?
            </label>
            <input
              id="hero-keyword"
              type="text"
              value={filters.keyword}
              onChange={(e) => onChange({ keyword: e.target.value })}
              placeholder="Cầu Hôn, Hòn Thơm, Grand World..."
              className="w-full h-11 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent"
            />
          </div>

          <div className="lg:col-span-3">
            <label
              htmlFor="hero-city"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Nơi khởi hành
            </label>
            <select
              id="hero-city"
              value={filters.departureCity}
              onChange={(e) => onChange({ departureCity: e.target.value })}
              className="w-full h-11 px-3 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent"
            >
              <option value="all">Tất cả điểm khởi hành</option>
              {DEPARTURE_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="hero-date"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Khởi hành từ ngày
            </label>
            <input
              id="hero-date"
              type="date"
              value={filters.departureDate}
              onChange={(e) => onChange({ departureDate: e.target.value })}
              className="w-full h-11 px-3 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent tabular-nums"
            />
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="hero-budget"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Ngân sách / khách
            </label>
            <select
              id="hero-budget"
              value={filters.budget}
              onChange={(e) => onChange({ budget: e.target.value })}
              className="w-full h-11 px-3 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48] focus:border-transparent"
            >
              <option value="all">Mọi mức giá</option>
              <option value="under6">Dưới 6 triệu ₫</option>
              <option value="6to9">6 – 9 triệu ₫</option>
              <option value="over9">Trên 9 triệu ₫</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full h-11 inline-flex items-center justify-center gap-2 px-5 text-sm font-semibold text-white bg-[#0C2D48] hover:bg-[#16486E] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0C2D48]"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Tìm tour</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
