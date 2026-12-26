import { useState } from 'react';
import { CheckCircle2, Minus, Plus, X } from 'lucide-react';
import type {
  BookingRecord,
  GuestCounts,
  PaymentMethod,
  RoomOption,
  Tour,
} from '../types/travel';
import {
  ROOM_OPTIONS,
  calculateBookingPrice,
  countBookedSeats,
  formatVND,
  generateBookingCode,
  validateBookingForm,
  type BookingFormErrors,
} from '../utils/booking';

interface BookingModalProps {
  tours: Tour[];
  initialTourId: string;
  initialDepartureId?: string;
  existingCodes: string[];
  onClose: () => void;
  onConfirmBooking: (booking: BookingRecord) => void;
  onOpenMyBookings: () => void;
}

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; desc: string }[] = [
  {
    id: 'qr_transfer',
    label: 'Chuyển khoản ngân hàng / VietQR',
    desc: 'Nhận thông tin tài khoản ngay sau khi xác nhận giữ chỗ',
  },
  {
    id: 'office',
    label: 'Thanh toán tại văn phòng Ngọc Đảo Travel',
    desc: 'Giữ chỗ miễn phí trong 24 giờ tại TP.HCM, Hà Nội hoặc Phú Quốc',
  },
  {
    id: 'card',
    label: 'Thẻ nội địa ATM / Visa / MasterCard',
    desc: 'Hỗ trợ quẹt thẻ trực tiếp hoặc liên kết thanh toán bảo mật',
  },
];

export function BookingModal({
  tours,
  initialTourId,
  initialDepartureId,
  existingCodes,
  onClose,
  onConfirmBooking,
  onOpenMyBookings,
}: BookingModalProps) {
  const [selectedTourId, setSelectedTourId] = useState(initialTourId || tours[0]?.id || '');
  const activeTour = tours.find((t) => t.id === selectedTourId) ?? tours[0];

  const defaultDepId =
    initialTourId === selectedTourId && initialDepartureId
      ? initialDepartureId
      : activeTour.departures.find((d) => d.seatsRemaining > 0)?.id ??
        activeTour.departures[0]?.id ??
        '';

  const [selectedDepId, setSelectedDepId] = useState(defaultDepId);
  const activeDep =
    activeTour.departures.find((d) => d.id === selectedDepId) ?? activeTour.departures[0];

  const [guests, setGuests] = useState<GuestCounts>({
    adults: 2,
    children: 0,
    toddlers: 0,
    infants: 0,
  });
  const [roomOption, setRoomOption] = useState<RoomOption>('standard');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('qr_transfer');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [pickupNote, setPickupNote] = useState('');
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const unitPrice = activeDep?.price ?? activeTour.basePrice;
  const priceBreakdown = calculateBookingPrice(unitPrice, guests, roomOption, appliedPromo);
  const seatsNeeded = countBookedSeats(guests);

  const handleTourChange = (nextTourId: string) => {
    setSelectedTourId(nextTourId);
    const nextTour = tours.find((t) => t.id === nextTourId);
    if (nextTour) {
      const nextDep =
        nextTour.departures.find((d) => d.seatsRemaining > 0) ?? nextTour.departures[0];
      setSelectedDepId(nextDep?.id ?? '');
    }
    setErrors({});
  };

  const updateGuest = (key: keyof GuestCounts, delta: number) => {
    setGuests((prev) => {
      const min = key === 'adults' ? 1 : 0;
      const next = Math.max(min, Math.min(15, prev[key] + delta));
      return { ...prev, [key]: next };
    });
    setErrors((prev) => ({ ...prev, guests: undefined }));
  };

  const handleApplyPromo = () => {
    setAppliedPromo(promoInput.trim().toUpperCase());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDep) return;

    const validationErrors = validateBookingForm({
      customerName,
      customerPhone,
      customerEmail,
      guests,
      seatsRemaining: activeDep.seatsRemaining,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const booking: BookingRecord = {
      bookingCode: generateBookingCode(existingCodes),
      tourId: activeTour.id,
      tourCode: activeTour.code,
      tourTitle: activeTour.title,
      departureId: activeDep.id,
      departureDate: activeDep.date,
      departureLabel: activeDep.label,
      departureCity: activeTour.departureCity,
      durationLabel: activeTour.durationLabel,
      guests,
      seatsBooked: seatsNeeded,
      roomOption,
      promoCode: priceBreakdown.promoApplied?.code,
      subtotal: priceBreakdown.subtotal,
      roomSurcharge: priceBreakdown.roomSurcharge,
      discountAmount: priceBreakdown.discountAmount,
      totalPrice: priceBreakdown.totalPrice,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      pickupNote: pickupNote.trim(),
      paymentMethod,
      status: 'Chờ xác nhận giữ chỗ',
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(booking);
    setConfirmedBooking(booking);
  };

  const guestRows: { key: keyof GuestCounts; label: string; hint: string }[] = [
    { key: 'adults', label: 'Người lớn', hint: 'Từ 12 tuổi trở lên · 100% giá tour' },
    { key: 'children', label: 'Trẻ em', hint: '5 – 11 tuổi · 75% giá tour' },
    { key: 'toddlers', label: 'Trẻ nhỏ', hint: '2 – 4 tuổi · 35% giá tour' },
    { key: 'infants', label: 'Em bé', hint: 'Dưới 2 tuổi · Miễn phí (không chiếm ghế)' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-slate-200 shrink-0">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#0C2D48]"
            >
              {confirmedBooking ? 'Xác nhận đặt tour thành công' : 'Đặt tour Phú Quốc trực tuyến'}
            </h2>
            {!confirmedBooking && (
              <p className="text-xs text-slate-500 mt-0.5">
                Giữ chỗ nhanh trong 1 phút · Chưa cần thanh toán ngay khi gửi yêu cầu
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu đặt tour"
            className="w-10 h-10 inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-5 sm:p-7">
          {confirmedBooking ? (
            <div className="max-w-xl mx-auto py-4 space-y-6 text-center" data-testid="booking-receipt">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-teal-50 text-[#0D6E6E]">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-1">Mã giữ chỗ của Quý khách</p>
                <p className="text-3xl font-bold text-[#0C2D48] tracking-wide tabular-nums">
                  {confirmedBooking.bookingCode}
                </p>
                <p className="text-xs text-[#0D6E6E] font-medium mt-1.5">
                  Trạng thái: {confirmedBooking.status}
                </p>
              </div>

              <dl className="text-left bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Chương trình</dt>
                  <dd className="font-semibold text-slate-900 text-right max-w-[320px]">
                    {confirmedBooking.tourTitle}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Khởi hành</dt>
                  <dd className="text-slate-900 tabular-nums text-right">
                    {confirmedBooking.departureLabel} · {confirmedBooking.departureCity}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Số lượng khách</dt>
                  <dd className="text-slate-900 tabular-nums text-right">
                    {confirmedBooking.guests.adults} người lớn
                    {confirmedBooking.guests.children > 0 && `, ${confirmedBooking.guests.children} trẻ em`}
                    {confirmedBooking.guests.toddlers > 0 && `, ${confirmedBooking.guests.toddlers} trẻ nhỏ`}
                    {confirmedBooking.guests.infants > 0 && `, ${confirmedBooking.guests.infants} em bé`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Khách liên hệ</dt>
                  <dd className="text-slate-900 text-right">
                    {confirmedBooking.customerName} ({confirmedBooking.customerPhone})
                  </dd>
                </div>
                {confirmedBooking.promoCode && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Ưu đãi ({confirmedBooking.promoCode})</dt>
                    <dd className="text-[#0D6E6E] font-medium tabular-nums">
                      -{formatVND(confirmedBooking.discountAmount)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 pt-3 border-t border-slate-200">
                  <dt className="font-bold text-[#0C2D48]">Tổng thanh toán dự kiến</dt>
                  <dd className="text-lg font-bold text-[#D94E28] tabular-nums">
                    {formatVND(confirmedBooking.totalPrice)}
                  </dd>
                </div>
              </dl>

              <p className="text-sm text-slate-600 leading-relaxed">
                Thông tin đơn đã được lưu trong mục <strong>Đơn đã đặt</strong>. Tư vấn viên Ngọc Đảo Travel sẽ liên hệ qua số{' '}
                <span className="font-semibold tabular-nums">{confirmedBooking.customerPhone}</span> để hoàn tất vé bay và xác nhận dịch vụ.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenMyBookings}
                  className="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold text-white bg-[#0C2D48] hover:bg-[#16486E] rounded-md cursor-pointer"
                >
                  Xem đơn đã đặt
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
                >
                  Quay lại trang chủ
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Inputs */}
              <div className="lg:col-span-7 space-y-6">
                {/* Tour & Departure */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-[#0C2D48] border-b border-slate-200 pb-2">
                    01. Chọn chương trình & ngày khởi hành
                  </h3>
                  <div>
                    <label htmlFor="book-tour" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Chương trình tour
                    </label>
                    <select
                      id="book-tour"
                      value={selectedTourId}
                      onChange={(e) => handleTourChange(e.target.value)}
                      className="w-full h-11 px-3 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48]"
                    >
                      {tours.map((t) => (
                        <option key={t.id} value={t.id}>
                          [{t.code}] {t.departureCity} · {t.durationLabel} — {t.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="book-dep" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Ngày khởi hành
                    </label>
                    <select
                      id="book-dep"
                      value={selectedDepId}
                      onChange={(e) => {
                        setSelectedDepId(e.target.value);
                        setErrors((prev) => ({ ...prev, guests: undefined }));
                      }}
                      className="w-full h-11 px-3 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48] tabular-nums"
                    >
                      {activeTour.departures.map((dep) => (
                        <option key={dep.id} value={dep.id} disabled={dep.seatsRemaining === 0}>
                          {dep.label} ({dep.dayOfWeek}) — Còn {dep.seatsRemaining} chỗ — {formatVND(dep.price)}/khách
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guests */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-[#0C2D48] border-b border-slate-200 pb-2">
                    02. Số lượng hành khách
                  </h3>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg px-4">
                    {guestRows.map((row) => (
                      <div key={row.key} className="py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{row.label}</p>
                          <p className="text-xs text-slate-500">{row.hint}</p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => updateGuest(row.key, -1)}
                            disabled={guests[row.key] <= (row.key === 'adults' ? 1 : 0)}
                            aria-label={`Giảm số lượng ${row.label}`}
                            className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span
                            className="w-6 text-center text-sm font-bold text-slate-900 tabular-nums"
                            aria-live="polite"
                          >
                            {guests[row.key]}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateGuest(row.key, 1)}
                            aria-label={`Tăng số lượng ${row.label}`}
                            className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {errors.guests && (
                    <p role="alert" className="text-xs font-medium text-[#D94E28]">
                      {errors.guests}
                    </p>
                  )}
                </div>

                {/* Room option */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-[#0C2D48] border-b border-slate-200 pb-2">
                    03. Hạng phòng lưu trú
                  </h3>
                  <div className="space-y-2">
                    {(Object.keys(ROOM_OPTIONS) as RoomOption[]).map((key) => {
                      const opt = ROOM_OPTIONS[key];
                      const active = roomOption === key;
                      return (
                        <label
                          key={key}
                          className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                            active
                              ? 'border-[#0C2D48] bg-slate-50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="room-option"
                            checked={active}
                            onChange={() => setRoomOption(key)}
                            className="mt-1 accent-[#0C2D48]"
                          />
                          <div className="text-sm">
                            <p className="font-semibold text-slate-900">{opt.label}</p>
                            <p className="text-xs text-slate-500">{opt.description}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Customer Info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-[#0C2D48] border-b border-slate-200 pb-2">
                    04. Thông tin người đặt tour
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="book-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Họ và tên liên hệ <span className="text-[#D94E28]">*</span>
                      </label>
                      <input
                        id="book-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          setErrors((prev) => ({ ...prev, customerName: undefined }));
                        }}
                        placeholder="Ví dụ: Nguyễn Minh Quân"
                        className="w-full h-11 px-3.5 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48]"
                      />
                      {errors.customerName && (
                        <p role="alert" className="text-xs font-medium text-[#D94E28] mt-1">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="book-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Số điện thoại <span className="text-[#D94E28]">*</span>
                      </label>
                      <input
                        id="book-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => {
                          setCustomerPhone(e.target.value);
                          setErrors((prev) => ({ ...prev, customerPhone: undefined }));
                        }}
                        placeholder="0901234567"
                        className="w-full h-11 px-3.5 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48] tabular-nums"
                      />
                      {errors.customerPhone && (
                        <p role="alert" className="text-xs font-medium text-[#D94E28] mt-1">
                          {errors.customerPhone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="book-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email nhận xác nhận <span className="text-[#D94E28]">*</span>
                      </label>
                      <input
                        id="book-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => {
                          setCustomerEmail(e.target.value);
                          setErrors((prev) => ({ ...prev, customerEmail: undefined }));
                        }}
                        placeholder="email@example.com"
                        className="w-full h-11 px-3.5 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48]"
                      />
                      {errors.customerEmail && (
                        <p role="alert" className="text-xs font-medium text-[#D94E28] mt-1">
                          {errors.customerEmail}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="book-note" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Yêu cầu thêm (điểm đón, ăn chay, xuất hóa đơn...)
                      </label>
                      <textarea
                        id="book-note"
                        rows={2}
                        value={pickupNote}
                        onChange={(e) => setPickupNote(e.target.value)}
                        placeholder="Không bắt buộc"
                        className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D48]"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-[#0C2D48] border-b border-slate-200 pb-2">
                    05. Hình thức thanh toán dự kiến
                  </h3>
                  <div className="space-y-2">
                    {PAYMENT_OPTIONS.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer ${
                          paymentMethod === opt.id
                            ? 'border-[#0C2D48] bg-slate-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment-method"
                          checked={paymentMethod === opt.id}
                          onChange={() => setPaymentMethod(opt.id)}
                          className="mt-1 accent-[#0C2D48]"
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{opt.label}</p>
                          <p className="text-xs text-slate-500">{opt.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sticky Summary */}
              <aside className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 space-y-5 lg:sticky lg:top-0">
                <div>
                  <p className="text-xs font-semibold text-[#0C2D48] mb-1 tabular-nums">
                    {activeTour.code} · {activeTour.durationLabel}
                  </p>
                  <h4 className="text-base font-bold text-slate-900 leading-snug">
                    {activeTour.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1.5 tabular-nums">
                    Khởi hành: {activeDep?.label} ({activeTour.departureCity}) · Còn{' '}
                    {activeDep?.seatsRemaining ?? 0} chỗ
                  </p>
                </div>

                {/* Promo Code */}
                <div className="pt-4 border-t border-slate-200">
                  <label htmlFor="promo-code" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Mã khuyến mãi (PHUQUOC2026 / EARLYBIRD)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="promo-code"
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Nhập mã ưu đãi"
                      className="flex-1 min-w-0 h-10 px-3 text-sm uppercase bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0C2D48]"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="px-4 h-10 text-xs font-semibold text-white bg-[#0C2D48] hover:bg-[#16486E] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Áp dụng
                    </button>
                  </div>
                  {priceBreakdown.promoApplied && (
                    <p className="text-xs font-medium text-[#0D6E6E] mt-1.5">
                      Đã áp dụng {priceBreakdown.promoApplied.code}: {priceBreakdown.promoApplied.label}
                    </p>
                  )}
                  {priceBreakdown.promoError && (
                    <p role="alert" className="text-xs font-medium text-[#D94E28] mt-1.5">
                      {priceBreakdown.promoError}
                    </p>
                  )}
                </div>

                {/* Breakdown */}
                <dl className="space-y-2.5 text-sm border-t border-slate-200 pt-4">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-600">
                      Người lớn ({guests.adults} × {formatVND(unitPrice)})
                    </dt>
                    <dd className="font-medium text-slate-900 tabular-nums">
                      {formatVND(priceBreakdown.adultsTotal)}
                    </dd>
                  </div>
                  {guests.children > 0 && (
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-600">Trẻ em ({guests.children})</dt>
                      <dd className="font-medium text-slate-900 tabular-nums">
                        {formatVND(priceBreakdown.childrenTotal)}
                      </dd>
                    </div>
                  )}
                  {guests.toddlers > 0 && (
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-600">Trẻ nhỏ ({guests.toddlers})</dt>
                      <dd className="font-medium text-slate-900 tabular-nums">
                        {formatVND(priceBreakdown.toddlersTotal)}
                      </dd>
                    </div>
                  )}
                  {priceBreakdown.roomSurcharge > 0 && (
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-600">Phụ thu hạng phòng</dt>
                      <dd className="font-medium text-slate-900 tabular-nums">
                        {formatVND(priceBreakdown.roomSurcharge)}
                      </dd>
                    </div>
                  )}
                  {priceBreakdown.discountAmount > 0 && (
                    <div className="flex justify-between gap-2 text-[#0D6E6E]">
                      <dt>Giảm giá khuyến mãi</dt>
                      <dd className="font-semibold tabular-nums">
                        -{formatVND(priceBreakdown.discountAmount)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between items-baseline gap-2 pt-3 border-t border-slate-200">
                    <dt className="font-bold text-[#0C2D48]">Tổng cộng</dt>
                    <dd
                      data-testid="booking-total"
                      className="text-2xl font-bold text-[#D94E28] tabular-nums"
                    >
                      {formatVND(priceBreakdown.totalPrice)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="submit"
                  disabled={!activeDep || activeDep.seatsRemaining === 0}
                  className="w-full py-3.5 text-sm font-semibold text-white bg-[#D94E28] hover:bg-[#BF401E] disabled:bg-slate-300 disabled:cursor-not-allowed rounded-md transition-colors cursor-pointer"
                >
                  Xác nhận đặt tour ({seatsNeeded} chỗ)
                </button>
              </aside>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
