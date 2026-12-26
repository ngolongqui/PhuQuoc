export type DepartureCity = 'TP. Hồ Chí Minh' | 'Hà Nội' | 'Đà Nẵng' | 'Cần Thơ';
export type TourTier = 'Cao cấp' | 'Tiêu chuẩn' | 'Tiết kiệm' | 'Gia đình';
export type TransportType = 'Máy bay' | 'Máy bay + Cano cao tốc' | 'Tàu cao tốc + Xe du lịch';
export type HotelStars = 3 | 4 | 5;
export type RoomOption = 'standard' | 'single' | 'villa';
export type PaymentMethod = 'qr_transfer' | 'office' | 'card';
export type DestinationRegion = 'Nam Đảo' | 'Bắc Đảo' | 'Trung tâm' | 'Biển & Đảo';

export interface DepartureSchedule {
  id: string;
  date: string; // YYYY-MM-DD
  label: string; // e.g. 28/01/2027
  dayOfWeek: string; // e.g. Thứ Năm
  price: number;
  originalPrice?: number;
  seatsTotal: number;
  seatsRemaining: number;
}

export interface ItineraryDay {
  day: number;
  title: string;
  meals: string;
  description: string;
  highlights: string[];
}

export interface Tour {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  image: string;
  gallery: string[];
  departureCity: DepartureCity;
  durationLabel: string;
  days: number;
  nights: number;
  tier: TourTier;
  hotelStars: HotelStars;
  hotelName: string;
  transport: TransportType;
  airlineOrCarrier: string;
  basePrice: number;
  originalPrice?: number;
  highlights: string[];
  destinationIds: string[];
  departures: DepartureSchedule[];
  itinerary: ItineraryDay[];
  includes: string[];
  excludes: string[];
  notes: string[];
  featured?: boolean;
}

export interface Destination {
  id: string;
  name: string;
  region: DestinationRegion;
  tagline: string;
  description: string;
  image?: string;
  artworkVariant?: 'dinh_cau' | 'vinwonders' | 'pepper_prison';
  bestTime: string;
  address: string;
  ticketInfo: string;
  durationSuggest: string;
  highlights: string[];
  tips: string[];
}

export interface GuestCounts {
  adults: number; // >= 12 tuổi (100%)
  children: number; // 5–11 tuổi (75%)
  toddlers: number; // 2–4 tuổi (35%)
  infants: number; // < 2 tuổi (0%)
}

export interface BookingRecord {
  bookingCode: string;
  tourId: string;
  tourCode: string;
  tourTitle: string;
  departureId: string;
  departureDate: string;
  departureLabel: string;
  departureCity: DepartureCity;
  durationLabel: string;
  guests: GuestCounts;
  seatsBooked: number;
  roomOption: RoomOption;
  promoCode?: string;
  subtotal: number;
  roomSurcharge: number;
  discountAmount: number;
  totalPrice: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  pickupNote: string;
  paymentMethod: PaymentMethod;
  status: 'Chờ xác nhận giữ chỗ' | 'Đã hủy';
  createdAt: string;
}

export interface TourFilters {
  keyword: string;
  departureCity: string;
  departureDate: string;
  duration: string; // 'all' | '3' | '4' | '5'
  tier: string;
  hotelStars: string; // 'all' | '3' | '4' | '5'
  budget: string; // 'all' | 'under6' | '6to9' | 'over9'
  transport: string;
}

export type TourSortOption = 'default' | 'price_asc' | 'price_desc' | 'earliest';
