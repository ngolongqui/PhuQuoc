import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import type { Tour, TourFilters, TourSortOption } from '../types/travel';
import { formatVND, getTourMinPrice } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface TourCatalogProps {
  tours: Tour[];
  totalTours: number;
  filters: TourFilters;
  sortBy: TourSortOption;
  onFilterChange: (patch: Partial<TourFilters>) => void;
  onResetFilters: () => void;
  onSortChange: (sort: TourSortOption) => void;
  onSelectTourDetail: (tour: Tour) => void;
  onBookTour: (tour: Tour, departureId?: string) => void;
}

const DURATION_OPTIONS = [
  { value: 'all', label: 'Tất cả thời lượng' },
  { value: '3', label: '3 ngày 2 đêm' },
  { value: '4', label: '4 ngày 3 đêm' },
  { value: '5', label: '5 ngày 4 đêm' },
];

const TIER_OPTIONS = ['Tất cả', 'Cao cấp', 'Tiêu chuẩn', 'Gia đình', 'Tiết kiệm'];
const HOTEL_OPTIONS = [
  { value: 'all', label: 'Tất cả tiêu chuẩn' },
  { value: '5', label: '5 sao / Resort biển' },
  { value: '4', label: '4 sao' },
  { value: '3', label: '3 sao trung tâm' },
];
const TRANSPORT_OPTIONS = [
  { value: 'all', label: 'Tất cả phương tiện' },
  { value: 'Máy bay', label: 'Máy bay khứ hồi' },
  { value: 'Cano', label: 'Có cano cao tốc' },
  { value: 'Tàu cao tốc', label: 'Tàu cao tốc biển' },
];

export function TourCatalog({
  tours,
  totalTours,
  filters,
  sortBy,
  onFilterChange,
  onResetFilters,
  onSortChange,
  onSelectTourDetail,
  onBookTour,
}: TourCatalogProps) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const hasActiveFilter =
    filters.keyword !== '' ||
    filters.departureCity !== 'all' ||
    filters.departureDate !== '' ||
    filters.duration !== 'all' ||
    filters.tier !== 'all' ||
    filters.hotelStars !== 'all' ||
    filters.budget !== 'all' ||
    filters.transport !== 'all';

  return (
    <section id="tours" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0C2D48] tracking-tight">
            Chương trình tour Phú Quốc
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Hiển thị <span className="font-semibold text-slate-900 tabular-nums">{tours.length}</span> /{' '}
            <span className="tabular-nums">{totalTours}</span> hành trình có lịch khởi hành mở bán. Giá đã gồm thuế, phí sân bay và bảo hiểm du lịch.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
            aria-expanded={mobileFilterOpen}
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            <span>Bộ lọc</span>
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-tours" className="text-xs font-medium text-slate-600 whitespace-nowrap">
              Sắp xếp:
            </label>
            <select
              id="sort-tours"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as TourSortOption)}
              className="h-10 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0C2D48]"
            >
              <option value="default">Nổi bật nhất</option>
              <option value="price_asc">Giá tăng dần</option>
              <option value="price_desc">Giá giảm dần</option>
              <option value="earliest">Khởi hành sớm nhất</option>
            </select>
          </div>
        </div>
      </div>

      {/* Quick Tier Segmented Filter */}
      <div className="flex items-center gap-2 overflow-x-auto py-5 border-b border-slate-100">
        {TIER_OPTIONS.map((tier) => {
          const val = tier === 'Tất cả' ? 'all' : tier;
          const active = filters.tier === val;
          return (
            <button
              key={tier}
              type="button"
              onClick={() => onFilterChange({ tier: val })}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D48] ${
                active
                  ? 'bg-[#0C2D48] text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0C2D48]/50 hover:text-[#0C2D48]'
              }`}
            >
              {tier}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Filters */}
        <aside
          aria-label="Bộ lọc chi tiết tour"
          className={`${
            mobileFilterOpen ? 'block' : 'hidden'
          } lg:block w-full lg:w-72 shrink-0 bg-white border border-slate-200 rounded-lg p-5 lg:sticky lg:top-24`}
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="text-base font-bold text-[#0C2D48]">Bộ lọc tìm kiếm</h3>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#D94E28] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Đặt lại</span>
              </button>
            )}
          </div>

          <div className="space-y-6 pt-5">
            {/* Duration */}
            <fieldset>
              <legend className="text-xs font-bold text-slate-800 mb-2.5">Thời lượng tour</legend>
              <div className="space-y-2">
                {DURATION_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer hover:text-[#0C2D48]"
                  >
                    <input
                      type="radio"
                      name="filter-duration"
                      checked={filters.duration === opt.value}
                      onChange={() => onFilterChange({ duration: opt.value })}
                      className="accent-[#0C2D48] w-4 h-4"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <hr className="border-slate-100" />

            {/* Hotel */}
            <div>
              <label htmlFor="filter-hotel" className="block text-xs font-bold text-slate-800 mb-2">
                Tiêu chuẩn khách sạn
              </label>
              <select
                id="filter-hotel"
                value={filters.hotelStars}
                onChange={(e) => onFilterChange({ hotelStars: e.target.value })}
                className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48]"
              >
                {HOTEL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Transport */}
            <div>
              <label htmlFor="filter-transport" className="block text-xs font-bold text-slate-800 mb-2">
                Phương tiện di chuyển
              </label>
              <select
                id="filter-transport"
                value={filters.transport}
                onChange={(e) => onFilterChange({ transport: e.target.value })}
                className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48]"
              >
                {TRANSPORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <hr className="border-slate-100" />

            <div className="text-xs text-slate-600 leading-relaxed space-y-1.5">
              <p className="font-semibold text-[#0C2D48]">Mã ưu đãi đặt trực tuyến</p>
              <p>
                Nhập <span className="font-semibold text-slate-900 tabular-nums">PHUQUOC2026</span> giảm{' '}
                <span className="tabular-nums">500.000 ₫</span> (đơn từ 6 triệu).
              </p>
              <p>
                Nhập <span className="font-semibold text-slate-900">EARLYBIRD</span> giảm{' '}
                <span className="tabular-nums">5%</span> khi đặt sớm.
              </p>
            </div>
          </div>
        </aside>

        {/* Tour Results List */}
        <div className="flex-1 min-w-0 space-y-6 w-full" data-testid="tour-list">
          {tours.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-lg p-12 text-center">
              <h3 className="font-display text-2xl font-bold text-[#0C2D48] mb-2">
                Chưa tìm thấy tour phù hợp
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
                Thử mở rộng ngân sách, chọn tất cả điểm khởi hành hoặc đặt lại bộ lọc để xem đầy đủ các hành trình Phú Quốc hiện có.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0C2D48] hover:bg-[#16486E] rounded-md cursor-pointer"
              >
                Xóa toàn bộ bộ lọc
              </button>
            </div>
          ) : (
            tours.map((tour) => {
              const minPrice = getTourMinPrice(tour);
              const nextDep = tour.departures[0];
              const totalRemaining = tour.departures.reduce((sum, d) => sum + d.seatsRemaining, 0);

              return (
                <article
                  key={tour.id}
                  data-testid="tour-card"
                  className="bg-white border border-slate-200 rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-slate-900/6 flex flex-col md:flex-row items-stretch"
                >
                  {/* Image */}
                  <div className="md:w-[320px] lg:w-[330px] aspect-[4/3] md:aspect-auto shrink-0 relative overflow-hidden bg-slate-100">
                    <button
                      type="button"
                      onClick={() => onSelectTourDetail(tour)}
                      className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0C2D48]"
                      aria-label={`Xem chi tiết ${tour.title}`}
                    >
                      <ResilientImage
                        src={tour.image}
                        alt={tour.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2">
                        <span className="font-semibold text-[#0C2D48] tabular-nums">{tour.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tour.tier}</span>
                        <span aria-hidden="true">·</span>
                        <span>Khách sạn {tour.hotelStars} sao</span>
                        {tour.featured && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#D94E28]">Bán chạy</span>
                          </>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-[19px] font-bold text-[#0C2D48] leading-snug mb-2">
                        <button
                          type="button"
                          onClick={() => onSelectTourDetail(tour)}
                          className="text-left hover:text-[#D94E28] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D48] rounded-sm"
                        >
                          {tour.title}
                        </button>
                      </h3>

                      <p className="text-sm text-slate-600 line-clamp-2 mb-4">{tour.subtitle}</p>

                      {/* Key Specs Grid matching travel.com.vn */}
                      <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm border-t border-slate-100 pt-3.5">
                        <div>
                          <dt className="text-slate-500 inline">Khởi hành: </dt>
                          <dd className="font-medium text-slate-900 inline tabular-nums">
                            {nextDep?.label ?? 'Liên hệ'}
                            {tour.departures.length > 1 ? ` (+${tour.departures.length - 1} đợt)` : ''}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-slate-500 inline">Nơi đi: </dt>
                          <dd className="font-medium text-slate-900 inline">{tour.departureCity}</dd>
                        </div>
                        <div>
                          <dt className="text-slate-500 inline">Thời gian: </dt>
                          <dd className="font-medium text-slate-900 inline">{tour.durationLabel}</dd>
                        </div>
                        <div>
                          <dt className="text-slate-500 inline">Phương tiện: </dt>
                          <dd className="font-medium text-slate-900 inline">{tour.transport}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Price & Actions Footer */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-3.5 border-t border-slate-100">
                      <div>
                        <p className="text-xs text-[#0D6E6E] font-medium mb-1 tabular-nums">
                          {totalRemaining > 0
                            ? `Còn ${nextDep?.seatsRemaining ?? 0} chỗ đợt gần nhất`
                            : 'Đã kín chỗ — liên hệ chờ'}
                        </p>
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className="text-xl sm:text-2xl font-bold text-[#D94E28] tabular-nums">
                            {formatVND(minPrice)}
                          </span>
                          <span className="text-xs text-slate-500">/ khách</span>
                          {tour.originalPrice && tour.originalPrice > minPrice && (
                            <span className="text-xs text-slate-400 line-through tabular-nums">
                              {formatVND(tour.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectTourDetail(tour)}
                          className="px-4 py-2.5 text-sm font-medium text-[#0C2D48] bg-white border border-slate-300 hover:border-[#0C2D48] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D48]"
                        >
                          Xem chi tiết
                        </button>
                        <button
                          type="button"
                          disabled={totalRemaining <= 0}
                          onClick={() => onBookTour(tour, nextDep?.id)}
                          className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D94E28] hover:bg-[#BF401E] disabled:bg-slate-300 disabled:cursor-not-allowed rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D94E28]"
                        >
                          Đặt ngay
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
