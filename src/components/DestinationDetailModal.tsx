import { Check, X } from 'lucide-react';
import type { Destination, Tour } from '../types/travel';
import { formatVND, getTourMinPrice } from '../utils/booking';
import { DestinationArtwork } from './DestinationArtwork';
import { ResilientImage } from './ResilientImage';

interface DestinationDetailModalProps {
  destination: Destination;
  relatedTours: Tour[];
  onClose: () => void;
  onSelectTour: (tour: Tour) => void;
  onBookTour: (tour: Tour) => void;
}

export function DestinationDetailModal({
  destination,
  relatedTours,
  onClose,
  onSelectTour,
  onBookTour,
}: DestinationDetailModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dest-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-200 shrink-0">
          <div>
            <p className="text-xs text-slate-500 mb-1">
              Khu vực {destination.region} · Thời lượng gợi ý: {destination.durationSuggest}
            </p>
            <h2
              id="dest-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0C2D48]"
            >
              {destination.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thông tin điểm đến"
            className="w-10 h-10 inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-5 sm:p-7 space-y-7">
          <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
            {destination.image ? (
              <ResilientImage
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
            ) : destination.artworkVariant ? (
              <DestinationArtwork variant={destination.artworkVariant} />
            ) : null}
          </div>

          <p className="text-base text-slate-700 leading-relaxed max-w-3xl">
            {destination.description}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 py-4 text-sm">
            <div>
              <dt className="text-xs font-semibold text-slate-500 mb-1">Thời điểm đẹp nhất</dt>
              <dd className="text-slate-900">{destination.bestTime}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 mb-1">Địa chỉ</dt>
              <dd className="text-slate-900">{destination.address}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 mb-1">Thông tin vé</dt>
              <dd className="text-slate-900">{destination.ticketInfo}</dd>
            </div>
          </dl>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-base font-bold text-[#0C2D48] mb-3">
                Trải nghiệm không nên bỏ lỡ
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {destination.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#0D6E6E] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#0C2D48] mb-3">
                Kinh nghiệm tham quan hữu ích
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {destination.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          {relatedTours.length > 0 && (
            <div className="pt-4 border-t border-slate-200">
              <h3 className="font-display text-xl font-bold text-[#0C2D48] mb-4">
                Các tour đi qua {destination.name}
              </h3>
              <div className="space-y-3">
                {relatedTours.map((tour) => (
                  <div
                    key={tour.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#F8FAFC] border border-slate-200 rounded-lg"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 mb-0.5">
                        <span className="font-semibold text-[#0C2D48] tabular-nums">{tour.code}</span> ·{' '}
                        {tour.departureCity} · {tour.durationLabel}
                      </p>
                      <h4 className="text-sm font-bold text-slate-900 line-clamp-1">
                        {tour.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-sm font-bold text-[#D94E28] tabular-nums whitespace-nowrap">
                        {formatVND(getTourMinPrice(tour))}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectTour(tour)}
                        className="px-3 py-1.5 text-xs font-medium text-[#0C2D48] border border-slate-300 bg-white rounded-md hover:border-[#0C2D48] cursor-pointer whitespace-nowrap"
                      >
                        Xem tour
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookTour(tour)}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-[#D94E28] hover:bg-[#BF401E] rounded-md cursor-pointer whitespace-nowrap"
                      >
                        Đặt ngay
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
