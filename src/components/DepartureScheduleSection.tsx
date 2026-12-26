import type { Tour } from '../types/travel';
import { formatVND } from '../utils/booking';

interface DepartureScheduleSectionProps {
  tours: Tour[];
  onBookDeparture: (tour: Tour, departureId: string) => void;
  onViewTour: (tour: Tour) => void;
}

export function DepartureScheduleSection({
  tours,
  onBookDeparture,
  onViewTour,
}: DepartureScheduleSectionProps) {
  const rows = tours
    .flatMap((tour) =>
      tour.departures.map((dep) => ({
        tour,
        dep,
      }))
    )
    .sort((a, b) => a.dep.date.localeCompare(b.dep.date))
    .slice(0, 10);

  return (
    <section id="schedule" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="mb-8">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0C2D48] tracking-tight mb-2">
          Lịch khởi hành sắp tới
        </h2>
        <p className="text-sm sm:text-base text-slate-600">
          Bảng tổng hợp các đợt khởi hành gần nhất từ TP.HCM, Hà Nội, Đà Nẵng và Cần Thơ. Số chỗ cập nhật ngay sau khi giữ chỗ trực tuyến.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3.5 px-4">Mã tour</th>
                <th className="py-3.5 px-4">Chương trình</th>
                <th className="py-3.5 px-4">Nơi khởi hành</th>
                <th className="py-3.5 px-4">Ngày đi</th>
                <th className="py-3.5 px-4">Thời gian</th>
                <th className="py-3.5 px-4 text-right">Còn nhận</th>
                <th className="py-3.5 px-4 text-right">Giá / khách</th>
                <th className="py-3.5 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {rows.map(({ tour, dep }) => (
                <tr
                  key={`${tour.id}-${dep.id}`}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-3.5 px-4 font-semibold text-[#0C2D48] tabular-nums whitespace-nowrap">
                    {tour.code}
                  </td>
                  <td className="py-3.5 px-4 max-w-[300px]">
                    <button
                      type="button"
                      onClick={() => onViewTour(tour)}
                      className="text-left font-medium text-slate-800 hover:text-[#D94E28] transition-colors line-clamp-1 cursor-pointer"
                    >
                      {tour.title}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                    {tour.departureCity}
                  </td>
                  <td className="py-3.5 px-4 text-slate-900 tabular-nums whitespace-nowrap">
                    {dep.label}{' '}
                    <span className="text-xs text-slate-500">({dep.dayOfWeek})</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                    {tour.durationLabel}
                  </td>
                  <td className="py-3.5 px-4 text-right tabular-nums whitespace-nowrap">
                    <span
                      className={
                        dep.seatsRemaining === 0
                          ? 'text-slate-400'
                          : dep.seatsRemaining <= 5
                          ? 'text-[#D94E28] font-semibold'
                          : 'text-[#0D6E6E] font-medium'
                      }
                    >
                      {dep.seatsRemaining > 0 ? `${dep.seatsRemaining} chỗ` : 'Hết chỗ'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-bold text-[#D94E28] tabular-nums whitespace-nowrap">
                    {formatVND(dep.price)}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      disabled={dep.seatsRemaining === 0}
                      onClick={() => onBookDeparture(tour, dep.id)}
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0C2D48] hover:bg-[#16486E] disabled:bg-slate-300 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
                    >
                      {dep.seatsRemaining > 0 ? 'Giữ chỗ' : 'Đã kín'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
