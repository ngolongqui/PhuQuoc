import test from 'node:test';
import assert from 'node:assert/strict';
import { TOURS } from '../data/phuQuocData';
import {
  applyBookingsToTours,
  calculateBookingPrice,
  countBookedSeats,
  filterTours,
  formatVND,
  sortTours,
  validateBookingForm,
} from './booking';
import type { BookingRecord, TourFilters } from '../types/travel';

const emptyFilters: TourFilters = {
  keyword: '',
  departureCity: 'all',
  departureDate: '',
  duration: 'all',
  tier: 'all',
  hotelStars: 'all',
  budget: 'all',
  transport: 'all',
};

test('filterTours narrows by departure city, duration, and keyword with Vietnamese diacritics', () => {
  const fromHanoi = filterTours(TOURS, { ...emptyFilters, departureCity: 'Hà Nội' });
  assert.equal(fromHanoi.length, 1);
  assert.equal(fromHanoi[0].code, 'NDHAN392');

  const fourDays = filterTours(TOURS, { ...emptyFilters, duration: '4' });
  assert.ok(fourDays.every((t) => t.days === 4));
  assert.ok(fourDays.length >= 2);

  // Accent-insensitive search
  const byKeyword = filterTours(TOURS, { ...emptyFilters, keyword: 'cau hon' });
  assert.ok(byKeyword.length >= 3);

  const byBudget = filterTours(TOURS, { ...emptyFilters, budget: 'under6' });
  assert.ok(byBudget.length >= 2);
  assert.ok(byBudget.every((t) => Math.min(...t.departures.map((d) => d.price)) < 6000000));
});

test('sortTours orders correctly by price ascending, descending, and earliest departure', () => {
  const asc = sortTours(TOURS, 'price_asc');
  assert.ok(
    Math.min(...asc[0].departures.map((d) => d.price)) <=
      Math.min(...asc[asc.length - 1].departures.map((d) => d.price))
  );

  const desc = sortTours(TOURS, 'price_desc');
  assert.ok(
    Math.min(...desc[0].departures.map((d) => d.price)) >=
      Math.min(...desc[desc.length - 1].departures.map((d) => d.price))
  );

  const earliest = sortTours(TOURS, 'earliest');
  const firstDate = [...earliest[0].departures].sort((a, b) => a.date.localeCompare(b.date))[0].date;
  const lastDate = [...earliest[earliest.length - 1].departures].sort((a, b) =>
    a.date.localeCompare(b.date)
  )[0].date;
  assert.ok(firstDate <= lastDate);
});

test('calculateBookingPrice handles guest tiers, room surcharges, and promo codes', () => {
  const result = calculateBookingPrice(
    8000000,
    { adults: 2, children: 1, toddlers: 1, infants: 1 },
    'single',
    'phuquoc2026'
  );
  assert.equal(result.adultsTotal, 16000000);
  assert.equal(result.childrenTotal, 6000000);
  assert.equal(result.toddlersTotal, 2800000);
  assert.equal(result.infantsTotal, 0);
  assert.equal(result.subtotal, 24800000);
  assert.equal(result.roomSurcharge, 2900000);
  assert.equal(result.discountAmount, 500000);
  assert.equal(result.totalPrice, 27200000);
  assert.equal(result.promoError, undefined);

  const percentPromo = calculateBookingPrice(
    10000000,
    { adults: 1, children: 0, toddlers: 0, infants: 0 },
    'standard',
    'earlybird'
  );
  assert.equal(percentPromo.discountAmount, 500000);
  assert.equal(percentPromo.totalPrice, 9500000);

  const invalidPromo = calculateBookingPrice(
    5000000,
    { adults: 1, children: 0, toddlers: 0, infants: 0 },
    'standard',
    'BADCODE'
  );
  assert.ok(invalidPromo.promoError);
  assert.equal(invalidPromo.discountAmount, 0);

  const underMinPromo = calculateBookingPrice(
    5000000,
    { adults: 1, children: 0, toddlers: 0, infants: 0 },
    'standard',
    'PHUQUOC2026'
  );
  assert.ok(underMinPromo.promoError);
  assert.equal(underMinPromo.discountAmount, 0);
});

test('countBookedSeats excludes infants from seat allocation', () => {
  assert.equal(countBookedSeats({ adults: 2, children: 1, toddlers: 1, infants: 2 }), 4);
});

test('validateBookingForm catches missing fields, invalid Vietnamese phone, email, and seat overflow', () => {
  const bad = validateBookingForm({
    customerName: 'A',
    customerPhone: '12345',
    customerEmail: 'not-an-email',
    guests: { adults: 4, children: 2, toddlers: 0, infants: 0 },
    seatsRemaining: 5,
  });
  assert.ok(bad.customerName);
  assert.ok(bad.customerPhone);
  assert.ok(bad.customerEmail);
  assert.ok(bad.guests);

  const valid = validateBookingForm({
    customerName: 'Nguyễn Minh Quân',
    customerPhone: '0908 123 456',
    customerEmail: 'quan.nguyen@example.com',
    guests: { adults: 2, children: 1, toddlers: 0, infants: 1 },
    seatsRemaining: 5,
  });
  assert.deepEqual(valid, {});
});

test('applyBookingsToTours deducts active bookings and restores canceled ones', () => {
  const targetTour = TOURS[0];
  const targetDep = targetTour.departures[0];
  const activeBooking: BookingRecord = {
    bookingCode: 'NDT-123456',
    tourId: targetTour.id,
    tourCode: targetTour.code,
    tourTitle: targetTour.title,
    departureId: targetDep.id,
    departureDate: targetDep.date,
    departureLabel: targetDep.label,
    departureCity: targetTour.departureCity,
    durationLabel: targetTour.durationLabel,
    guests: { adults: 2, children: 1, toddlers: 0, infants: 0 },
    seatsBooked: 3,
    roomOption: 'standard',
    subtotal: 20000000,
    roomSurcharge: 0,
    discountAmount: 0,
    totalPrice: 20000000,
    customerName: 'Trần Thu Hà',
    customerPhone: '0912345678',
    customerEmail: 'ha@example.com',
    pickupNote: '',
    paymentMethod: 'qr_transfer',
    status: 'Chờ xác nhận giữ chỗ',
    createdAt: new Date().toISOString(),
  };

  const afterBook = applyBookingsToTours(TOURS, [activeBooking]);
  assert.equal(
    afterBook[0].departures[0].seatsRemaining,
    targetDep.seatsRemaining - 3
  );

  const afterCancel = applyBookingsToTours(TOURS, [{ ...activeBooking, status: 'Đã hủy' }]);
  assert.equal(afterCancel[0].departures[0].seatsRemaining, targetDep.seatsRemaining);
});

test('formatVND renders Vietnamese Dong format cleanly', () => {
  assert.ok(formatVND(8990000).endsWith('₫'));
  assert.ok(formatVND(8990000).includes('8'));
});
