import { useState } from 'react';
import { X } from 'lucide-react';
import type { BookingRecord } from '../types/travel';
import { formatVND } from '../utils/booking';

interface MyBookingsDrawerProps {
  bookings: BookingRecord[];
  onClose: () => void;
  onCancelBooking: (bookingCode: string) => void;
  onExploreTours: () => void;
}

const PAYMENT_LABEL: Record<BookingRecord['paymentMethod'], string> = {
  qr_transfer: 'Chuyển khoản / VietQR',
  office: 'Thanh toán tại văn phòng',
  card: 'Thẻ nội địa / quốc tế',
};

export function MyBookingsDrawer({
  bookings,
  onClose,
  onCancelBooking,
  onExploreTours,
}: MyBookingsDrawerProps) {
  const [confirmCancelCode, setConfirmCancelCode] = useState<string | null>(null);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="my-bookings-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-lg h-full flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
          <div>
            <h2 id="my-bookings-title" className="font-display text-xl font-bold text-[#0C2D48]">
              Đơn đặt tour của tôi
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              Tổng cộng {bookings.length} đơn lưu trên trình duyệt này
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng danh sách đơn đã đặt"
            className="w-10 h-10 inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-5 sm:p-6 space-y-4">
          {bookings.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <h3 className="font-display text-2xl font-bold text-[#0C2D48]">
                Chưa có đơn đặt tour nào
              </h3>
              <p className="text-sm text-slate-600 max-w-xs mx-auto leading-relaxed">
                Chọn một hành trình Phú Quốc yêu thích và nhấn “Đặt ngay” để giữ chỗ trực tuyến.
              </p>
              <button
                type="button"
                onClick={onExploreTours}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0C2D48] hover:bg-[#16486E] rounded-md cursor-pointer"
              >
                Khám phá tour ngay
              </button>
            </div>
          ) : (
            bookings.map((b) => {
              const isCanceled = b.status === 'Đã hủy';
              const isConfirming = confirmCancelCode === b.bookingCode;

              return (
                <article
                  key={b.bookingCode}
                  className={`border rounded-lg p-4 space-y-3 ${
                    isCanceled ? 'border-slate-200 bg-slate-50 opacity-75' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500 tabular-nums">
                        Mã đơn:{' '}
                        <span className="font-bold text-[#0C2D48]">{b.bookingCode}</span> ·{' '}
                        {b.tourCode}
                      </p>
                      <h3 className="text-sm font-bold text-slate-900 mt-1 leading-snug">
                        {b.tourTitle}
                      </h3>
                    </div>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                        isCanceled ? 'text-slate-500' : 'text-[#0D6E6E]'
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>

                  <dl className="text-xs text-slate-600 space-y-1 border-t border-slate-100 pt-2.5">
                    <div className="flex justify-between gap-2">
                      <dt>Khởi hành</dt>
                      <dd className="text-slate-900 font-medium tabular-nums">
                        {b.departureLabel} ({b.departureCity})
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt>Hành khách</dt>
                      <dd className="text-slate-900 tabular-nums">
                        {b.guests.adults} người lớn
                        {b.guests.children > 0 && `, ${b.guests.children} trẻ em`}
                        {b.guests.toddlers > 0 && `, ${b.guests.toddlers} trẻ nhỏ`}
                        {b.guests.infants > 0 && `, ${b.guests.infants} em bé`}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt>Người đặt</dt>
                      <dd className="text-slate-900">
                        {b.customerName} · {b.customerPhone}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt>Thanh toán</dt>
                      <dd className="text-slate-900">{PAYMENT_LABEL[b.paymentMethod]}</dd>
                    </div>
                  </dl>

                  <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-slate-100">
                    <div>
                      <span className="text-xs text-slate-500 block">Tổng tiền</span>
                      <span className="text-base font-bold text-[#D94E28] tabular-nums">
                        {formatVND(b.totalPrice)}
                      </span>
                    </div>

                    {!isCanceled && !isConfirming && (
                      <button
                        type="button"
                        onClick={() => setConfirmCancelCode(b.bookingCode)}
                        className="px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 hover:border-[#D94E28] hover:text-[#D94E28] rounded-md cursor-pointer"
                      >
                        Hủy đơn
                      </button>
                    )}

                    {!isCanceled && isConfirming && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onCancelBooking(b.bookingCode);
                            setConfirmCancelCode(null);
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#D94E28] hover:bg-[#BF401E] rounded-md cursor-pointer"
                        >
                          Xác nhận hủy
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmCancelCode(null)}
                          className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          Giữ lại
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
