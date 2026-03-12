import { useState, useEffect } from 'react'

const App = () => {
  const [scrolled, setScrolled] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const products = [
    { id: 1, name: 'Walnut Premium', code: 'MV-2026-W01', image: 'https://images.unsplash.com/photo-1549213713-52ca13d5cd3d?q=80&w=800' },
    { id: 2, name: 'Oak Natural', code: 'MV-2026-O02', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800' },
    { id: 3, name: 'Cherry Classic', code: 'MV-2026-C03', image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=800' },
    { id: 4, name: 'Maple Modern', code: 'MV-2026-M04', image: 'https://images.unsplash.com/photo-1588675515252-099496738947?q=80&w=800' }
  ]

  return (
    <div className="min-h-screen flex flex-col items-center pb-12 selection:bg-oak/30">
      {/* Sticky Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-center transition-all duration-800 ${
          scrolled ? 'bg-cream/85 backdrop-blur-xl shadow-sm' : 'bg-transparent shadow-sm'
        }`}
      >
        <div className="flex items-center gap-3">
          <img src="/logo-hv.png" alt="Logo" className="h-9 object-contain" />
          <span className="font-display font-black text-sm tracking-[0.2em] text-walnut uppercase">Hiếu Vũ Melamine</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-md px-6 pt-28 space-y-12 flex flex-col items-center">
        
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
            <h2 className="font-display text-3xl font-bold text-walnut tracking-tight uppercase">Hiếu Vũ Melamine</h2>
            <p className="text-oak font-semibold tracking-wide uppercase text-xs">Ván Gỗ Phủ Melamine Cao Cấp</p>
          </div>
          <p className="text-sm text-walnut/75 leading-relaxed px-4 font-medium italic">
            "Kiến tạo không gian bằng sự tinh tế của gỗ tự nhiên và công nghệ phủ bề mặt đỉnh cao."
          </p>
        </section>

        {/* Action Links */}
        <section className="w-full space-y-4 animate-slide-up animate-stagger-1">
          <a href="#" className="glass-button w-full shadow-lg h-14 group">
            <span className="group-hover:translate-x-1 transition-transform duration-300">Danh mục sản phẩm 2026</span>
            <svg className="group-hover:translate-x-1.5 transition-transform duration-300" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
          
          <div className="grid grid-cols-1 gap-3">
            <div className="flex gap-2">
              <a href="https://zalo.me/0925252005" target="_blank" rel="noreferrer" className="glass-button flex-3 h-14 flex items-center justify-center gap-3">
                <img src="/Icon_of_Zalo.svg" alt="Zalo" className="w-6 h-6" />
                <span className="font-bold text-sm">Zalo: 0925 252 005</span>
              </a>
              <a href="tel:0925252005" className="glass-button flex-1 h-14 flex items-center justify-center bg-walnut text-white border-none shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </a>
            </div>

            <div className="flex gap-2">
              <a href="https://zalo.me/0338511388" target="_blank" rel="noreferrer" className="glass-button flex-3 h-14 flex items-center justify-center gap-3">
                <img src="/Icon_of_Zalo.svg" alt="Zalo" className="w-6 h-6" />
                <span className="font-bold text-sm">Zalo: 0338 511 388</span>
              </a>
              <a href="tel:0338511388" className="glass-button flex-1 h-14 flex items-center justify-center bg-walnut text-white border-none shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </a>
            </div>

            <a href="https://www.facebook.com/people/V%C3%A1n-G%E1%BB%97-C%C3%B4ng-Nghi%E1%BB%87p-Melamine-Hi%E1%BA%BFu-V%C5%A9/61583534404982/" target="_blank" rel="noreferrer" className="glass-button w-full h-14 flex items-center justify-center gap-3 text-center px-4">
              <img src="/Facebook_icon.svg" alt="Facebook" className="w-6 h-6 shrink-0" />
              <span className="font-bold text-xs uppercase tracking-tight leading-tight">Ván Gỗ Công Nghiệp Melamine Hiếu Vũ</span>
            </a>
          </div>
        </section>

        {/* Featured Video Placeholder */}
        <section className="w-full space-y-6 animate-slide-up animate-stagger-2">
          <h3 className="section-title text-center text-xl tracking-tight">Quy trình Sản xuất</h3>
          <div className="w-full aspect-video glass-card overflow-hidden relative group cursor-pointer ring-1 ring-oak/10 hover:ring-oak/30 transition-all duration-500">
            <img 
              src="https://images.unsplash.com/photo-1588675515252-099496738947?q=80&w=800&auto=format&fit=crop" 
              alt="Sản xuất gỗ" 
              className="w-full h-full object-cover grayscale-30 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-walnut/10 flex items-center justify-center group-hover:bg-walnut/5 transition-colors duration-500">
              <div className="w-16 h-16 rounded-full bg-cream/20 backdrop-blur-md flex items-center justify-center border border-white/40 group-hover:scale-110 group-hover:bg-cream/40 transition-all duration-500">
                <div className="w-0 h-0 border-t-10 border-t-transparent border-l-18 border-l-cream border-b-10 border-b-transparent ml-1"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Gallery Grid */}
        <section className="w-full space-y-6 pb-8 animate-slide-up animate-stagger-3">
          <h3 className="section-title text-center text-xl tracking-tight">Vật liệu Tiêu biểu</h3>
          <div className="grid grid-cols-2 gap-4">
            {products.map((p, idx) => (
              <div 
                key={p.id} 
                onClick={() => setSelectedProduct(p)}
                className={`glass-card overflow-hidden flex flex-col group cursor-pointer ring-1 ring-oak/5 hover:ring-oak/20 transition-all duration-500`}
              >
                <div className="aspect-4/5 overflow-hidden">
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover grayscale-10 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 bg-cream/40 backdrop-blur-sm border-t border-oak/10 group-hover:bg-cream/60 transition-colors">
                  <p className="text-[10px] font-black text-walnut uppercase tracking-[0.15em] mb-1">{p.code}</p>
                  <p className="text-xs font-semibold text-oak">{p.name}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center gap-4 pt-8 text-center animate-slide-up animate-stagger-4">
          <div className="h-px w-12 bg-oak/30"></div>
          <p className="text-[9px] text-walnut/40 uppercase tracking-[0.3em] font-bold">
            &copy; 2026 Hiếu Vũ Melamine. Premium Quality.
          </p>
        </footer>
      </main>

      {/* Lightbox */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 z-100 bg-walnut/90 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-300"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="w-full max-w-sm glass-card bg-cream/95 p-2 animate-in zoom-in-95 duration-300"
            onClick={e => e.stopPropagation()}
          >
            <div className="aspect-3/4 overflow-hidden rounded-xl">
              <img src={selectedProduct.image} className="w-full h-full object-cover" alt="" />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-display text-2xl font-bold text-walnut">{selectedProduct.name}</h4>
                  <p className="text-oak font-bold tracking-widest text-xs uppercase">{selectedProduct.code}</p>
                </div>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="w-10 h-10 rounded-full bg-walnut/5 flex items-center justify-center text-walnut hover:bg-walnut/10 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </button>
              </div>
              <p className="text-sm text-walnut/70 leading-relaxed">
                Tấm phủ bề mặt Melamine cao cấp trên cốt ván chống ẩm HMR. Sản phẩm đạt tiêu chuẩn E1 về nồng độ formaldehyde, an toàn cho sức khỏe người dùng.
              </p>
              <button className="w-full py-4 bg-walnut text-white rounded-full font-bold text-sm hover:bg-walnut/90 transition-colors shadow-xl">
                Yêu cầu mẫu vật lý
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
