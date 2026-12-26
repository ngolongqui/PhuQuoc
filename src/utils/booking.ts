import type {
  BookingRecord,
  GuestCounts,
  RoomOption,
  Tour,
  TourFilters,
  TourSortOption,
} from '../types/travel';

export const CHILD_PRICE_RATE = 0.75;
export const TODDLER_PRICE_RATE = 0.35;
export const INFANT_PRICE_RATE = 0;

export const ROOM_OPTIONS: Record<
  RoomOption,
  { label: string; description: string; surchargePerAdult: number }
> = {
  standard: {
    label: 'Phòng đôi tiêu chuẩn',
    description: '2 khách/phòng (giường đôi hoặc 2 giường đơn)',
    surchargePerAdult: 0,
  },
  single: {
    label: 'Phòng đơn riêng biệt',
    description: 'Phụ thu 1.450.000 ₫ / người lớn cho toàn hành trình',
    surchargePerAdult: 1450000,
  },
  villa: {
    label: 'Nâng hạng Villa hướng biển',
    description: 'Phụ thu 2.200.000 ₫ / người lớn (ưu tiên gần bãi biển)',
    surchargePerAdult: 2200000,
  },
};

export interface PromoInfo {
  code: string;
  label: string;
  type: 'fixed' | 'percent';
  value: number;
  minSubtotal: number;
}

export const PROMO_CODES: Record<string, PromoInfo> = {
  PHUQUOC2026: {
    code: 'PHUQUOC2026',
    label: 'Giảm 500.000 ₫ cho đơn từ 6.000.000 ₫',
    type: 'fixed',
    value: 500000,
    minSubtotal: 6000000,
  },
  EARLYBIRD: {
    code: 'EARLYBIRD',
    label: 'Ưu đãi đặt sớm giảm 5% tổng tiền tour',
    type: 'percent',
    value: 0.05,
    minSubtotal: 0,
  },
};

export function formatVND(amount: number): string {
  return `${Math.round(amount).toLocaleString('vi-VN')} ₫`;
}

export function getTourMinPrice(tour: Tour): number {
  if (tour.departures.length === 0) return tour.basePrice;
  return Math.min(...tour.departures.map((d) => d.price));
}

export function getTourEarliestDate(tour: Tour): string {
  if (tour.departures.length === 0) return '9999-12-31';
  return [...tour.departures].sort((a, b) => a.date.localeCompare(b.date))[0].date;
}

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function filterTours(tours: Tour[], filters: TourFilters): Tour[] {
  const kw = normalizeText(filters.keyword);

  return tours.filter((tour) => {
    if (kw) {
      const haystack = normalizeText(
        `${tour.code} ${tour.title} ${tour.subtitle} ${tour.hotelName} ${tour.highlights.join(' ')}`
      );
      if (!haystack.includes(kw)) return false;
    }

    if (filters.departureCity !== 'all' && tour.departureCity !== filters.departureCity) {
      return false;
    }

    if (filters.duration !== 'all' && String(tour.days) !== filters.duration) {
      return false;
    }

    if (filters.tier !== 'all' && tour.tier !== filters.tier) {
      return false;
    }

    if (filters.hotelStars !== 'all' && String(tour.hotelStars) !== filters.hotelStars) {
      return false;
    }

    if (filters.transport !== 'all') {
      const normalizedTransport = normalizeText(tour.transport);
      if (!normalizedTransport.includes(normalizeText(filters.transport))) return false;
    }

    if (filters.departureDate) {
      const hasDate = tour.departures.some((d) => d.date >= filters.departureDate);
      if (!hasDate) return false;
    }

    const minPrice = getTourMinPrice(tour);
    if (filters.budget === 'under6' && minPrice >= 6000000) return false;
    if (filters.budget === '6to9' && (minPrice < 6000000 || minPrice > 9000000)) return false;
    if (filters.budget === 'over9' && minPrice <= 9000000) return false;

    return true;
  });
}

export function sortTours(tours: Tour[], sortBy: TourSortOption): Tour[] {
  const copy = [...tours];
  switch (sortBy) {
    case 'price_asc':
      return copy.sort((a, b) => getTourMinPrice(a) - getTourMinPrice(b));
    case 'price_desc':
      return copy.sort((a, b) => getTourMinPrice(b) - getTourMinPrice(a));
    case 'earliest':
      return copy.sort((a, b) => getTourEarliestDate(a).localeCompare(getTourEarliestDate(b)));
    default:
      return copy.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }
}

export function countBookedSeats(guests: GuestCounts): number {
  // Infants (<2) sit on lap and do not consume a plane/seat allocation
  return guests.adults + guests.children + guests.toddlers;
}

export interface PriceBreakdown {
  subtotal: number;
  adultsTotal: number;
  childrenTotal: number;
  toddlersTotal: number;
  infantsTotal: number;
  roomSurcharge: number;
  discountAmount: number;
  totalPrice: number;
  promoApplied?: PromoInfo;
  promoError?: string;
}

export function calculateBookingPrice(
  unitPrice: number,
  guests: GuestCounts,
  roomOption: RoomOption,
  rawPromoCode?: string
): PriceBreakdown {
  const adultsTotal = Math.max(0, guests.adults) * unitPrice;
  const childrenTotal = Math.round(Math.max(0, guests.children) * unitPrice * CHILD_PRICE_RATE);
  const toddlersTotal = Math.round(Math.max(0, guests.toddlers) * unitPrice * TODDLER_PRICE_RATE);
  const infantsTotal = 0;

  const subtotal = adultsTotal + childrenTotal + toddlersTotal + infantsTotal;
  const roomSurcharge =
    Math.max(0, guests.adults) * ROOM_OPTIONS[roomOption].surchargePerAdult;

  let discountAmount = 0;
  let promoApplied: PromoInfo | undefined;
  let promoError: string | undefined;

  const cleanedCode = (rawPromoCode ?? '').trim().toUpperCase();
  if (cleanedCode) {
    const promo = PROMO_CODES[cleanedCode];
    if (!promo) {
      promoError = `Mã "${cleanedCode}" không hợp lệ. Thử PHUQUOC2026 hoặc EARLYBIRD.`;
    } else if (subtotal < promo.minSubtotal) {
      promoError = `Mã ${promo.code} áp dụng cho đơn tối thiểu ${formatVND(promo.minSubtotal)}.`;
    } else {
      promoApplied = promo;
      discountAmount =
        promo.type === 'fixed'
          ? promo.value
          : Math.round(subtotal * promo.value);
    }
  }

  const totalPrice = Math.max(0, subtotal + roomSurcharge - discountAmount);

  return {
    subtotal,
    adultsTotal,
    childrenTotal,
    toddlersTotal,
    infantsTotal,
    roomSurcharge,
    discountAmount,
    totalPrice,
    promoApplied,
    promoError,
  };
}

export interface BookingFormInput {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  guests: GuestCounts;
  seatsRemaining: number;
}

export type BookingFormErrors = Partial<
  Record<'customerName' | 'customerPhone' | 'customerEmail' | 'guests', string>
>;

export function validateBookingForm(input: BookingFormInput): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!input.customerName.trim() || input.customerName.trim().length < 2) {
    errors.customerName = 'Vui lòng nhập họ và tên đầy đủ (tối thiểu 2 ký tự).';
  }

  const cleanedPhone = input.customerPhone.replace(/[\s.-]/g, '');
  const vnPhoneRegex = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
  if (!vnPhoneRegex.test(cleanedPhone)) {
    errors.customerPhone = 'Số điện thoại Việt Nam không hợp lệ (ví dụ: 0901234567).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(input.customerEmail.trim())) {
    errors.customerEmail = 'Vui lòng nhập địa chỉ email hợp lệ.';
  }

  if (input.guests.adults < 1) {
    errors.guests = 'Mỗi đơn đặt tour cần tối thiểu 1 người lớn.';
  } else {
    const seatsNeeded = countBookedSeats(input.guests);
    if (seatsNeeded > input.seatsRemaining) {
      errors.guests = `Đợt khởi hành này chỉ còn ${input.seatsRemaining} chỗ trống (bạn đang chọn ${seatsNeeded} chỗ).`;
    }
  }

  return errors;
}

export function generateBookingCode(existingCodes: string[]): string {
  const existingSet = new Set(existingCodes);
  let code = '';
  for (let i = 0; i < 20; i++) {
    const num = Math.floor(100000 + Math.random() * 900000);
    code = `NDT-${num}`;
    if (!existingSet.has(code)) return code;
  }
  return `NDT-${Date.now().toString().slice(-6)}`;
}

export function applyBookingsToTours(baseTours: Tour[], bookings: BookingRecord[]): Tour[] {
  const activeSeatMap = new Map<string, number>();
  for (const b of bookings) {
    if (b.status === 'Đã hủy') continue;
    const key = `${b.tourId}::${b.departureId}`;
    activeSeatMap.set(key, (activeSeatMap.get(key) ?? 0) + b.seatsBooked);
  }

  return baseTours.map((tour) => ({
    ...tour,
    departures: tour.departures.map((dep) => {
      const taken = activeSeatMap.get(`${tour.id}::${dep.id}`) ?? 0;
      return {
        ...dep,
        seatsRemaining: Math.max(0, dep.seatsRemaining - taken),
      };
    }),
  }));
}
