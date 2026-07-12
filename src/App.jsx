import { useState, useEffect } from "react";

const StringDescription = ({ text }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="text-sm text-walnut/70 leading-relaxed">
      <p className={!expanded ? "line-clamp-4" : ""}>{text}</p>
      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-1 text-xs font-semibold text-walnut/50 hover:text-walnut transition-colors underline underline-offset-2"
      >
        {expanded ? "Thu gọn ▲" : "Xem thêm ▼"}
      </button>
    </div>
  );
};

const DescriptionBlock = ({ desc }) => {
  const [expanded, setExpanded] = useState(false);
  const totalLines = 1 + desc.bullets.length * 2;
  const exceeds = totalLines > 5;
  const visibleBullets = exceeds && !expanded ? [] : desc.bullets;

  return (
    <div className="text-sm text-walnut/70 leading-relaxed space-y-3">
      <p>{desc.intro}</p>
      <ul className="space-y-2">
        {visibleBullets.map((b, i) => (
          <li key={i} className="flex gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-walnut/40 shrink-0 mt-[7px]" />
            <span>
              <span className="font-semibold text-walnut/90">{b.title}:</span>{" "}
              {b.body}
            </span>
          </li>
        ))}
      </ul>
      {exceeds && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs font-semibold text-walnut/50 hover:text-walnut transition-colors underline underline-offset-2"
        >
          {expanded ? "Thu gọn ▲" : "Xem thêm ▼"}
        </button>
      )}
    </div>
  );
};

const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const products = [
    {
      id: 1,
      name: "Melamine Đơn Sắc",
      shortDescription: "Xu hướng màu đơn sắc mới nhất",
      longDescription: {
        intro: "Điểm nhấn của 2026 chính là sự lên ngôi của các tông màu Pastel và Muted Colors (màu lặng).",
        bullets: [
          { title: "The Healing Pastels (Sắc màu chữa lành)", body: "Các tone xanh dương nhạt, xanh lá mạ và hồng phấn – mang lại sự yên bình cho không gian." },
          { title: "The Earthy Monochromes (Sắc màu đất)", body: "Các tone beige, nâu đất và xám xi măng – tạo sự vững chãi, ấm cúng." },
          { title: "The Modern Muted (Sắc độ trầm mặc)", body: "Những tone màu đậm nhưng có sắc xám (dusty colors) như xanh navy trầm hoặc xám than – khẳng định sự mạnh mẽ và đẳng cấp cho các không gian thương mại." },
        ],
      },
      image: "https://cdn.hieuvumelamine.com/melamine-don-sac-2.jpg",
    },
    {
      id: 2,
      name: "Melamine Vân Gỗ",
      shortDescription: "Hiệu ứng bề mặt đa dạng tạo độ chân thực tuyệt đối",
      longDescription: "Sử dụng công nghệ in kỹ thuật số tiên tiến, chúng tôi làm nên những tấm Ván công nghiệp tốt về chất lượng và thật về cảm nhận. Bảng màu 2026 của chúng tôi dễ dàng phối hợp trong các không gian từ Minimalism đến Indochine hay Modern Classic.",
      image: "https://cdn.hieuvumelamine.com/melamine-van-go-2.jpg",
    },
    {
      id: 3,
      name: "Melamine Vân Vải",
      shortDescription: "Sang trọng đến từ cảm nhận",
      longDescription: 'Dòng Melamine vân vải là một trong những vật liệu mang tính đột phá, chuyển đổi cảm quan từ "cứng" sang "mềm" cho bề mặt gỗ công nghiệp, tạo hiệu ứng thị giác và xúc giác chân thật tới người dùng.',
      image: "https://cdn.hieuvumelamine.com/melamine-van-vai.jpg",
    },
  ];

  const veneers = [
    {
      id: 1,
      name: "Veneer Kỹ Thuật",
      shortDescription: "Tuyệt tác trang trí dẫn dắt xu hướng nội thất hiện đại.",
      longDescription: "Lux Veneer không chỉ cung cấp vật liệu, mà còn mang đến những giải pháp thẩm mỹ đón đầu thị trường.",
      image: "https://cdn.hieuvumelamine.com/veneer-ky-thuat.png",
    },
    {
      id: 2,
      name: "Ghép Hình Kỹ Thuật",
      shortDescription: "Đỉnh cao nghệ thuật và sự sáng tạo không giới hạn",
      longDescription: "Nắm bắt xu hướng nội thất nghệ thuật (Artistic Interior) đang dẫn dắt thị trường thượng lưu, chúng tôi không ngừng sáng tạo nên những họa tiết hình học, hoa văn đối xứng và tranh gỗ tinh tế được tạo nên bởi đôi bàn tay tài hoa của những nghệ nhân lành nghề.",
      image: "https://cdn.hieuvumelamine.com/ghep-hinh-ky-thuat.jpg",
    },
    {
      id: 3,
      name: "Veneer Nu - Burl Veneer",
      shortDescription: "Sang trọng và Độc Bản",
      longDescription: "Với việc liên tục cập nhật những mẫu vân Nu quý hiếm và tinh tế nhất, chúng tôi tự hào mang đến giải pháp để kiến tạo nên những không gian sống đẳng cấp, mang đậm dấu ấn cá nhân và tư duy thẩm mỹ thời thượng.",
      image: "https://cdn.hieuvumelamine.com/veneer-nu-vip.png",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center pb-12 selection:bg-oak/30">
      {/* Sticky Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex flex-col items-center justify-center transition-all duration-800 py-2 ${
          scrolled
            ? "bg-cream/85 backdrop-blur-xl shadow-sm"
            : "bg-transparent shadow-sm"
        }`}
      >
        <p className="font-display text-[9px] font-bold text-walnut/70 uppercase tracking-[0.2em] mb-1">
          Công ty TNHH XNK Lux Veneer — MST: 0109513874
        </p>
        <div className="flex items-center gap-3">
          <img src="/logo-hv.png" alt="Logo" className="h-9 object-contain" />
          <span className="font-brand font-black text-sm tracking-[0.2em] text-walnut uppercase">
            Hiếu Vũ Melamine
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-md px-6 pt-32 space-y-12 flex flex-col items-center">
        {/* Profile Section */}
        <section className="flex flex-col items-center text-center space-y-5 animate-slide-up">
          <div className="relative group">
            <div className="absolute -inset-1 bg-oak/20 rounded-full blur-md group-hover:bg-oak/30 transition-all duration-700"></div>
            <div className="relative w-28 h-28 rounded-full border border-oak overflow-hidden shadow-2xl bg-white">
              <img
                src="/logo-hv.png"
                alt="Hiếu Vũ"
                className="w-full h-full object-cover transition-all duration-700"
              />
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="font-brand text-3xl font-bold text-walnut tracking-tight uppercase">
              Hiếu Vũ Melamine
            </h2>
            <p className="text-oak font-semibold tracking-wide uppercase text-xs">
              Ván Gỗ Phủ Melamine & Veneer Cao Cấp
            </p>
          </div>
          <p className="text-sm text-walnut/75 leading-relaxed px-4 font-medium italic">
            "Kiến tạo không gian bằng sự tinh tế của gỗ tự nhiên và công nghệ
            phủ bề mặt đỉnh cao."
          </p>
        </section>

        {/* Action Links */}
        <section className="w-full space-y-4 animate-slide-up animate-stagger-1">
          {/* <a href="#" className="glass-button w-full shadow-lg h-11 group">
            <span className="group-hover:translate-x-1 transition-transform duration-300">Danh mục sản phẩm 2026</span>
            <svg className="group-hover:translate-x-1.5 transition-transform duration-300 shrink-0" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a> */}

          <div className="space-y-3">
            {/* Veneer consultation */}
            <p className="text-[10px] font-black text-walnut/50 uppercase tracking-[0.2em] px-1">
              Tư vấn Veneer
            </p>
            <div className="flex gap-2">
              <a
                href="https://zalo.me/0332362688"
                target="_blank"
                rel="noreferrer"
                className="glass-button flex-1 h-11 px-5 gap-2 justify-start"
              >
                <img
                  src="/Icon_of_Zalo.svg"
                  alt="Zalo"
                  className="w-5 h-5 shrink-0"
                />
                <span className="font-bold text-sm whitespace-nowrap">
                  Báo Giá Veneer
                </span>
              </a>
              <a
                href="tel:0332362688"
                aria-label="Gọi điện"
                className="w-11 h-11 shrink-0 rounded-full bg-walnut text-white flex items-center justify-center shadow-lg active:scale-[0.98] cursor-pointer transition-all duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
              <a
                href="https://maps.app.goo.gl/cb8LvQSivbMaFfC98"
                target="_blank"
                rel="noreferrer"
                aria-label="Xem bản đồ"
                className="w-11 h-11 shrink-0 rounded-full backdrop-blur-sm bg-[var(--glass-bg)] border border-[var(--glass-border)] flex flex-col items-center justify-center gap-0.5 text-walnut shadow-sm active:scale-[0.98] cursor-pointer transition-all duration-300 hover:border-oak"
              >
                <img src="/google-map.png" alt="Google Maps" width="16" height="16" />
              </a>
            </div>
            <a
              href="https://www.facebook.com/luxveneer"
              target="_blank"
              rel="noreferrer"
              className="glass-button w-full h-11 gap-3 px-5 justify-start"
            >
              <img
                src="/Facebook_icon.svg"
                alt="Facebook"
                className="w-5 h-5 shrink-0"
              />
              <span className="font-bold text-xs uppercase tracking-tight leading-tight min-w-0">
                Lux Veneer — Nhà Máy SX Veneer Cao Cấp
              </span>
            </a>

            {/* Melamine consultation */}
            <p className="text-[10px] font-black text-walnut/50 uppercase tracking-[0.2em] px-1 pt-1">
              Tư vấn Melamine
            </p>
            <div className="flex gap-2">
              <a
                href="https://zalo.me/0925252005"
                target="_blank"
                rel="noreferrer"
                className="glass-button flex-1 h-11 px-5 gap-2 justify-start"
              >
                <img
                  src="/Icon_of_Zalo.svg"
                  alt="Zalo"
                  className="w-5 h-5 shrink-0"
                />
                <span className="font-bold text-sm whitespace-nowrap">
                  Báo Giá Melamine
                </span>
              </a>
              <a
                href="tel:0925252005"
                aria-label="Gọi điện"
                className="w-11 h-11 shrink-0 rounded-full bg-walnut text-white flex items-center justify-center shadow-lg active:scale-[0.98] cursor-pointer transition-all duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
              <a
                href="https://maps.app.goo.gl/Kyz3WtkkFYnkKt9f8"
                target="_blank"
                rel="noreferrer"
                aria-label="Xem bản đồ"
                className="w-11 h-11 shrink-0 rounded-full backdrop-blur-sm bg-[var(--glass-bg)] border border-[var(--glass-border)] flex flex-col items-center justify-center gap-0.5 text-walnut shadow-sm active:scale-[0.98] cursor-pointer transition-all duration-300 hover:border-oak"
              >
                <img src="/google-map.png" alt="Google Maps" width="16" height="16" />
              </a>
            </div>

            {/* Facebook links */}
            <a
              href="https://www.facebook.com/people/V%C3%A1n-G%E1%BB%97-C%C3%B4ng-Nghi%E1%BB%87p-Melamine-Hi%E1%BA%BFu-V%C5%A9/61583534404982/"
              target="_blank"
              rel="noreferrer"
              className="glass-button w-full h-11 gap-3 px-5 justify-start"
            >
              <img
                src="/Facebook_icon.svg"
                alt="Facebook"
                className="w-5 h-5 shrink-0"
              />
              <span className="font-bold text-xs uppercase tracking-tight leading-tight min-w-0">
                Ván Gỗ Công Nghiệp Melamine Hiếu Vũ
              </span>
            </a>
          </div>
        </section>

        {/* <section className="w-full space-y-6 animate-slide-up animate-stagger-2">
          <h3 className="section-title text-center text-xl tracking-tight">Quy trình Sản xuất</h3>
          <div className="grid grid-cols-2 gap-4">

            <div className="flex flex-col gap-2">
              <p className="text-[10px] font-black text-walnut/50 uppercase tracking-[0.2em] text-center">Melamine</p>
              <div className="w-full aspect-[9/16] glass-card overflow-hidden relative group cursor-pointer ring-1 ring-oak/10 hover:ring-oak/30 transition-all duration-500">
                <img
                  src=""
                  alt="Sản xuất Melamine"
                  className="w-full h-full object-cover grayscale-30 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-walnut/10 flex items-center justify-center group-hover:bg-walnut/5 transition-colors duration-500">
                  <div className="w-12 h-12 rounded-full bg-cream/20 backdrop-blur-md flex items-center justify-center border border-white/40 group-hover:scale-110 group-hover:bg-cream/40 transition-all duration-500">
                    <div className="w-0 h-0 border-t-8 border-t-transparent border-l-14 border-l-cream border-b-8 border-b-transparent ml-1"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[10px] font-black text-walnut/50 uppercase tracking-[0.2em] text-center">Veneer</p>
              <div className="w-full aspect-[9/16] glass-card overflow-hidden relative group cursor-pointer ring-1 ring-oak/10 hover:ring-oak/30 transition-all duration-500">
                <img
                  src=""
                  alt="Sản xuất Veneer"
                  className="w-full h-full object-cover grayscale-30 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-walnut/10 flex items-center justify-center group-hover:bg-walnut/5 transition-colors duration-500">
                  <div className="w-12 h-12 rounded-full bg-cream/20 backdrop-blur-md flex items-center justify-center border border-white/40 group-hover:scale-110 group-hover:bg-cream/40 transition-all duration-500">
                    <div className="w-0 h-0 border-t-8 border-t-transparent border-l-14 border-l-cream border-b-8 border-b-transparent ml-1"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        {/* Melamine Color Gallery */}
        <section className="w-full space-y-6 animate-slide-up animate-stagger-3">
          <h3 className="section-title text-center text-xl tracking-tight">
            Các mã màu melamine tiêu biểu
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {products.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedProduct(p)}
                className="glass-card overflow-hidden flex flex-col group cursor-pointer ring-1 ring-oak/5 hover:ring-oak/20 transition-all duration-500"
              >
                <div className="aspect-5/4 overflow-hidden bg-oak/10">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover grayscale-10 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 bg-cream/40 backdrop-blur-sm border-t border-oak/10 group-hover:bg-cream/60 transition-colors">
                  <p className="text-[12px] text-center uppercase font-bold text-walnut leading-tight mb-1">
                    {p.name}
                  </p>
                  <p className="text-[8px] text-center font-medium text-walnut/50 uppercase tracking-[0.1em]">
                    {p.shortDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Veneer Sample Gallery */}
        <section className="w-full space-y-6 pb-4 animate-slide-up animate-stagger-3">
          <h3 className="section-title text-center text-xl tracking-tight">
            Các mẫu veneer
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {veneers.map((v) => (
              <div
                key={v.id}
                onClick={() => setSelectedProduct(v)}
                className="glass-card overflow-hidden flex flex-col group cursor-pointer ring-1 ring-oak/5 hover:ring-oak/20 transition-all duration-500"
              >
                <div className="aspect-5/4 overflow-hidden bg-oak/10">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-full h-full object-cover grayscale-10 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 bg-cream/40 backdrop-blur-sm border-t border-oak/10 group-hover:bg-cream/60 transition-colors">
                  <p className="text-[12px] text-center uppercase font-bold text-walnut leading-tight mb-1">
                    {v.name}
                  </p>
                  <p className="text-[8px] text-center font-medium text-walnut/50 uppercase tracking-[0.1em]">
                    {v.shortDescription}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center gap-4 pt-8 text-center animate-slide-up animate-stagger-4">
          <div className="h-px w-12 bg-oak/30"></div>
          <p className="text-[9px] text-walnut/40 uppercase tracking-[0.3em] font-bold">
            &copy; 2026 Công ty TNHH XNK Lux Veneer. Premium Quality.
          </p>
        </footer>
      </main>

      {/* Lightbox */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-100 bg-walnut/90 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-300"
          onClick={() => { setSelectedProduct(null); setLightboxOpen(false); }}
        >
          <div
            className="w-full max-w-sm glass-card bg-cream/95 p-2 animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => { setSelectedProduct(null); setLightboxOpen(false); }}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18" /><path d="m6 6 12 12" />
              </svg>
            </button>
            <div
              className="aspect-4/3 overflow-hidden rounded-xl bg-oak/10 cursor-zoom-in"
              onClick={() => setLightboxOpen(true)}
            >
              <img
                src={selectedProduct.image}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
            <div className="p-6 space-y-3">
              <div>
                <h4 className="font-display text-2xl font-bold text-walnut">
                  {selectedProduct.name}
                </h4>
                <p className="text-oak font-bold tracking-widest text-xs uppercase">
                  {selectedProduct.shortDescription}
                </p>
              </div>
              {typeof selectedProduct.longDescription === "string" ? (
                <StringDescription text={selectedProduct.longDescription} />
              ) : (
                <DescriptionBlock desc={selectedProduct.longDescription} />
              )}
              <button className="w-full py-4 bg-walnut text-white rounded-full font-bold text-sm hover:bg-walnut/90 transition-colors shadow-xl">
                Yêu cầu mẫu vật lý
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Lightbox */}
      {lightboxOpen && selectedProduct && (
        <div
          className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center animate-in fade-in duration-200"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={() => setLightboxOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" /><path d="m6 6 12 12" />
            </svg>
          </button>
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default App;
