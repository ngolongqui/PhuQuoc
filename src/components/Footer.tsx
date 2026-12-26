interface FooterProps {
  onOpenBookings: () => void;
  onOpenQuickBook: () => void;
}

export function Footer({ onOpenBookings, onOpenQuickBook }: FooterProps) {
  return (
    <footer className="bg-[#081F33] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <p className="font-display text-2xl font-bold text-white">Ngọc Đảo Travel</p>
          <p className="text-sm text-slate-400 leading-relaxed">
            Chuyên trang tour du lịch Phú Quốc trọn gói, lịch khởi hành hàng tuần từ bốn thành phố lớn với lịch trình minh bạch và hỗ trợ địa phương tận tâm.
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <h3 className="font-semibold text-white mb-3">Danh mục</h3>
          <ul className="space-y-2">
            <li>
              <a href="#tours" className="hover:text-white transition-colors">
                Chương trình tour Phú Quốc
              </a>
            </li>
            <li>
              <a href="#destinations" className="hover:text-white transition-colors">
                Điểm đến nổi tiếng
              </a>
            </li>
            <li>
              <a href="#schedule" className="hover:text-white transition-colors">
                Lịch khởi hành sắp tới
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenBookings}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Tra cứu đơn đã đặt
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <h3 className="font-semibold text-white mb-3">Văn phòng đại diện</h3>
          <p className="text-slate-400 leading-relaxed">
            Phú Quốc: 143 Trần Hưng Đạo, phường Dương Đông, TP. Phú Quốc, Kiên Giang.
          </p>
          <p className="text-slate-400 leading-relaxed">
            TP.HCM: 190 Pasteur, phường Võ Thị Sáu, Quận 3.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-semibold text-white">Hỗ trợ tư vấn</h3>
          <p className="text-slate-400">
            Tổng đài: <span className="text-white font-semibold tabular-nums">1900 1839</span>
          </p>
          <p className="text-slate-400">Email: lienhe@ngocdaotravel.vn</p>
          <button
            type="button"
            onClick={onOpenQuickBook}
            className="mt-2 inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#D94E28] hover:bg-[#BF401E] rounded-md transition-colors cursor-pointer"
          >
            Đặt tour trực tuyến
          </button>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© 2026 Ngọc Đảo Travel. Bảo lưu mọi quyền.</p>
          <p>Thông tin giá tour và lịch khởi hành mang tính tham khảo cho đặt chỗ trực tuyến.</p>
        </div>
      </div>
    </footer>
  );
}
