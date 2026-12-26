import { useEffect, useMemo, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { DepartureScheduleSection } from './components/DepartureScheduleSection';
import { DestinationDetailModal } from './components/DestinationDetailModal';
import { DestinationsSection } from './components/DestinationsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { MyBookingsDrawer } from './components/MyBookingsDrawer';
import { TourCatalog } from './components/TourCatalog';
import { TourDetailModal } from './components/TourDetailModal';
import { DESTINATIONS, TOURS } from './data/phuQuocData';
import type {
  BookingRecord,
  Destination,
  Tour,
  TourFilters,
  TourSortOption,
} from './types/travel';
import {
  applyBookingsToTours,
  filterTours,
  sortTours,
} from './utils/booking';

const STORAGE_KEY = 'ngoc_dao_travel_bookings_v1';

const DEFAULT_FILTERS: TourFilters = {
  keyword: '',
  departureCity: 'all',
  departureDate: '',
  duration: 'all',
  tier: 'all',
  hotelStars: 'all',
  budget: 'all',
  transport: 'all',
};

function loadSavedBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadSavedBookings());
  const [filters, setFilters] = useState<TourFilters>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<TourSortOption>('default');

  const [detailTourId, setDetailTourId] = useState<string | null>(null);
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [bookingState, setBookingState] = useState<{
    tourId: string;
    departureId?: string;
  } | null>(null);
  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false);

  // Sync bookings to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [bookings]);

  // Close open overlays with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (bookingState) setBookingState(null);
      else if (detailTourId) setDetailTourId(null);
      else if (activeDestination) setActiveDestination(null);
      else if (bookingsDrawerOpen) setBookingsDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingState, detailTourId, activeDestination, bookingsDrawerOpen]);

  // Apply live seat availability from active bookings
  const toursWithAvailability = useMemo(
    () => applyBookingsToTours(TOURS, bookings),
    [bookings]
  );

  const visibleTours = useMemo(() => {
    const filtered = filterTours(toursWithAvailability, filters);
    return sortTours(filtered, sortBy);
  }, [toursWithAvailability, filters, sortBy]);

  const activeBookingsCount = useMemo(
    () => bookings.filter((b) => b.status !== 'Đã hủy').length,
    [bookings]
  );

  const detailTour: Tour | undefined = detailTourId
    ? toursWithAvailability.find((t) => t.id === detailTourId)
    : undefined;

  const updateFilters = (patch: Partial<TourFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSortBy('default');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleConfirmBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = (bookingCode: string) => {
    setBookings((prev) =>
      prev.map((item) =>
        item.bookingCode === bookingCode ? { ...item, status: 'Đã hủy' } : item
      )
    );
  };

  const openBooking = (tour: Tour, departureId?: string) => {
    setDetailTourId(null);
    setActiveDestination(null);
    setBookingsDrawerOpen(false);
    setBookingState({ tourId: tour.id, departureId });
  };

  const openQuickBook = () => {
    const firstTour = toursWithAvailability[0];
    if (firstTour) openBooking(firstTour);
  };

  const relatedToursForDestination = useMemo(() => {
    if (!activeDestination) return [];
    return toursWithAvailability.filter((t) =>
      t.destinationIds.includes(activeDestination.id)
    );
  }, [activeDestination, toursWithAvailability]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      <Header
        activeBookingsCount={activeBookingsCount}
        onOpenBookings={() => setBookingsDrawerOpen(true)}
        onOpenQuickBook={openQuickBook}
      />

      <main className="flex-1">
        <HeroSearch
          filters={filters}
          onChange={updateFilters}
          onSubmitSearch={() => scrollToSection('tours')}
          tourCount={toursWithAvailability.length}
        />

        <TourCatalog
          tours={visibleTours}
          totalTours={toursWithAvailability.length}
          filters={filters}
          sortBy={sortBy}
          onFilterChange={updateFilters}
          onResetFilters={resetFilters}
          onSortChange={setSortBy}
          onSelectTourDetail={(tour) => setDetailTourId(tour.id)}
          onBookTour={openBooking}
        />

        <DestinationsSection
          destinations={DESTINATIONS}
          onSelectDestination={(dest) => setActiveDestination(dest)}
        />

        <DepartureScheduleSection
          tours={toursWithAvailability}
          onBookDeparture={openBooking}
          onViewTour={(tour) => setDetailTourId(tour.id)}
        />
      </main>

      <Footer
        onOpenBookings={() => setBookingsDrawerOpen(true)}
        onOpenQuickBook={openQuickBook}
      />

      {detailTour && (
        <TourDetailModal
          tour={detailTour}
          destinations={DESTINATIONS}
          onClose={() => setDetailTourId(null)}
          onBook={(tour, depId) => openBooking(tour, depId)}
          onOpenDestination={(dest) => {
            setDetailTourId(null);
            setActiveDestination(dest);
          }}
        />
      )}

      {activeDestination && (
        <DestinationDetailModal
          destination={activeDestination}
          relatedTours={relatedToursForDestination}
          onClose={() => setActiveDestination(null)}
          onSelectTour={(tour) => {
            setActiveDestination(null);
            setDetailTourId(tour.id);
          }}
          onBookTour={(tour) => openBooking(tour)}
        />
      )}

      {bookingState && (
        <BookingModal
          tours={toursWithAvailability}
          initialTourId={bookingState.tourId}
          initialDepartureId={bookingState.departureId}
          existingCodes={bookings.map((b) => b.bookingCode)}
          onClose={() => setBookingState(null)}
          onConfirmBooking={handleConfirmBooking}
          onOpenMyBookings={() => {
            setBookingState(null);
            setBookingsDrawerOpen(true);
          }}
        />
      )}

      {bookingsDrawerOpen && (
        <MyBookingsDrawer
          bookings={bookings}
          onClose={() => setBookingsDrawerOpen(false)}
          onCancelBooking={handleCancelBooking}
          onExploreTours={() => {
            setBookingsDrawerOpen(false);
            scrollToSection('tours');
          }}
        />
      )}
    </div>
  );
}
