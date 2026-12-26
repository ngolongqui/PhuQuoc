import type { Destination, Tour } from '../types/travel';
import heroImage from '../assets/images/hero_phu_quoc_sunset_1798261874495.jpg';
import kissBridgeImage from '../assets/images/dest_kiss_bridge_1798261877298.jpg';
import honThomImage from '../assets/images/dest_hon_thom_cable_1798261876696.jpg';
import baiSaoImage from '../assets/images/dest_bai_sao_1798261879319.jpg';
import grandWorldImage from '../assets/images/dest_grand_world_1798261876365.jpg';
import anThoiImage from '../assets/images/dest_an_thoi_islands_1798261878929.jpg';

// Import ảnh qua Vite để tự tạo URL đúng cho cả AI Studio và GitHub Pages
// (website được triển khai dưới đường dẫn con /PhuQuoc/).
export const HERO_IMAGE = heroImage;

const IMG_KISS_BRIDGE = kissBridgeImage;
const IMG_HON_THOM = honThomImage;
const IMG_BAI_SAO = baiSaoImage;
const IMG_GRAND_WORLD = grandWorldImage;
const IMG_AN_THOI = anThoiImage;

export const DESTINATIONS: Destination[] = [
  {
    id: 'cau-hon-sunset-town',
    name: 'Cầu Hôn & Thị Trấn Hoàng Hôn',
    region: 'Nam Đảo',
    tagline: 'Biểu tượng kiến trúc đón hoàng hôn đẹp nhất Nam Đảo Phú Quốc',
    description:
      'Lấy cảm hứng từ câu chuyện tình Ngưu Lang – Chức Nữ, Cầu Hôn (Kiss Bridge) gồm hai nhánh cầu vươn ra biển khơi cách nhau đúng 30 cm — nơi ánh mặt trời buông xuống giữa hai nhịp cầu mỗi buổi chiều. Xung quanh là Thị trấn Hoàng Hôn (Sunset Town) mang sắc màu Địa Trung Hải với tháp đồng hồ, quảng trường biển và những con dốc lát đá nhìn thẳng ra vịnh An Thới.',
    image: IMG_KISS_BRIDGE,
    bestTime: '16:30 – 19:00 (đẹp nhất vào mùa khô tháng 11 – tháng 4)',
    address: 'Phường An Thới, TP. Phú Quốc, Kiên Giang',
    ticketInfo: 'Tham quan thị trấn miễn phí; vé lên Cầu Hôn khoảng 50.000 – 100.000 ₫/khách',
    durationSuggest: '2 – 3 giờ',
    highlights: [
      'Ngắm khoảnh khắc mặt trời chạm giữa hai nhánh Cầu Hôn',
      'Dạo phố Địa Trung Hải và tháp đồng hồ Venice cao 75m',
      'Xem show nhạc nước – pháo hoa nghệ thuật Kiss of the Sea buổi tối',
      'Thưởng thức ẩm thực ven biển và cà phê rooftop ngắm vịnh',
    ],
    tips: [
      'Nên có mặt tại cầu trước 17:00 để chọn được góc chụp ánh sáng vàng dịu.',
      'Mang giày đế thấp hoặc sneaker vì khu phố có nhiều bậc thang và dốc đá.',
      'Nếu dự định xem show pháo hoa, đặt chỗ trước tại nhà hàng hướng biển.',
    ],
  },
  {
    id: 'cap-treo-hon-thom',
    name: 'Cáp Treo Hòn Thơm & Công Viên Nước',
    region: 'Nam Đảo',
    tagline: 'Tuyến cáp treo ba dây vượt biển dài 7.899,9m nhìn toàn cảnh An Thới',
    description:
      'Hành trình trên cabin kính từ ga An Thới băng qua Hòn Dừa, Hòn Rỏi đến Hòn Thơm mở ra khung cảnh 360 độ mặt biển xanh ngọc bích, làng chài neo đậu thuyền gỗ và những rạn san hô ẩn hiện dưới làn nước trong. Cập bến đảo Hòn Thơm là bãi biển rợp bóng dừa cùng tổ hợp vui chơi giải trí Aquatopia Water Park.',
    image: IMG_HON_THOM,
    bestTime: '08:30 – 16:00 (nắng sáng giúp nước biển lên màu ngọc đẹp nhất)',
    address: 'Ga Ánh Dương, Bãi Đất Đỏ, An Thới, Phú Quốc',
    ticketInfo: 'Combo cáp treo khứ hồi & công viên nước từ 650.000 ₫/người lớn',
    durationSuggest: '4 – 6 giờ',
    highlights: [
      'Trải nghiệm tuyến cáp treo 3 dây vượt biển giữ kỷ lục Guinness',
      'Vui chơi hơn 20 trò cảm giác mạnh tại công viên nước Aquatopia',
      'Tắm biển Bãi Trào hoang sơ và dùng buffet hải sản tại nhà hàng Mango',
      'Chụp ảnh toàn cảnh vịnh An Thới từ đài quan sát trên đảo',
    ],
    tips: [
      'Cáp treo thường nghỉ bảo trì ngắn vào buổi trưa (11:30 – 13:30), nên sắp xếp giờ đi/về hợp lý.',
      'Chuẩn bị đồ bơi, khăn tắm và túi chống nước cho điện thoại.',
    ],
  },
  {
    id: 'bai-sao',
    name: 'Bãi Sao Phú Quốc',
    region: 'Biển & Đảo',
    tagline: 'Dải cát trắng mịn hình lưỡi liềm và mặt nước cạn êm ả quanh năm',
    description:
      'Được mệnh danh là một trong những bãi biển đẹp nhất Đảo Ngọc, Bãi Sao dài hơn 7 km ôm theo bờ vịnh khuất gió. Bờ cát trắng mịn như kem, mặt biển êm phẳng và hàng dừa nghiêng mình ra sát mép nước tạo nên không gian thư giãn lý tưởng cho gia đình có trẻ nhỏ và các cặp đôi.',
    image: IMG_BAI_SAO,
    bestTime: '07:00 – 10:30 hoặc 15:30 – 17:30 (tháng 11 – tháng 4)',
    address: 'Ấp Bãi Sao, phường An Thới, Phú Quốc',
    ticketInfo: 'Miễn phí ra vào bãi biển; thuê ghế dù nghỉ ngơi từ 50.000 – 100.000 ₫',
    durationSuggest: '2 – 4 giờ',
    highlights: [
      'Tắm biển trong vắt, mực nước cạn an toàn cho trẻ em',
      'Chèo SUP, kayak và chụp ảnh cùng hàng dừa nghiêng sát biển',
      'Thưởng thức gỏi cá trích, nhum nướng mỡ hành và ghẹ Hàm Ninh tươi ngon',
      'Lối đi ven biển yên tĩnh, ít sóng lớn cả trong mùa gió Tây Nam',
    ],
    tips: [
      'Buổi sáng sớm bãi rất vắng và ánh sáng mặt trời chiếu thẳng xuống làn nước trong.',
      'Nên mang kem chống nắng thân thiện rạn san hô và mũ rộng vành.',
    ],
  },
  {
    id: 'grand-world',
    name: 'Grand World — Thành Phố Không Ngủ',
    region: 'Bắc Đảo',
    tagline: 'Tổ hợp kiến trúc Venice, bảo tàng gấu Teddy và lễ hội ánh sáng về đêm',
    description:
      'Nằm trong siêu quần thể Phú Quốc United Center tại Bãi Dài, Grand World hoạt động sôi động suốt ngày đêm với dòng kênh đào lấy cảm hứng từ Venice, những dãy shophouse rực rỡ sắc màu, công trình Huyền thoại Tre ấn tượng và show diễn thực cảnh Tinh hoa Việt Nam tái hiện văn hóa truyền thống.',
    image: IMG_GRAND_WORLD,
    bestTime: '16:00 – 22:00 (lên đèn đẹp nhất từ sau 18:00)',
    address: 'Khu Bãi Dài, xã Gành Dầu, TP. Phú Quốc',
    ticketInfo: 'Tham quan tự do miễn phí; vé thuyền Gondola & show Tinh hoa Việt Nam mua riêng',
    durationSuggest: '3 – 5 giờ',
    highlights: [
      'Du ngoạn thuyền Gondola dọc kênh đào Venice đầy ánh đèn',
      'Chiêm ngưỡng công trình kiến trúc tre Huyền thoại Tre đồ sộ',
      'Khám phá Bảo tàng Gấu Teddy và công viên nghệ thuật Urban Park',
      'Thưởng thức show nhạc nước Sắc màu Venice miễn phí vào mỗi tối',
    ],
    tips: [
      'Đi từ khoảng 16:00 để chụp ảnh cả lúc trời còn sáng lẫn khi phố lên đèn lung linh.',
      'Có xe điện trung chuyển miễn phí VinBus kết nối từ trung tâm Dương Đông.',
    ],
  },
  {
    id: 'quan-dao-an-thoi',
    name: 'Quần Đảo An Thới & Hòn Móng Tay',
    region: 'Biển & Đảo',
    tagline: 'Hành trình cano lặn ngắm san hô qua Hòn Mây Rút, Gầm Ghì và Móng Tay',
    description:
      'Phía Nam Phú Quốc quy tụ hơn 15 hòn đảo lớn nhỏ với hệ sinh thái san hô đa dạng bậc nhất vịnh Thái Lan. Tour cano 3 – 4 đảo đưa du khách qua Hòn Móng Tay hoang sơ, Hòn Gầm Ghì nước trong thấu đáy lý tưởng để lặn ống thở, và Hòn Mây Rút Ngoài dùng bữa trưa hải sản tươi ngay bên bãi cát.',
    image: IMG_AN_THOI,
    bestTime: '08:00 – 15:30 (tháng 10 – tháng 5 biển êm và tầm nhìn dưới nước tốt)',
    address: 'Cảng Vịnh Đầm / Cảng An Thới, Nam Phú Quốc',
    ticketInfo: 'Đi theo tour cano ghép hoặc thuê riêng từ 700.000 ₫/khách bao gồm ăn trưa',
    durationSuggest: '5 – 7 giờ',
    highlights: [
      'Lặn ống thở (snorkeling) ngắm san hô tự nhiên tại Hòn Gầm Ghì',
      'Chụp ảnh flycam, ván SUP trên mặt nước ngọc tại Hòn Móng Tay',
      'Thư giãn võng dừa và ăn trưa hải sản tại Hòn Mây Rút',
      'Có thể kết hợp đi bộ dưới đáy biển (Seawalker) tại Công viên San hô',
    ],
    tips: [
      'Khách dễ say sóng nên uống thuốc chống say trước 30 phút khi lên cano.',
      'Không dẫm đạp lên rạn san hô hoặc mang sinh vật biển về đất liền.',
    ],
  },
  {
    id: 'cho-dem-dinh-cau',
    name: 'Dinh Cậu & Chợ Đêm Dương Đông',
    region: 'Trung tâm',
    tagline: 'Không gian tâm linh trăm năm bên ghềnh đá và thiên đường hải sản đêm',
    description:
      'Tọa lạc trên mỏm đá hướng ra biển ngay cửa sông Dương Đông, Dinh Cậu là điểm tựa tinh thần của ngư dân Đảo Ngọc từ thế kỷ XX. Cách đó chỉ vài phút đi bộ là Chợ đêm Phú Quốc nhộn nhịp với hàng trăm gian hàng hải sản tươi sống, kem cuộn, kẹo chỉ, đậu phộng Chou Chou và đặc sản nước mắm, tiêu đen.',
    artworkVariant: 'dinh_cau',
    bestTime: '17:00 – 21:30 (vừa ngắm hoàng hôn Dinh Cậu, vừa dạo chợ đêm)',
    address: 'Khu phố 2, phường Dương Đông, TP. Phú Quốc',
    ticketInfo: 'Miễn phí tham quan',
    durationSuggest: '2 – 3 giờ',
    highlights: [
      'Ngắm hoàng hôn buông thẳng trên mặt biển từ thềm đá Dinh Cậu',
      'Thưởng thức hải sản tươi nướng ngay tại quầy: tôm mũ ni, nhum, ốc hương',
      'Mua đặc sản chính gốc: tiêu sọ, rượu sim, muối tiêu và hạt điều',
      'Đi bộ hít gió biển dọc bờ kè và cầu đi bộ Nguyễn Trung Trực',
    ],
    tips: [
      'Hỏi kỹ giá theo trọng lượng (kg) trước khi gọi món hải sản tại chợ đêm.',
      'Giữ tư trang cẩn thận vào các tối cuối tuần khi lượng khách khá đông.',
    ],
  },
  {
    id: 'vinwonders-safari',
    name: 'VinWonders & Vinpearl Safari',
    region: 'Bắc Đảo',
    tagline: 'Công viên chủ đề lớn nhất Việt Nam & vườn thú bán hoang dã đầu tiên',
    description:
      'Phù hợp cho cả gia đình và nhóm bạn trẻ: buổi sáng trải nghiệm xe buýt chuyên dụng "nhốt người thả thú" giữa không gian rừng nhiệt đới rộng 380 ha tại Vinpearl Safari; buổi chiều bùng nổ năng lượng tại công viên chủ đề VinWonders với cung điện Hải Vương hình rùa khổng lồ và hàng chục đường trượt hiện đại.',
    artworkVariant: 'vinwonders',
    bestTime: '09:00 – 18:00 (nên đi Safari buổi sáng khi thời tiết còn mát)',
    address: 'Khu Bãi Dài, xã Gành Dầu, TP. Phú Quốc',
    ticketInfo: 'Combo 2 khu trong 1 ngày khoảng 1.350.000 – 1.500.000 ₫/người lớn',
    durationSuggest: 'Trọn 1 ngày',
    highlights: [
      'Cho hươu cao cổ ăn tại nhà hàng Giraffe và xem biểu diễn chim nhiệt đới',
      'Khám phá thủy cung Cung điện Hải Vương thuộc top 5 lớn nhất thế giới',
      'Trải nghiệm trò chơi cảm giác mạnh tại Thế giới Phiêu Lưu',
      'Xem show ONCE trình diễn lửa, nước và ánh sáng lúc 19:00',
    ],
    tips: [
      'Mang giày thể thao thoáng khí và chai nước cá nhân khi di chuyển nhiều.',
      'Kiểm tra khung giờ cho thú ăn và show diễn để không bỏ lỡ.',
    ],
  },
  {
    id: 'nha-tu-vuon-tieu',
    name: 'Di Tích Nhà Tù & Vườn Tiêu Phú Quốc',
    region: 'Nam Đảo',
    tagline: 'Dấu ấn lịch sử hào hùng kết hợp trải nghiệm làng nghề truyền thống',
    description:
      'Trên trục đường nối Dương Đông về Nam Đảo, du khách dừng chân tưởng niệm tại Di tích lịch sử Nhà tù Phú Quốc (Trại giam tù binh chiến tranh) — nơi lưu giữ nhiều hiện vật và tư liệu lịch sử quý giá. Ngay trên đường đi là các vườn tiêu xanh mướt, cơ sở ủ nước mắm thùng gỗ bời lời và xưởng rượu sim đặc trưng.',
    artworkVariant: 'pepper_prison',
    bestTime: '08:00 – 11:30 hoặc 14:00 – 16:30',
    address: '350 Nguyễn Văn Cừ, An Thới & Khu Tượng, Phú Quốc',
    ticketInfo: 'Miễn phí tham quan (nên đăng ký hướng dẫn viên thuyết minh tại chỗ)',
    durationSuggest: '1,5 – 2 giờ',
    highlights: [
      'Lắng nghe câu chuyện kiên cường tại khu di tích quốc gia đặc biệt',
      'Tham quan vườn tiêu xanh chín đỏ, học quy trình hái và phơi tiêu thủ công',
      'Tìm hiểu phương pháp ủ chượp cá cơm truyền thống trong thùng gỗ lớn',
      'Nếm thử nước mắm cốt độ đạm cao và rượu sim rừng ủ tự nhiên',
    ],
    tips: [
      'Ăn mặc lịch sự khi vào tham quan khu di tích lịch sử.',
      'Nước mắm mua làm quà nên chọn chai đóng gói chuẩn hành lý ký gửi máy bay.',
    ],
  },
];

export const TOURS: Tour[] = [
  {
    id: 'pq-4n3d-lux',
    code: 'NDSGN874',
    title: 'Phú Quốc: Thị Trấn Hoàng Hôn – Cầu Hôn – Cáp Treo Hòn Thơm – Grand World (Khách Sạn 5 Sao)',
    subtitle: 'Trải nghiệm trọn vẹn hai miền Nam & Bắc đảo, nghỉ dưỡng chuẩn 5 sao ven biển',
    image: IMG_KISS_BRIDGE,
    gallery: [IMG_KISS_BRIDGE, IMG_HON_THOM, IMG_GRAND_WORLD, IMG_BAI_SAO],
    departureCity: 'TP. Hồ Chí Minh',
    durationLabel: '4 ngày 3 đêm',
    days: 4,
    nights: 3,
    tier: 'Cao cấp',
    hotelStars: 5,
    hotelName: 'Pullman / Novotel Phú Quốc Resort 5*',
    transport: 'Máy bay',
    airlineOrCarrier: 'Vietnam Airlines khứ hồi',
    basePrice: 8990000,
    originalPrice: 9890000,
    featured: true,
    highlights: [
      'Bay khứ hồi Vietnam Airlines kèm 23kg hành lý ký gửi',
      'Check-in Cầu Hôn (Kiss Bridge) và Thị trấn Hoàng Hôn lúc chiều tà',
      'Trải nghiệm cáp treo Hòn Thơm vượt biển & Công viên nước Aquatopia',
      'Khám phá Grand World, du ngoạn kênh Venice và show ánh sáng đêm',
    ],
    destinationIds: ['cau-hon-sunset-town', 'cap-treo-hon-thom', 'bai-sao', 'grand-world', 'cho-dem-dinh-cau'],
    departures: [
      { id: 'd1-1', date: '2027-01-14', label: '14/01/2027', dayOfWeek: 'Thứ Năm', price: 8990000, originalPrice: 9890000, seatsTotal: 20, seatsRemaining: 6 },
      { id: 'd1-2', date: '2027-01-21', label: '21/01/2027', dayOfWeek: 'Thứ Năm', price: 8990000, originalPrice: 9890000, seatsTotal: 20, seatsRemaining: 11 },
      { id: 'd1-3', date: '2027-02-04', label: '04/02/2027', dayOfWeek: 'Thứ Năm', price: 9490000, seatsTotal: 24, seatsRemaining: 15 },
      { id: 'd1-4', date: '2027-02-18', label: '18/02/2027', dayOfWeek: 'Thứ Năm', price: 9290000, seatsTotal: 20, seatsRemaining: 8 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'TP.HCM – Phú Quốc – Dinh Cậu – Chợ Đêm Dương Đông',
        meals: 'Trưa, Tối',
        description:
          'Xe và hướng dẫn viên đón Quý khách tại sân bay Tân Sơn Nhất làm thủ tục bay đi Phú Quốc. Đến Đảo Ngọc, xe đưa đoàn tham quan Chùa Sư Muôn, vườn tiêu truyền thống và nhận phòng resort 5 sao nghỉ ngơi. Buổi chiều viếng Dinh Cậu ngắm hoàng hôn, dùng bữa tối hải sản và tự do dạo Chợ đêm Phú Quốc.',
        highlights: ['Nhận phòng resort 5 sao', 'Hoàng hôn Dinh Cậu', 'Ẩm thực Chợ đêm Dương Đông'],
      },
      {
        day: 2,
        title: 'Nam Đảo – Cáp Treo Hòn Thơm – Bãi Sao – Cầu Hôn',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Sau bữa sáng buffet tại khách sạn, đoàn di chuyển xuống ga Ánh Dương trải nghiệm cáp treo Hòn Thơm ba dây vượt biển và vui chơi tại công viên nước Aquatopia. Buổi trưa dùng buffet tại đảo. Chiều ghé Bãi Sao tắm biển cát trắng, sau đó về Thị trấn Hoàng Hôn dạo bước trên Cầu Hôn và ngắm pháo hoa bên bờ biển.',
        highlights: ['Cáp treo Hòn Thơm khứ hồi', 'Công viên nước Aquatopia', 'Tắm biển Bãi Sao', 'Check-in Cầu Hôn'],
      },
      {
        day: 3,
        title: 'Bắc Đảo – Grand World Thành Phố Không Ngủ',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Buổi sáng tự do thư giãn tại hồ bơi vô cực và bãi biển riêng của resort, hoặc tự chọn tham gia Vinpearl Safari. Buổi chiều khởi hành lên Bắc Đảo khám phá Grand World: tham quan Huyền thoại Tre, Bảo tàng Gấu Teddy, dạo phố kênh đào Venice và thưởng thức show nhạc nước Sắc màu Venice rực rỡ.',
        highlights: ['Nghỉ dưỡng tự do tại resort', 'Kênh đào Venice & Huyền thoại Tre', 'Show Sắc màu Venice'],
      },
      {
        day: 4,
        title: 'Nhà Thùng Nước Mắm – Mua Sắm Đặc Sản – TP.HCM',
        meals: 'Sáng, Trưa',
        description:
          'Dùng bữa sáng, trả phòng khách sạn. Đoàn ghé cơ sở ủ nước mắm thùng gỗ truyền thống và xưởng rượu sim rừng mua quà về cho người thân. Sau bữa trưa, xe đưa đoàn ra sân bay Phú Quốc đáp chuyến bay về lại TP.HCM. Kết thúc hành trình tốt đẹp.',
        highlights: ['Nhà thùng nước mắm cổ truyền', 'Tiễn sân bay Phú Quốc'],
      },
    ],
    includes: [
      'Vé máy bay khứ hồi TP.HCM – Phú Quốc (bao gồm 7kg xách tay + 23kg ký gửi)',
      '03 đêm lưu trú resort 5 sao tiêu chuẩn 2 khách/phòng (phòng đôi hoặc 2 giường đơn)',
      'Các bữa ăn chính theo chương trình (thực đơn hải sản & 1 bữa buffet Hòn Thơm)',
      'Vé cáp treo Hòn Thơm khứ hồi, công viên nước Aquatopia và vé Cầu Hôn',
      'Xe du lịch đời mới đưa đón theo lịch trình, hướng dẫn viên kinh nghiệm suốt tuyến',
      'Bảo hiểm du lịch trong nước mức bồi thường tối đa 150.000.000 ₫/vụ',
    ],
    excludes: [
      'Chi phí cá nhân, nước uống gọi thêm, giặt ủi, minibar tại khách sạn',
      'Phụ thu phòng đơn (áp dụng cho khách đi 1 mình muốn ngủ riêng)',
      'Vé thuyền Gondola Grand World, show Kiss of the Sea và vé Safari/VinWonders tự chọn',
      'Thuế VAT theo quy định hiện hành (nếu xuất hóa đơn công ty)',
    ],
    notes: [
      'Quý khách vui lòng mang CCCD bản gốc còn hạn hoặc hộ chiếu để làm thủ tục bay.',
      'Trẻ em dưới 14 tuổi đi máy bay cần mang giấy khai sinh bản chính hoặc bản sao trích lục.',
      'Giờ bay và thứ tự các điểm tham quan có thể điều chỉnh linh hoạt nhưng vẫn đảm bảo đầy đủ điểm.',
    ],
  },
  {
    id: 'pq-3n2d-han',
    code: 'NDHAN392',
    title: 'Phú Quốc: Hà Nội – Cáp Treo Hòn Thơm – Cầu Hôn – Bãi Sao',
    subtitle: 'Lịch trình gọn nhẹ cuối tuần từ Hà Nội, cân bằng biển xanh và nghỉ dưỡng',
    image: IMG_HON_THOM,
    gallery: [IMG_HON_THOM, IMG_KISS_BRIDGE, IMG_BAI_SAO],
    departureCity: 'Hà Nội',
    durationLabel: '3 ngày 2 đêm',
    days: 3,
    nights: 2,
    tier: 'Tiêu chuẩn',
    hotelStars: 4,
    hotelName: 'Seashells / Mường Thanh Luxury Phú Quốc 4*',
    transport: 'Máy bay',
    airlineOrCarrier: 'Vietnam Airlines / Bamboo Airways',
    basePrice: 7490000,
    originalPrice: 8200000,
    highlights: [
      'Bay thẳng từ Nội Bài đến Phú Quốc chỉ hơn 2 giờ',
      'Trải nghiệm cáp treo Hòn Thơm và tắm biển Bãi Sao trắng mịn',
      'Dạo bước ngắm hoàng hôn tại Cầu Hôn – Thị trấn Hoàng Hôn',
      'Lưu trú khách sạn 4 sao ngay trung tâm Dương Đông gần biển',
    ],
    destinationIds: ['cap-treo-hon-thom', 'cau-hon-sunset-town', 'bai-sao', 'cho-dem-dinh-cau', 'nha-tu-vuon-tieu'],
    departures: [
      { id: 'd2-1', date: '2027-01-16', label: '16/01/2027', dayOfWeek: 'Thứ Bảy', price: 7490000, originalPrice: 8200000, seatsTotal: 18, seatsRemaining: 5 },
      { id: 'd2-2', date: '2027-01-23', label: '23/01/2027', dayOfWeek: 'Thứ Bảy', price: 7490000, originalPrice: 8200000, seatsTotal: 18, seatsRemaining: 12 },
      { id: 'd2-3', date: '2027-02-06', label: '06/02/2027', dayOfWeek: 'Thứ Bảy', price: 7890000, seatsTotal: 20, seatsRemaining: 9 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Hà Nội – Phú Quốc – Vườn Tiêu – Dinh Cậu',
        meals: 'Trưa, Tối',
        description:
          'Hướng dẫn viên đón đoàn tại sân bay Nội Bài làm thủ tục chuyến bay sáng đi Phú Quốc. Đến nơi dùng cơm trưa với đặc sản gỏi cá trích, tham quan vườn tiêu Khu Tượng, nhận phòng khách sạn 4 sao. Chiều viếng Dinh Cậu và tự do thưởng thức hải sản tại chợ đêm Dương Đông.',
        highlights: ['Bay thẳng từ Hà Nội', 'Gỏi cá trích đặc sản', 'Hoàng hôn Dinh Cậu'],
      },
      {
        day: 2,
        title: 'Di Tích Nhà Tù – Bãi Sao – Cáp Treo Hòn Thơm – Cầu Hôn',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Khởi hành về Nam Đảo, dâng hương tưởng niệm tại Di tích Nhà tù Phú Quốc. Tiếp tục tắm biển Bãi Sao và dùng bữa trưa ven biển. Buổi chiều đi cáp treo Hòn Thơm ngắm toàn cảnh quần đảo An Thới từ trên cao, sau đó trở lại Thị trấn Hoàng Hôn tham quan Cầu Hôn.',
        highlights: ['Di tích Nhà tù Phú Quốc', 'Bãi Sao cát trắng', 'Cáp treo Hòn Thơm', 'Cầu Hôn'],
      },
      {
        day: 3,
        title: 'Mua Sắm Đặc Sản – Tắm Biển – Hà Nội',
        meals: 'Sáng, Trưa',
        description:
          'Quý khách tự do tắm biển sáng và dùng buffet tại khách sạn. Trả phòng, ghé cơ sở ngọc trai và nước mắm Phú Quốc tham quan, mua sắm quà biếu. Sau bữa trưa, xe đưa đoàn ra sân bay bay về Hà Nội.',
        highlights: ['Cơ sở nuôi cấy ngọc trai', 'Đặc sản chính gốc Đảo Ngọc'],
      },
    ],
    includes: [
      'Vé máy bay khứ hồi Hà Nội – Phú Quốc (20kg ký gửi)',
      '02 đêm khách sạn 4 sao gần biển trung tâm Dương Đông',
      'Ăn sáng buffet và 05 bữa ăn chính đặc sản địa phương',
      'Vé cáp treo Hòn Thơm khứ hồi và vé tham quan Cầu Hôn',
      'Xe đời mới, hướng dẫn viên nhiệt tình và bảo hiểm du lịch',
    ],
    excludes: [
      'Chi phí đồ uống, dịch vụ cá nhân và phụ thu phòng đơn',
      'Chi phí tự chọn xem show pháo hoa buổi tối',
      'Thuế VAT nếu có nhu cầu xuất hóa đơn',
    ],
    notes: [
      'Có mặt tại quầy làm thủ tục sân bay Nội Bài trước giờ bay tối thiểu 120 phút.',
      'Thích hợp cho kỳ nghỉ cuối tuần 3 ngày không tốn nhiều ngày phép.',
    ],
  },
  {
    id: 'pq-4n3d-family',
    code: 'NDSGN878',
    title: 'Phú Quốc Gia Đình: VinWonders – Vinpearl Safari – Grand World – Bãi Sao',
    subtitle: 'Thiết kế riêng cho gia đình có trẻ nhỏ, nhịp đi thư thái, vui chơi trọn gói',
    image: IMG_GRAND_WORLD,
    gallery: [IMG_GRAND_WORLD, IMG_BAI_SAO, IMG_KISS_BRIDGE],
    departureCity: 'TP. Hồ Chí Minh',
    durationLabel: '4 ngày 3 đêm',
    days: 4,
    nights: 3,
    tier: 'Gia đình',
    hotelStars: 5,
    hotelName: 'Vinholidays Fiesta / Melia Vinpearl 5*',
    transport: 'Máy bay',
    airlineOrCarrier: 'Vietnam Airlines / Vietravel Airlines',
    basePrice: 8290000,
    originalPrice: 8990000,
    highlights: [
      'Đã bao gồm combo vé Vinpearl Safari & VinWonders trọn ngày',
      'Xe đưa đón tận cửa khu vui chơi, hạn chế đi bộ xa cho trẻ nhỏ và người lớn tuổi',
      'Khám phá Grand World về đêm với show Sắc màu Venice miễn phí',
      'Tắm biển Bãi Sao nước cạn êm ái và tham quan vườn tiêu, xưởng nước mắm',
    ],
    destinationIds: ['vinwonders-safari', 'grand-world', 'bai-sao', 'cho-dem-dinh-cau'],
    departures: [
      { id: 'd3-1', date: '2027-01-17', label: '17/01/2027', dayOfWeek: 'Chủ Nhật', price: 8290000, originalPrice: 8990000, seatsTotal: 24, seatsRemaining: 9 },
      { id: 'd3-2', date: '2027-01-31', label: '31/01/2027', dayOfWeek: 'Chủ Nhật', price: 8490000, seatsTotal: 24, seatsRemaining: 14 },
      { id: 'd3-3', date: '2027-02-14', label: '14/02/2027', dayOfWeek: 'Chủ Nhật', price: 8890000, seatsTotal: 20, seatsRemaining: 7 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'TP.HCM – Phú Quốc – Grand World Thành Phố Không Ngủ',
        meals: 'Trưa, Tối',
        description:
          'Bay đến Phú Quốc, xe đưa thẳng về khu nghỉ dưỡng Bắc Đảo. Chiều dạo chơi Grand World, tham quan Bảo tàng Gấu Teddy (tự chọn) và công trình Huyền thoại Tre. Tối dùng bữa tại phố Venice và xem trình diễn nhạc nước ngoài trời.',
        highlights: ['Nghỉ dưỡng Bắc Đảo', 'Grand World & kênh Venice', 'Show nhạc nước buổi tối'],
      },
      {
        day: 2,
        title: 'Vinpearl Safari – Thủy Cung Hải Vương – VinWonders',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Buổi sáng cả gia đình đi xe buýt chuyên dụng khám phá thế giới động vật bán hoang dã tại Vinpearl Safari và cho hươu cao cổ ăn. Chiều vui chơi tại VinWonders, tham quan Cung điện Hải Vương mát mẻ và thưởng thức show ánh sáng ONCE lúc 19:00.',
        highlights: ['Vinpearl Safari buổi sáng', 'Thủy cung Cung điện Hải Vương', 'Show ONCE'],
      },
      {
        day: 3,
        title: 'Dương Đông – Bãi Sao – Chợ Đêm Phú Quốc',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Rời Bắc Đảo về trung tâm, ghé thăm vườn tiêu và tắm biển Bãi Sao nước cạn êm dịu. Buổi tối thưởng thức bữa tiệc hải sản gia đình và dạo Chợ đêm Dương Đông mua đặc sản.',
        highlights: ['Tắm biển Bãi Sao an toàn cho bé', 'Vườn tiêu truyền thống', 'Chợ đêm'],
      },
      {
        day: 4,
        title: 'Dinh Cậu – Xưởng Nước Mắm – Bay Về TP.HCM',
        meals: 'Sáng, Trưa',
        description:
          'Sáng tham quan Dinh Cậu và cơ sở nước mắm thùng gỗ cổ truyền. Trả phòng, dùng bữa trưa và ra sân bay Phú Quốc về lại TP.HCM.',
        highlights: ['Dinh Cậu', 'Tiễn sân bay'],
      },
    ],
    includes: [
      'Vé máy bay khứ hồi TP.HCM – Phú Quốc (gồm hành lý ký gửi)',
      '03 đêm lưu trú resort/khách sạn chuẩn 5 sao',
      'Combo vé vào cổng Vinpearl Safari & VinWonders',
      'Các bữa ăn tiêu chuẩn gia đình theo lịch trình',
      'Xe đưa đón, hướng dẫn viên thân thiện với trẻ em và bảo hiểm du lịch',
    ],
    excludes: [
      'Chi phí cá nhân, xe điện nội khu ngoài gói và trò chơi tính phí riêng',
      'Phụ thu phòng đơn và thuế VAT',
    ],
    notes: [
      'Nên mang theo nón, kem chống nắng và áo khoác nhẹ khi tham quan thủy cung.',
      'Có hỗ trợ xe đẩy cho bé dưới 3 tuổi khi báo trước lúc đặt tour.',
    ],
  },
  {
    id: 'pq-3n2d-canothoi',
    code: 'NDSGN891',
    title: 'Phú Quốc: Cano 4 Đảo An Thới – Lặn Ngắm San Hô – Bãi Sao – Cầu Hôn',
    subtitle: 'Dành cho tín đồ biển xanh: khám phá Hòn Móng Tay, Gầm Ghì, Mây Rút & quay flycam',
    image: IMG_AN_THOI,
    gallery: [IMG_AN_THOI, IMG_BAI_SAO, IMG_KISS_BRIDGE],
    departureCity: 'TP. Hồ Chí Minh',
    durationLabel: '3 ngày 2 đêm',
    days: 3,
    nights: 2,
    tier: 'Tiết kiệm',
    hotelStars: 3,
    hotelName: 'Khách sạn 3* trung tâm Dương Đông gần biển',
    transport: 'Máy bay + Cano cao tốc',
    airlineOrCarrier: 'Vietjet Air + Cano SB hiện đại',
    basePrice: 5490000,
    originalPrice: 6190000,
    highlights: [
      'Cano cao tốc tham quan 4 hòn đảo đẹp nhất vịnh An Thới',
      'Trang bị đầy đủ kính lặn, áo phao và chụp ảnh/quay flycam trên ván SUP',
      'Bữa trưa hải sản 8 món tươi sống ngay trên Hòn Mây Rút',
      'Check-in hoàng hôn Cầu Hôn và dạo phố Địa Trung Hải',
    ],
    destinationIds: ['quan-dao-an-thoi', 'bai-sao', 'cau-hon-sunset-town', 'cho-dem-dinh-cau'],
    departures: [
      { id: 'd4-1', date: '2027-01-15', label: '15/01/2027', dayOfWeek: 'Thứ Sáu', price: 5490000, originalPrice: 6190000, seatsTotal: 16, seatsRemaining: 4 },
      { id: 'd4-2', date: '2027-01-22', label: '22/01/2027', dayOfWeek: 'Thứ Sáu', price: 5490000, originalPrice: 6190000, seatsTotal: 16, seatsRemaining: 10 },
      { id: 'd4-3', date: '2027-02-05', label: '05/02/2027', dayOfWeek: 'Thứ Sáu', price: 5690000, seatsTotal: 16, seatsRemaining: 11 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'TP.HCM – Phú Quốc – Dinh Cậu – Chợ Đêm',
        meals: 'Trưa, Tối',
        description:
          'Bay đến Phú Quốc, nhận phòng khách sạn 3 sao gần biển Dương Đông. Buổi chiều tự do tắm biển hoặc dạo bãi Trường, viếng Dinh Cậu ngắm hoàng hôn và khám phá chợ đêm.',
        highlights: ['Nhận phòng trung tâm', 'Dinh Cậu', 'Chợ đêm Dương Đông'],
      },
      {
        day: 2,
        title: 'Cano Khám Phá Quần Đảo An Thới – Lặn San Hô – Cầu Hôn',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Xuống cảng An Thới lên cano cao tốc vượt sóng ghé Hòn Móng Tay, Hòn Gầm Ghì (lặn ống thở ngắm rạn san hô tự nhiên) và Hòn Mây Rút Ngoài dùng bữa trưa hải sản & chụp ảnh SUP/flycam. Chiều cập bờ di chuyển sang Thị trấn Hoàng Hôn đón hoàng hôn trên Cầu Hôn.',
        highlights: ['Lặn san hô Hòn Gầm Ghì', 'Hòn Móng Tay & Mây Rút', 'Ảnh SUP & Flycam miễn phí', 'Cầu Hôn'],
      },
      {
        day: 3,
        title: 'Bãi Sao – Nhà Thùng Nước Mắm – TP.HCM',
        meals: 'Sáng, Trưa',
        description:
          'Sáng tham quan Bãi Sao tắm biển thư giãn và chụp ảnh hàng dừa nghiêng. Trả phòng, mua sắm đặc sản nước mắm, tiêu đen trước khi ra sân bay về TP.HCM.',
        highlights: ['Bãi Sao', 'Đặc sản Phú Quốc'],
      },
    ],
    includes: [
      'Vé máy bay khứ hồi TP.HCM – Phú Quốc (7kg xách tay + 20kg ký gửi)',
      '02 đêm khách sạn 3 sao sạch đẹp trung tâm Dương Đông',
      'Cano cao tốc tham quan 3–4 đảo, kính lặn, áo phao, chụp ảnh SUP & flycam',
      'Các bữa ăn theo chương trình (gồm 1 bữa trưa hải sản trên đảo)',
      'Hướng dẫn viên bản địa, nước uống và bảo hiểm du lịch',
    ],
    excludes: [
      'Vé dịch vụ đi bộ dưới đáy biển (Seawalker) và trò chơi dù bay, mô tô nước',
      'Chi phí cá nhân, phụ thu phòng đơn và thuế VAT',
    ],
    notes: [
      'Khách có bệnh tim mạch hoặc huyết áp cao nên thông báo trước khi tham gia lặn san hô.',
      'Lịch trình đảo có thể thay đổi linh hoạt theo thời tiết để đảm bảo an toàn.',
    ],
  },
  {
    id: 'pq-4n3d-dad',
    code: 'NDDAD512',
    title: 'Phú Quốc: Đà Nẵng – Bãi Sao – Thị Trấn Hoàng Hôn – Đảo An Thới',
    subtitle: 'Kết nối miền Trung đến Đảo Ngọc với trọn gói vé bay, cano và resort 4 sao',
    image: IMG_BAI_SAO,
    gallery: [IMG_BAI_SAO, IMG_AN_THOI, IMG_KISS_BRIDGE, IMG_HON_THOM],
    departureCity: 'Đà Nẵng',
    durationLabel: '4 ngày 3 đêm',
    days: 4,
    nights: 3,
    tier: 'Tiêu chuẩn',
    hotelStars: 4,
    hotelName: 'Sonaga Beach / Novotel khu Bãi Trường 4*',
    transport: 'Máy bay + Cano cao tốc',
    airlineOrCarrier: 'Vietnam Airlines',
    basePrice: 8590000,
    highlights: [
      'Khởi hành thuận tiện từ sân bay Quốc tế Đà Nẵng',
      'Kết hợp hài hòa cả tour cano đảo Nam Phú Quốc lẫn cáp treo Hòn Thơm',
      'Nghỉ dưỡng 4 sao sát biển Bãi Trường với hồ bơi rộng lớn',
      'Thưởng thức ẩm thực bản địa đặc sắc mỗi ngày',
    ],
    destinationIds: ['bai-sao', 'quan-dao-an-thoi', 'cau-hon-sunset-town', 'cap-treo-hon-thom', 'nha-tu-vuon-tieu'],
    departures: [
      { id: 'd5-1', date: '2027-01-19', label: '19/01/2027', dayOfWeek: 'Thứ Ba', price: 8590000, seatsTotal: 18, seatsRemaining: 7 },
      { id: 'd5-2', date: '2027-02-02', label: '02/02/2027', dayOfWeek: 'Thứ Ba', price: 8590000, seatsTotal: 18, seatsRemaining: 13 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Đà Nẵng – Phú Quốc – Bãi Trường – Dinh Cậu',
        meals: 'Trưa, Tối',
        description:
          'Tập trung tại sân bay Đà Nẵng đáp chuyến bay đi Phú Quốc. Đến nơi ăn trưa, nhận phòng resort 4 sao sát biển Bãi Trường nghỉ ngơi. Chiều viếng Dinh Cậu và dạo chợ đêm Dương Đông.',
        highlights: ['Resort sát biển Bãi Trường', 'Dinh Cậu'],
      },
      {
        day: 2,
        title: 'Tour Cano Quần Đảo An Thới – Cầu Hôn',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Cano đưa đoàn khám phá Hòn Móng Tay, Hòn Gầm Ghì lặn ngắm san hô và dùng bữa trưa tại Hòn Mây Rút. Chiều ghé Thị trấn Hoàng Hôn dạo phố Địa Trung Hải và ngắm hoàng hôn Cầu Hôn.',
        highlights: ['Cano 3 đảo An Thới', 'Lặn ngắm san hô', 'Thị trấn Hoàng Hôn'],
      },
      {
        day: 3,
        title: 'Di Tích Nhà Tù – Bãi Sao – Cáp Treo Hòn Thơm',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Tham quan Di tích Nhà tù Phú Quốc và tắm biển Bãi Sao buổi sáng. Chiều trải nghiệm cáp treo Hòn Thơm vượt biển và tự do tắm biển, vui chơi công viên nước.',
        highlights: ['Nhà tù Phú Quốc', 'Bãi Sao', 'Cáp treo Hòn Thơm'],
      },
      {
        day: 4,
        title: 'Mua Sắm Đặc Sản – Đà Nẵng',
        meals: 'Sáng, Trưa',
        description:
          'Tự do thư giãn buổi sáng tại hồ bơi resort. Trả phòng, ghé nhà thùng nước mắm, cơ sở rượu sim rồi ra sân bay về Đà Nẵng.',
        highlights: ['Thư giãn resort', 'Đặc sản mang về'],
      },
    ],
    includes: [
      'Vé máy bay khứ hồi Đà Nẵng – Phú Quốc (hành lý ký gửi 23kg)',
      '03 đêm resort 4 sao sát biển Bãi Trường',
      'Cano cao tốc khám phá quần đảo An Thới và vé cáp treo Hòn Thơm',
      'Các bữa ăn trọn gói theo chương trình và bảo hiểm du lịch',
    ],
    excludes: [
      'Đồ uống gọi thêm, chi phí cá nhân và phụ thu phòng đơn',
      'Vé show Kiss of the Sea và các hoạt động biển tự chọn',
    ],
    notes: [
      'Khuyến nghị mang đồ bơi, kính mát, nón rộng vành và dép đi biển.',
      'Hướng dẫn viên sẽ hỗ trợ làm thủ tục bay và ký gửi hành lý nước mắm đúng quy định.',
    ],
  },
  {
    id: 'pq-3n2d-cantho',
    code: 'NDVCA208',
    title: 'Phú Quốc: Cần Thơ – Rạch Giá – Grand World – Bãi Sao – Cầu Hôn',
    subtitle: 'Tuyến đường biển Tây tiết kiệm, trải nghiệm tàu cao tốc hiện đại vượt vịnh',
    image: IMG_KISS_BRIDGE,
    gallery: [IMG_KISS_BRIDGE, IMG_GRAND_WORLD, IMG_BAI_SAO],
    departureCity: 'Cần Thơ',
    durationLabel: '3 ngày 2 đêm',
    days: 3,
    nights: 2,
    tier: 'Tiết kiệm',
    hotelStars: 3,
    hotelName: 'Khách sạn 3* Dương Đông trung tâm',
    transport: 'Tàu cao tốc + Xe du lịch',
    airlineOrCarrier: 'Tàu cao tốc Phú Quốc Express',
    basePrice: 4390000,
    originalPrice: 4890000,
    highlights: [
      'Khởi hành từ Cần Thơ, di chuyển tàu cao tốc hiện đại từ cảng Rạch Giá',
      'Giá trọn gói tiết kiệm nhưng đầy đủ điểm nổi bật Nam & Bắc Đảo',
      'Check-in cả Grand World về đêm lẫn Cầu Hôn lúc hoàng hôn',
      'Phù hợp cho nhóm bạn trẻ và đoàn công ty miền Tây',
    ],
    destinationIds: ['grand-world', 'bai-sao', 'cau-hon-sunset-town', 'nha-tu-vuon-tieu', 'cho-dem-dinh-cau'],
    departures: [
      { id: 'd6-1', date: '2027-01-20', label: '20/01/2027', dayOfWeek: 'Thứ Tư', price: 4390000, originalPrice: 4890000, seatsTotal: 28, seatsRemaining: 12 },
      { id: 'd6-2', date: '2027-02-03', label: '03/02/2027', dayOfWeek: 'Thứ Tư', price: 4390000, originalPrice: 4890000, seatsTotal: 28, seatsRemaining: 18 },
      { id: 'd6-3', date: '2027-02-17', label: '17/02/2027', dayOfWeek: 'Thứ Tư', price: 4590000, seatsTotal: 28, seatsRemaining: 16 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Cần Thơ – Rạch Giá – Phú Quốc – Grand World',
        meals: 'Trưa, Tối',
        description:
          'Xe đón đoàn tại trung tâm Cần Thơ di chuyển xuống bến tàu Rạch Giá, lên tàu cao tốc Phú Quốc Express vượt biển khoảng 2 giờ 15 phút. Cập bến Bãi Vòng, dùng bữa trưa, nhận phòng. Chiều tối tham quan Grand World và xem show Sắc màu Venice.',
        highlights: ['Tàu cao tốc Phú Quốc Express', 'Grand World về đêm'],
      },
      {
        day: 2,
        title: 'Di Tích Nhà Tù – Bãi Sao – Thị Trấn Hoàng Hôn – Cầu Hôn',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Tham quan vườn tiêu, xưởng nước mắm và Di tích lịch sử Nhà tù Phú Quốc. Buổi trưa tắm biển nghỉ ngơi tại Bãi Sao. Chiều về Thị trấn Hoàng Hôn dạo phố Địa Trung Hải và ngắm hoàng hôn tại Cầu Hôn.',
        highlights: ['Di tích Nhà tù', 'Bãi Sao', 'Cầu Hôn'],
      },
      {
        day: 3,
        title: 'Dinh Cậu – Rạch Giá – Cần Thơ',
        meals: 'Sáng, Trưa',
        description:
          'Sáng tham quan Dinh Cậu, mua đặc sản Đảo Ngọc làm quà. Trả phòng, ra cảng Bãi Vòng lên tàu cao tốc về lại Rạch Giá, xe đón đưa về điểm hẹn ban đầu tại Cần Thơ.',
        highlights: ['Dinh Cậu', 'Mua sắm đặc sản'],
      },
    ],
    includes: [
      'Xe du lịch đưa đón tuyến Cần Thơ – Rạch Giá khứ hồi',
      'Vé tàu cao tốc khứ hồi Rạch Giá – Phú Quốc (ghế tiêu chuẩn)',
      '02 đêm khách sạn 3 sao trung tâm Dương Đông',
      'Ăn uống theo chương trình, hướng dẫn viên và bảo hiểm du lịch',
    ],
    excludes: [
      'Vé cáp treo Hòn Thơm, Safari/VinWonders tự chọn',
      'Chi phí cá nhân, phụ thu phòng đơn và thuế VAT',
    ],
    notes: [
      'Quý khách mang theo CCCD khi làm thủ tục lên tàu cao tốc.',
      'Chuyến tàu có thể điều chỉnh theo thông báo cảng vụ khi biển động.',
    ],
  },
  {
    id: 'pq-5n4d-royal',
    code: 'NDSGN910',
    title: 'Phú Quốc Nghỉ Dưỡng 5N4Đ: Trọn Vẹn Nam – Bắc Đảo & Đảo An Thới',
    subtitle: 'Hành trình chậm rãi đầy đủ nhất: resort 5 sao, cáp treo, cano 4 đảo, Safari & Grand World',
    image: IMG_BAI_SAO,
    gallery: [IMG_BAI_SAO, IMG_KISS_BRIDGE, IMG_HON_THOM, IMG_GRAND_WORLD, IMG_AN_THOI],
    departureCity: 'TP. Hồ Chí Minh',
    durationLabel: '5 ngày 4 đêm',
    days: 5,
    nights: 4,
    tier: 'Cao cấp',
    hotelStars: 5,
    hotelName: 'JW Marriott / Premier Residences 5*',
    transport: 'Máy bay + Cano cao tốc',
    airlineOrCarrier: 'Vietnam Airlines khứ hồi',
    basePrice: 11890000,
    originalPrice: 12990000,
    highlights: [
      'Nghỉ dưỡng 4 đêm tại khu resort 5 sao bãi biển riêng Nam Phú Quốc',
      'Bao gồm trọn gói: Cáp treo Hòn Thơm, Cano 4 đảo, Vinpearl Safari & Grand World',
      'Lịch trình chậm rãi, mỗi buổi chiều có thời gian tận hưởng biển và spa resort',
      'Đoàn nhỏ tối đa 16 khách, hướng dẫn viên chăm sóc chu đáo',
    ],
    destinationIds: [
      'cau-hon-sunset-town',
      'cap-treo-hon-thom',
      'bai-sao',
      'quan-dao-an-thoi',
      'grand-world',
      'vinwonders-safari',
      'cho-dem-dinh-cau',
    ],
    departures: [
      { id: 'd7-1', date: '2027-01-25', label: '25/01/2027', dayOfWeek: 'Thứ Hai', price: 11890000, originalPrice: 12990000, seatsTotal: 16, seatsRemaining: 6 },
      { id: 'd7-2', date: '2027-02-08', label: '08/02/2027', dayOfWeek: 'Thứ Hai', price: 12190000, seatsTotal: 16, seatsRemaining: 10 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'TP.HCM – Phú Quốc – Check-in Resort 5 Sao',
        meals: 'Trưa, Tối',
        description:
          'Bay đến Phú Quốc bằng Vietnam Airlines, xe riêng đưa đoàn về resort 5 sao tại khu Nam Đảo. Tự do tắm biển riêng, hồ bơi và thưởng thức bữa tối lãng mạn.',
        highlights: ['Resort 5 sao biển riêng', 'Nhận phòng thư giãn'],
      },
      {
        day: 2,
        title: 'Cano Quần Đảo An Thới – Bãi Sao',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Ngày khám phá biển đảo: đi cano cao tốc qua Hòn Móng Tay, Hòn Gầm Ghì lặn ngắm san hô, ăn trưa hải sản tại Hòn Mây Rút. Chiều ghé Bãi Sao tắm biển êm dịu.',
        highlights: ['Cano 3–4 đảo An Thới', 'Lặn ngắm san hô', 'Bãi Sao'],
      },
      {
        day: 3,
        title: 'Cáp Treo Hòn Thơm – Cầu Hôn – Show Hoàng Hôn',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Sáng đi cáp treo Hòn Thơm và vui chơi Aquatopia. Chiều về Thị trấn Hoàng Hôn tham quan Cầu Hôn, thưởng thức bữa tối nhìn ra biển và ngắm pháo hoa.',
        highlights: ['Cáp treo Hòn Thơm', 'Cầu Hôn & Thị trấn Hoàng Hôn'],
      },
      {
        day: 4,
        title: 'Vinpearl Safari – Grand World Bắc Đảo',
        meals: 'Sáng, Trưa, Tối',
        description:
          'Khởi hành lên Bắc Đảo tham quan Vinpearl Safari vào buổi sáng mát mẻ. Chiều dạo chơi Grand World, đi thuyền Venice và thưởng thức show Sắc màu Venice.',
        highlights: ['Vinpearl Safari', 'Grand World'],
      },
      {
        day: 5,
        title: 'Dinh Cậu – Nước Mắm Truyền Thống – TP.HCM',
        meals: 'Sáng, Trưa',
        description:
          'Sáng thư giãn tại resort, trả phòng, tham quan Dinh Cậu và cơ sở sản xuất nước mắm truyền thống. Dùng bữa trưa rồi ra sân bay về TP.HCM.',
        highlights: ['Dinh Cậu', 'Tiễn sân bay'],
      },
    ],
    includes: [
      'Vé máy bay khứ hồi Vietnam Airlines (23kg ký gửi)',
      '04 đêm resort 5 sao biển riêng Nam Phú Quốc',
      'Trọn gói vé cáp treo Hòn Thơm, cano 4 đảo, vé Cầu Hôn và Vinpearl Safari',
      'Ẩm thực cao cấp xuyên suốt hành trình và bảo hiểm mức 200.000.000 ₫/vụ',
    ],
    excludes: [
      'Dịch vụ spa, minibar, chi phí cá nhân ngoài chương trình',
      'Phụ thu phòng đơn và thuế VAT',
    ],
    notes: [
      'Đoàn giới hạn tối đa 16 khách để đảm bảo trải nghiệm thư thái nhất.',
      'Hỗ trợ sắp xếp phòng liền kề cho gia đình hoặc nhóm bạn đi cùng.',
    ],
  },
];
