import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, X } from 'lucide-react';
import type { Destination, Tour } from '../types/travel';
import { formatVND } from '../utils/booking';
import { ResilientImage } from './ResilientImage';

interface TourDetailModalProps {
  tour: Tour;
  destinations: Destination[];
  onClose: () => void;
  onBook: (tour: Tour, departureId: string) => void;
  onOpenDestination: (dest: Destination) => void;
}

type DetailTab = 'itinerary' | 'policy' | 'notes';

export function TourDetailModal({
  tour,
  destinations,
  onClose,
  onBook,
  onOpenDestination,
}: TourDetailModalProps) {
  const [activeImage, setActiveImage] = useState(tour.image);
  const [activeTab, setActiveTab] = useState<DetailTab>('itinerary');
  const [expandedDays, setExpandedDays] = useState<number[]>(tour.itinerary.map((d) => d.day));
  const [selectedDepId, setSelectedDepId] = useState(tour.departures[0]?.id ?? '');

  const selectedDep =
    tour.departures.find((d) => d.id === selectedDepId) ?? tour.departures[0];

  const tourDestinations = destinations.filter((d) =>
    tour.destinationIds.includes(d.id)
  );

  const toggleDay = (day: number) => {
    setExpandedDays((prev) =>
      prev.includes(day) ? prev.filter((item) => item !== day) : [...prev, day]
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-200 bg-white shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 mb-1">
              <span className="font-semibold text-[#0C2D48] tabular-nums">{tour.code}</span> ·{' '}
              {tour.tier} · {tour.departureCity} · {tour.durationLabel}
            </p>
            <h2
              id="tour-detail-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#0C2D48] leading-snug"
            >
              {tour.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết tour"
            className="w-10 h-10 inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Main Content */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              {/* Gallery */}
              <div>
                <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                  <ResilientImage
                    src={activeImage}
                    alt={tour.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {tour.gallery.length > 1 && (
                  <div className="flex items-center gap-2.5 mt-3 overflow-x-auto pb-1">
                    {tour.gallery.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveImage(img)}
                        aria-label={`Xem ảnh ${idx + 1} của tour`}
                        className={`w-20 h-14 rounded-md overflow-hidden shrink-0 border-2 transition-opacity cursor-pointer ${
                          activeImage === img
                            ? 'border-[#D94E28] opacity-100'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage src={img} alt={`${tour.title} - ảnh ${idx + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Highlights */}
              <div>
                <h3 className="text-base font-bold text-[#0C2D48] mb-3">
                  Điểm nhấn hành trình
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                  {tour.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-[#0D6E6E] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Destinations visited */}
              {tourDestinations.length > 0 && (
                <div>
                  <h3 className="text-base font-bold text-[#0C2D48] mb-2.5">
                    Điểm đến trong chương trình
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tourDestinations.map((dest) => (
                      <button
                        key={dest.id}
                        type="button"
                        onClick={() => onOpenDestination(dest)}
                        className="px-3 py-1.5 text-xs font-medium text-[#0C2D48] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                      >
                        {dest.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tabs */}
              <div>
                <div
                  role="tablist"
                  aria-label="Thông tin chi tiết chương trình tour"
                  className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto"
                >
                  {[
                    { id: 'itinerary' as DetailTab, label: 'Lịch trình chi tiết' },
                    { id: 'policy' as DetailTab, label: 'Giá bao gồm & Không gồm' },
                    { id: 'notes' as DetailTab, label: 'Lưu ý quan trọng' },
                  ].map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'border-[#D94E28] text-[#0C2D48]'
                            : 'border-transparent text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {activeTab === 'itinerary' && (
                  <div className="divide-y divide-slate-200 border-b border-slate-200 mt-1">
                    {tour.itinerary.map((day) => {
                      const isOpen = expandedDays.includes(day.day);
                      return (
                        <div key={day.day} className="py-4">
                          <button
                            type="button"
                            onClick={() => toggleDay(day.day)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <div>
                              <p className="text-xs font-semibold text-[#D94E28] mb-0.5 tabular-nums">
                                Ngày {String(day.day).padStart(2, '0')} · Bữa ăn: {day.meals}
                              </p>
                              <h4 className="text-base font-bold text-[#0C2D48]">
                                {day.title}
                              </h4>
                            </div>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                            )}
                          </button>

                          {isOpen && (
                            <div className="mt-3 text-sm text-slate-700 leading-relaxed space-y-2.5">
                              <p>{day.description}</p>
                              <p className="text-xs text-slate-500">
                                <span className="font-semibold text-slate-700">Điểm tham quan chính:</span>{' '}
                                {day.highlights.join(' · ')}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeTab === 'policy' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5">
                    <div>
                      <h4 className="text-sm font-bold text-[#0D6E6E] mb-3">Giá tour bao gồm</h4>
                      <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                        {tour.includes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#D94E28] mb-3">Không bao gồm</h4>
                      <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                        {tour.excludes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'notes' && (
                  <div className="py-5 space-y-4 text-sm text-slate-700 leading-relaxed">
                    <ul className="space-y-2 list-disc pl-5">
                      {tour.notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs sm:text-sm space-y-1.5">
                      <p className="font-semibold text-[#0C2D48]">Chính sách giá theo độ tuổi</p>
                      <p>Người lớn (từ 12 tuổi trở lên): 100% giá tour tiêu chuẩn.</p>
                      <p>Trẻ em (5 – 11 tuổi): 75% giá tour (có ghế riêng, suất ăn, ngủ chung với bố mẹ).</p>
                      <p>Trẻ nhỏ (2 – 4 tuổi): 35% giá tour (có vé máy bay/tàu theo quy định).</p>
                      <p>Em bé (dưới 2 tuổi): Miễn phí (bố mẹ tự lo chi phí phát sinh).</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sticky Booking Summary */}
            <aside className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 space-y-5 lg:sticky lg:top-0">
              <div>
                <p className="text-xs text-slate-500 mb-1">Giá từ</p>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <span className="text-2xl font-bold text-[#D94E28] tabular-nums">
                    {formatVND(selectedDep?.price ?? tour.basePrice)}
                  </span>
                  <span className="text-xs text-slate-500">/ khách</span>
                </div>
                {selectedDep?.originalPrice && selectedDep.originalPrice > selectedDep.price && (
                  <p className="text-xs text-slate-400 line-through mt-0.5 tabular-nums">
                    Giá gốc: {formatVND(selectedDep.originalPrice)}
                  </p>
                )}
              </div>

              <dl className="space-y-2.5 text-sm border-y border-slate-200 py-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500 whitespace-nowrap shrink-0">Lưu trú</dt>
                  <dd className="font-medium text-slate-900 text-right">{tour.hotelName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500 whitespace-nowrap shrink-0">Phương tiện</dt>
                  <dd className="font-medium text-slate-900 text-right">{tour.airlineOrCarrier}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500 whitespace-nowrap shrink-0">Thời gian</dt>
                  <dd className="font-medium text-slate-900 text-right">{tour.durationLabel}</dd>
                </div>
              </dl>

              <div>
                <label
                  htmlFor="detail-departure-select"
                  className="block text-xs font-bold text-slate-800 mb-2"
                >
                  Chọn ngày khởi hành
                </label>
                <select
                  id="detail-departure-select"
                  value={selectedDepId}
                  onChange={(e) => setSelectedDepId(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0C2D48] tabular-nums"
                >
                  {tour.departures.map((dep) => (
                    <option key={dep.id} value={dep.id} disabled={dep.seatsRemaining === 0}>
                      {dep.label} ({dep.dayOfWeek}) · Còn {dep.seatsRemaining} chỗ
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={!selectedDep || selectedDep.seatsRemaining === 0}
                onClick={() => selectedDep && onBook(tour, selectedDep.id)}
                className="w-full py-3 text-sm font-semibold text-white bg-[#D94E28] hover:bg-[#BF401E] disabled:bg-slate-300 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
              >
                {selectedDep && selectedDep.seatsRemaining > 0
                  ? 'Đặt tour này ngay'
                  : 'Đợt khởi hành đã hết chỗ'}
              </button>

              <p className="text-xs text-slate-500 text-center leading-relaxed">
                Giữ chỗ trực tuyến không mất phí. Nhân viên xác nhận trong 30 phút làm việc.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
