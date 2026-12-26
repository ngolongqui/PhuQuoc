import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeBookingsCount: number;
  onOpenBookings: () => void;
  onOpenQuickBook: () => void;
}

export function Header({
  activeBookingsCount,
  onOpenBookings,
  onOpenQuickBook,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Tour Phú Quốc', href: '#tours' },
    { label: 'Điểm đến', href: '#destinations' },
    { label: 'Lịch khởi hành', href: '#schedule' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0C2D48] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D48] rounded-sm"
        >
          Ngọc Đảo Travel
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#0C2D48] hover:underline underline-offset-8 decoration-2 decoration-[#D94E28] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D48] rounded-sm"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenBookings}
            className="hover:text-[#0C2D48] hover:underline underline-offset-8 decoration-2 decoration-[#D94E28] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D48] rounded-sm"
          >
            {activeBookingsCount > 0
              ? `Đơn đã đặt (${activeBookingsCount})`
              : 'Đơn đã đặt'}
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuickBook}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#D94E28] hover:bg-[#BF401E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D94E28]"
          >
            Đặt tour ngay
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-slate-700 hover:text-[#0C2D48] hover:bg-slate-100 rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2D48]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 px-2 text-sm font-medium text-slate-700 hover:text-[#0C2D48] hover:bg-slate-50 rounded-md"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBookings();
            }}
            className="w-full text-left py-3 px-2 text-sm font-medium text-slate-700 hover:text-[#0C2D48] hover:bg-slate-50 rounded-md cursor-pointer"
          >
            {activeBookingsCount > 0
              ? `Đơn đã đặt (${activeBookingsCount})`
              : 'Đơn đã đặt'}
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuickBook();
              }}
              className="w-full py-3 text-sm font-semibold text-white bg-[#D94E28] hover:bg-[#BF401E] rounded-md cursor-pointer"
            >
              Đặt tour ngay
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
