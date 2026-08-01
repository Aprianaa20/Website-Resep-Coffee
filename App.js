// Komponen khusus untuk Efek Mengetik
function TypewriterText({ text }) {
  const [displayText, setDisplayText] = React.useState('');
  const [index, setIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const speed = isDeleting ? 80 : 150;

    if (!isDeleting && index === text.length) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && index === 0) {
      setIsDeleting(false);
      return;
    }

    const timer = setTimeout(() => {
      const nextIndex = isDeleting ? index - 1 : index + 1;
      setDisplayText(text.substring(0, nextIndex));
      setIndex(nextIndex);
    }, speed);

    return () => clearTimeout(timer);
  }, [index, isDeleting, text]);

  return (
    <span className="text-amber-700 border-r-2 border-amber-700 pr-1 animate-pulse inline-block">
      {displayText}
    </span>
  );
}

// Komponen khusus untuk Animasi Kartu saat di-Scroll
function AnimatedCard({ children, delay = 0 }) {
  const [isVisible, setIsVisible] = React.useState(false);
  const cardRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) observer.unobserve(cardRef.current);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out transform ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-12 scale-95'
      }`}
    >
      {children}
    </div>
  );
}

function App() {
  const [page, setPage] = React.useState('beranda');
  
  // State untuk menyimpan data resep yang sedang dibuka di Modal
  const [selectedRecipe, setSelectedRecipe] = React.useState(null);

  // Nomor WA untuk kontak
  const waNumber = "6281234567890";

  // Data Resep Kopi Beserta Resep 3 tambahan revisi
  const menuList = [
    { 
      name: "Espresso", 
      img: "Espresso.jpg", 
      desc: "Ekstrak kopi murni pekat khas biji Arabika pilihan.",
      recipe: "18g Biji Arabika, 30ml Air Panas (93°C), Ekstraksi 25 detik."
    },
    { 
      name: "Kopi Susu Aren", 
      img: "Kopi Susu Aren.jpg", 
      desc: "Espresso, susu segar, dan manisnya gula aren murni.",
      recipe: "30ml Espresso, 120ml Susu Segar, 20ml Gula Aren Cair, Es Batu secukupnya."
    },
    { 
      name: "Americano Ice", 
      img: "Americano Ice.jpg", 
      desc: "Espresso dingin yang segar dengan tingkat pahit seimbang.",
      recipe: "60ml Double Espresso, 150ml Air Mineral Dingin, Es Batu secukupnya."
    },
    { 
      name: "Cappuccino", 
      img: "Cappuccino.jpg", 
      desc: "Perpaduan espresso, steamed milk, dan foam tebal yang lembut.",
      recipe: "30ml Espresso, 120ml Steamed Milk, 2cm Foam Susu di atasnya."
    },
    { 
      name: "Caramel Latte", 
      img: "Caramel Latte.jpg", 
      desc: "Kopi susu halus dengan sentuhan sirup karamel manis legit.",
      recipe: "30ml Espresso, 120ml Fresh Milk, 15ml Sirup Karamel Premium."
    },
    { 
      name: "Matcha Latte", 
      img: "Matcha Latte.jpg", 
      desc: "Teh hijau matcha otentik dipadukan dengan susu creamy segar.",
      recipe: "10g Bubuk Matcha Jepang, 150ml Steamed Milk, 10ml Simple Syrup."
    },
    { 
      name: "Mochaccino", 
      img: "Mochaccino.jpg", 
      desc: "Perpaduan harmonis espresso pekat dan cokelat manis creamy.",
      recipe: "30ml Espresso, 150ml Steamed Milk, 20g Cokelat Bubuk / Sirup Cokelat."
    },
    { 
      name: "Avocado Coffee", 
      img: "Avocado Coffee.jpg", 
      desc: "Sensasi unik jus alpukat matang disiram dengan espresso pahit gurih.",
      recipe: "1 buah Alpukat matang (blender), 30ml Espresso, Es Krim Vanila di atasnya."
    },
    { 
      name: "Affogato", 
      img: "Affogato.jpg", 
      desc: "Dessert kopi klasik berupa scoop es krim vanila disiram espresso panas.",
      recipe: "1 Scoop Es Krim Vanila Lembut, 30ml Hot Double Espresso."
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const navigateTo = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#EEF8CD] relative">
      
      {/* NAVBAR / HEADER */}
      <header className="bg-white border-b border-amber-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          
          <button 
            onClick={() => navigateTo('beranda')}
            className="font-extrabold text-amber-900 text-lg flex items-center gap-2 hover:opacity-80 transition cursor-pointer"
          >
            {page === 'menu' && (
              <span className="text-amber-800 text-2xl font-bold">←</span>
            )}
            <span>☕ Coffee Recipe</span>
          </button>
          
          <nav className="flex gap-6 font-semibold text-sm">
            <button 
              onClick={() => navigateTo('beranda')}
              className={page === 'beranda' ? "text-amber-700 font-bold border-b-2 border-amber-700 pb-1 cursor-pointer" : "text-slate-600 hover:text-amber-700 transition cursor-pointer"}
            >
              Beranda
            </button>
            <button 
              onClick={() => navigateTo('menu')}
              className={page === 'menu' ? "text-amber-700 font-bold border-b-2 border-amber-700 pb-1 cursor-pointer" : "text-slate-600 hover:text-amber-700 transition cursor-pointer"}
            >
              Resep Kopi
            </button>
            <button 
              onClick={scrollToBottom}
              className="text-slate-600 hover:text-amber-700 transition cursor-pointer"
            >
              Kontak
            </button>
          </nav>
        </div>
      </header>

      {/* HALAMAN BERANDA */}
      {page === 'beranda' && (
        <main className="flex-grow w-full">
          <div className="max-w-4xl mx-auto px-4 pt-12 pb-6 text-center">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
              Selamat Datang di <TypewriterText text="Coffee Recipe" />
            </h1>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto text-base sm:text-lg">
              Sajikan racikan kopi lokal berkualitas dengan panduan resep otentik untuk menemani setiap aktivitas harianmu.
            </p>
          </div>

          {/* GELOMBANG ATAS */}
          <div className="w-full overflow-hidden leading-none mt-6 -mb-1">
            <svg 
              className="relative block w-full h-16 sm:h-24 text-amber-800 fill-current" 
              viewBox="0 0 1440 120" 
              preserveAspectRatio="none"
            >
              <path d="M0,32 C360,100 1080,0 1440,64 L1440,120 L0,120 Z"></path>
            </svg>
          </div>

          {/* BAGIAN TENTANG */}
          <div className="bg-amber-800 text-white pt-4 pb-12 px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-bold mb-12 text-center">Tentang</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="flex justify-center">
                  <img 
                    src="Tentang.jpg" 
                    alt="Tentang Coffee Recipe" 
                    className="w-64 sm:w-72 rounded-2xl shadow-lg object-cover"
                  />
                </div>

                <div className="flex flex-col items-start gap-4 text-left">
                  <p className="text-amber-100 text-sm sm:text-base leading-relaxed">
                    Coffee Recipe menyediakan panduan resep penyeduhan biji kopi pilihan dengan rasio dan standar presisi, menciptakan takaran yang pas untuk cita rasa otentik di setiap cangkirnya.
                  </p>

                  <button 
                    onClick={() => navigateTo('menu')}
                    className="px-5 py-2.5 border border-white text-white font-medium rounded-xl hover:bg-white hover:text-amber-800 transition shadow-sm cursor-pointer"
                  >
                    Lihat Resep Kopi
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* GELOMBANG BAWAH */}
          <div className="w-full overflow-hidden leading-none -mt-1">
            <svg 
              className="relative block w-full h-16 sm:h-24 text-amber-800 fill-current" 
              viewBox="0 0 1440 120" 
              preserveAspectRatio="none"
            >
              <path d="M0,0 C360,120 1080,20 1440,80 L1440,0 L0,0 Z"></path>
            </svg>
          </div>
        </main>
      )}

      {/* HALAMAN RESEP KOPI */}
      {page === 'menu' && (
        <main className="max-w-4xl mx-auto px-4 py-12 flex-grow w-full">
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Resep Kopi</h1>
            <p className="text-sm text-slate-600 mt-2">Pilih varian favorit kamu dan klik tombol untuk melihat resepnya</p>
          </div>

          {/* Grid Menu */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {menuList.map((item, index) => (
              <AnimatedCard key={index} delay={(index % 3) * 100}>
                <div className="bg-white p-5 rounded-2xl border border-amber-200 text-center shadow-sm hover:shadow-md transition flex flex-col justify-between h-full">
                  <div>
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-full h-40 object-cover rounded-xl mb-4 bg-slate-100"
                    />
                    <h3 className="font-bold text-lg text-slate-900">{item.name}</h3>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </div>

                  {/* Tombol Resep */}
                  <button
                    onClick={() => setSelectedRecipe(item)}
                    className="mt-4 w-full py-2 px-4 bg-amber-800 hover:bg-amber-900 text-white font-semibold text-xs rounded-xl transition shadow-sm flex items-center justify-center cursor-pointer active:scale-95"
                  >
                    Lihat Resep
                  </button>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </main>
      )}

      {/* MODAL MENGAMBANG / POP-UP RESEP */}
      {selectedRecipe && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedRecipe(null)}
        >
          <div 
            className="bg-white rounded-3xl p-6 max-w-sm w-full relative shadow-2xl border border-amber-100 transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Tombol X */}
            <button
              onClick={() => setSelectedRecipe(null)}
              className="absolute top-4 right-4 w-8 h-8 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full flex items-center justify-center font-bold text-base transition cursor-pointer"
              title="Tutup"
            >
              ✕
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-4 pr-6 text-left">
              <img 
                src={selectedRecipe.img} 
                alt={selectedRecipe.name} 
                className="w-14 h-14 object-cover rounded-xl border border-amber-200"
              />
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg leading-tight">{selectedRecipe.name}</h3>
              </div>
            </div>

            {/* Deskripsi Menu */}
            <p className="text-xs text-slate-500 mb-4 text-left italic">
              "{selectedRecipe.desc}"
            </p>

            {/* Kotak Rincian Resep */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 text-left mb-4">
              <h4 className="text-[11px] font-bold text-amber-900 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <span>☕</span> Takaran & Komposisi:
              </h4>
              <p className="text-xs text-slate-800 leading-relaxed font-medium">
                {selectedRecipe.recipe}
              </p>
            </div>

            {/* Tombol WA di Dalam Resep */}
            <a 
              href={`https://wa.me/${waNumber}?text=Halo,%20saya%20ingin%20bertanya%20mengenai%20resep%20${encodeURIComponent(selectedRecipe.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-green-600 hover:bg-green-700 text-white font-semibold text-xs rounded-xl transition shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Tanya Resep Ini via WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* TOMBOL SCROLL TO TOP  ARROW (DIAM) */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 bg-amber-800 text-white w-12 h-12 rounded-full shadow-lg hover:bg-amber-900 transition-all duration-300 z-50 flex items-center justify-center border-2 border-amber-100 active:scale-95 cursor-pointer"
        title="Kembali ke atas"
      >
        <span className="text-xl font-bold">↑</span>
      </button>

      {/* FOOTER  */}
      <footer className="w-full max-w-4xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600 text-xs font-medium border-t border-amber-200/60 mt-12 mb-4">
        <p>© 2026 Coffee Recipe. All rights reserved.</p>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 pr-14 sm:pr-16">
          <a 
            href="mailto:CoffeeRecipe@gmail.com" 
            className="hover:text-amber-900 transition flex items-center gap-1"
          >
            <span className="text-slate-400">Email:</span> CoffeeRecipe@gmail.com
          </a>

          <a 
            href={`https://wa.me/${waNumber}?text=Halo,%20saya%20ingin%20bertanya%20seputar%20resep%20kopi`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-900 transition flex items-center gap-1"
          >
            <span className="text-slate-400">WA:</span> +62 812-3456-7890
          </a>
        </div>
      </footer>

    </div>
  );
}

// Render komponen App ke div #root
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);