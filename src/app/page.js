"use client";

import { useState } from "react";
import Image from "next/image";

const MENU_ITEMS = [
  {
    id: 1,
    name: "Nasi Goreng Rempah Nusantara",
    category: "Makanan",
    price: "Rp 32.000",
    description: "Nasi goreng wangi bumbu rempah pilihan, dilengkapi telur ceplok setengah matang, kerupuk udang, dan sate ayam.",
    imageUrl: "https://images.unsplash.com/photo-1621360841013-c7683c659ec6?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Sate Ayam Madura Premium",
    category: "Makanan",
    price: "Rp 28.000",
    description: "10 tusuk sate ayam dengan potongan daging tebal, disiram bumbu kacang gurih khas Madura dan kecap manis lokal.",
    imageUrl: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Es Kopi Susu Gula Aren",
    category: "Minuman",
    price: "Rp 18.000",
    description: "Espresso robusta & arabika premium dengan susu segar dingin dan sirup gula aren murni khas Jawa.",
    imageUrl: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Es Teh Sereh Jeruk Lemon",
    category: "Minuman",
    price: "Rp 15.000",
    description: "Seduhan teh wangi melati aromatik berpadu kesegaran serai geprek dan perasan jeruk lemon asli.",
    imageUrl: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Pisang Goreng Pasir Keju",
    category: "Camilan",
    price: "Rp 16.000",
    description: "Pisang kepok manis berselimut tepung roti renyah, disajikan hangat dengan parutan keju cheddar melimpah.",
    imageUrl: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Cireng Rujak Bumbu Pedas",
    category: "Camilan",
    price: "Rp 14.000",
    description: "Cireng gurih khas Sunda, garing di luar dan kenyal di dalam, disajikan dengan saus rujak asam manis pedas.",
    imageUrl: "https://images.unsplash.com/photo-1621360841013-c7683c659ec6?auto=format&fit=crop&w=600&q=80"
  }
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredMenu = activeCategory === "Semua" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen bg-cream text-dark-brown">
      {/* Navbar */}
      <header className="sticky top-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="#beranda" className="font-serif text-2xl font-bold tracking-wide text-primary">
                Rasa<span className="text-secondary">Lokal</span>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex space-x-10">
              <a href="#beranda" className="text-sm font-medium hover:text-primary transition-colors">
                Beranda
              </a>
              <a href="#tentang-kami" className="text-sm font-medium hover:text-primary transition-colors">
                Tentang Kami
              </a>
              <a href="#menu" className="text-sm font-medium hover:text-primary transition-colors">
                Menu Utama
              </a>
              <a href="#cara-pesan" className="text-sm font-medium hover:text-primary transition-colors">
                Cara Pesan
              </a>
              <a href="#kontak" className="text-sm font-medium hover:text-primary transition-colors">
                Kontak
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md hover:text-primary focus:outline-none transition-colors"
                aria-label="Toggle navigation menu"
              >
                {isMenuOpen ? (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-cream border-b border-stone-200 animate-fadeIn">
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              <a
                href="#beranda"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-cream-dark hover:text-primary transition-all"
              >
                Beranda
              </a>
              <a
                href="#tentang-kami"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-cream-dark hover:text-primary transition-all"
              >
                Tentang Kami
              </a>
              <a
                href="#menu"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-cream-dark hover:text-primary transition-all"
              >
                Menu Utama
              </a>
              <a
                href="#cara-pesan"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-cream-dark hover:text-primary transition-all"
              >
                Cara Pesan
              </a>
              <a
                href="#kontak"
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-cream-dark hover:text-primary transition-all"
              >
                Kontak
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="beranda" className="relative py-16 md:py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column: Text */}
              <div className="space-y-6 md:space-y-8 z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-primary text-xs md:text-sm font-semibold tracking-wide">
                  <span role="img" aria-label="flag">🇮🇩</span> Kuliner Khas Nusantara & Kopi Artisanal
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-brown leading-tight">
                  Cita Rasa Otentik, <br />
                  Dibuat dengan <br />
                  <span className="text-primary decoration-accent/60 underline-offset-8">Sepenuh Hati</span>
                </h1>
                <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
                  Nikmati warisan kuliner Indonesia pilihan dengan resep turun-temurun dan bahan-bahan segar lokal berkualitas tinggi. Dirancang khusus untuk menghangatkan setiap momen Anda.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-white bg-primary hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all font-semibold hover:-translate-y-0.5"
                  >
                    Lihat Menu
                  </a>
                  <a
                    href="#tentang-kami"
                    className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-dark-brown bg-transparent hover:bg-cream-dark border border-stone-300 transition-all font-semibold hover:-translate-y-0.5"
                  >
                    Kisah Kami
                  </a>
                </div>
              </div>

              {/* Right Column: Hero Image */}
              <div className="relative">
                {/* Decorative background cards */}
                <div className="absolute -top-6 -left-6 w-72 h-72 bg-orange-100 rounded-3xl -z-10 blur-2xl opacity-60"></div>
                <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-emerald-100 rounded-3xl -z-10 blur-2xl opacity-60"></div>
                
                <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] md:aspect-square">
                  <Image
                    src="https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1000&q=80"
                    alt="Sajian Hidangan RasaLokal"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                    className="object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-brown/80 to-transparent p-6 text-white z-10">
                    <p className="font-serif text-lg md:text-xl font-semibold">&ldquo;Sajian Nusantara Ternikmat&rdquo;</p>
                    <p className="text-xs md:text-sm text-stone-300">100% Menggunakan Rempah Segar Pilihan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tentang Kami Section */}
        <section id="tentang-kami" className="py-20 bg-cream-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Image Column */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative h-64 w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=500&q=80"
                      alt="Proses Pembuatan Kopi"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="rounded-2xl shadow-md object-cover"
                    />
                  </div>
                  <div className="bg-primary text-white p-6 rounded-2xl shadow-md text-center">
                    <p className="text-3xl font-bold font-serif">5+</p>
                    <p className="text-xs uppercase tracking-wider font-semibold opacity-90">Tahun Menyajikan</p>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="bg-secondary text-white p-6 rounded-2xl shadow-md text-center">
                    <p className="text-3xl font-bold font-serif">100%</p>
                    <p className="text-xs uppercase tracking-wider font-semibold opacity-90">Bahan Alami</p>
                  </div>
                  <div className="relative h-64 w-full">
                    <Image
                      src="https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=500&q=80"
                      alt="Suasana Nyaman Kafe"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="rounded-2xl shadow-md object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Text Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-secondary text-xs md:text-sm font-semibold tracking-wide">
                  Tentang RasaLokal
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-brown">
                  Menjaga Keaslian Rasa, Menghadirkan Kehangatan Rumah
                </h2>
                <p className="text-stone-600 leading-relaxed">
                  Berawal dari dapur kecil keluarga di Bogor, RasaLokal hadir dari kerinduan akan masakan rumah yang otentik dan kaya rempah. Kami berkomitmen untuk mempertahankan metode memasak tradisional dan resep pusaka agar cita rasa asli nusantara tetap terjaga sempurna.
                </p>
                <p className="text-stone-600 leading-relaxed">
                  Setiap butir kopi yang kami seduh dan setiap piring hidangan yang kami sajikan dipilih secara langsung dari petani lokal. RasaLokal bukan sekadar tempat bersantap, melainkan ruang hangat untuk pulang, bercerita, dan menikmati kebersamaan.
                </p>

                {/* Features list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-orange-100 text-primary">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-dark-brown">Bahan Segar Pilihan</h4>
                      <p className="text-xs text-stone-500">Dipasok langsung dari perkebunan & petani lokal Bogor.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-emerald-100 text-secondary">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-dark-brown">Resep Turun-Temurun</h4>
                      <p className="text-xs text-stone-500">Cita rasa masakan tradisional yang dipertahankan keasliannya.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-orange-100 text-primary">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-dark-brown">100% Tanpa Pengawet</h4>
                      <p className="text-xs text-stone-500">Makanan sehat yang disajikan segar setiap harinya.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-emerald-100 text-secondary">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-dark-brown">Suasana Nyaman & Estetik</h4>
                      <p className="text-xs text-stone-500">Tempat ideal untuk berkumpul bersama teman dan keluarga.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center max-w-xl mx-auto space-y-4 mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-primary text-xs md:text-sm font-semibold tracking-wide">
                Katalog Menu
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-brown">
                Menu Pilihan Terbaik Kami
              </h2>
              <p className="text-stone-600 text-sm md:text-base">
                Jelajahi kelezatan hidangan utama, minuman segar, dan camilan penutup yang dibuat spesial untuk memanjakan lidah Anda.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {["Semua", "Makanan", "Minuman", "Camilan"].map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                    activeCategory === category
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20 scale-105"
                      : "bg-transparent border-stone-300 text-stone-600 hover:border-primary hover:text-primary"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-stone-100 group transition-all duration-300 flex flex-col h-full hover:-translate-y-1"
                >
                  {/* Image wrapper */}
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-stone-800 text-xs font-semibold px-3 py-1 rounded-full shadow-sm border border-stone-200 z-10">
                      {item.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-serif text-lg font-bold text-dark-brown group-hover:text-primary transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-stone-500 text-xs sm:text-sm leading-relaxed flex-grow line-clamp-2">
                      {item.description}
                    </p>
                    <div className="pt-4 flex justify-between items-center border-t border-stone-100 mt-auto">
                      <span className="text-lg font-bold text-primary font-sans">{item.price}</span>
                      <a
                        href={`https://wa.me/6281234567890?text=Halo%20RasaLokal,%20saya%20ingin%20memesan%20${encodeURIComponent(item.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:text-secondary-hover hover:underline transition-colors"
                      >
                        Pesan Sekarang
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty view check */}
            {filteredMenu.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-stone-300">
                <p className="text-stone-500 font-medium">Menu pada kategori ini belum tersedia.</p>
              </div>
            )}
          </div>
        </section>

        {/* Cara Pesan Section */}
        <section id="cara-pesan" className="py-20 bg-cream-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-secondary text-xs md:text-sm font-semibold tracking-wide">
                Langkah Pemesanan
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark-brown">
                Mudah & Cepat Menikmati RasaLokal
              </h2>
              <p className="text-stone-600 text-sm md:text-base">
                Ikuti 3 langkah praktis berikut untuk langsung menikmati hidangan favorit Anda tanpa repot keluar rumah.
              </p>
            </div>

            {/* Steps Flexbox/Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Decorative connector line for desktop */}
              <div className="hidden md:block absolute top-1/3 left-[15%] right-[15%] h-0.5 bg-stone-300 -z-1"></div>

              {/* Step 1 */}
              <div className="bg-white rounded-2xl p-8 border border-stone-100 shadow-md flex flex-col items-center text-center space-y-4 relative z-10 hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 rounded-2xl bg-orange-100 text-primary flex items-center justify-center shadow-inner font-bold text-xl">
                  {/* Notebook Checklist SVG */}
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <div className="bg-primary text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">1</div>
                <h3 className="font-serif text-lg font-bold text-dark-brown">Pilih Menu</h3>
                <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                  Jelajahi varian hidangan utama, minuman, dan camilan lezat yang tertera di menu digital kami.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white rounded-2xl p-8 border border-stone-100 shadow-md flex flex-col items-center text-center space-y-4 relative z-10 hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-secondary flex items-center justify-center shadow-inner font-bold text-xl">
                  {/* Phone Chat / WhatsApp SVG */}
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <div className="bg-secondary text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">2</div>
                <h3 className="font-serif text-lg font-bold text-dark-brown">Kirim Pesanan</h3>
                <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                  Hubungi kami via WhatsApp atau temukan kami di GoFood / GrabFood untuk mengonfirmasi pilihan makanan Anda.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white rounded-2xl p-8 border border-stone-100 shadow-md flex flex-col items-center text-center space-y-4 relative z-10 hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 rounded-2xl bg-orange-100 text-primary flex items-center justify-center shadow-inner font-bold text-xl">
                  {/* Dinner Plate / Cloche SVG */}
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div className="bg-primary text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">3</div>
                <h3 className="font-serif text-lg font-bold text-dark-brown">Nikmati Hidangan</h3>
                <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                  Kurir kami siap mengantarkan hidangan hangat berempah langsung ke depan pintu rumah Anda dengan aman.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Kontak */}
      <footer id="kontak" className="bg-[#2E2522] text-cream pt-16 pb-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
            {/* Brand / Description */}
            <div className="md:col-span-5 space-y-4">
              <a href="#beranda" className="font-serif text-3xl font-bold tracking-wide text-primary">
                Rasa<span className="text-accent">Lokal</span>
              </a>
              <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
                RasaLokal adalah UMKM kuliner nusantara yang berdedikasi menyajikan hidangan otentik tradisional penuh cinta di Bogor. Datang dan rasakan kehangatan masakan rumah bersama kami.
              </p>
              {/* Social Media Links */}
              <div className="flex space-x-4 pt-2">
                <a
                  href="https://instagram.com/rasalokal.dummy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-stone-800 hover:bg-primary text-cream flex items-center justify-center transition-colors"
                  aria-label="Instagram RasaLokal"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </a>
                <a
                  href="https://tiktok.com/@rasalokal.dummy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-stone-800 hover:bg-primary text-cream flex items-center justify-center transition-colors"
                  aria-label="TikTok RasaLokal"
                >
                  {/* TikTok Icon (SVG representation using note/music) */}
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Jam Operasional */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-accent">Jam Operasional</h4>
              <ul className="space-y-2 text-stone-400 text-sm">
                <li>
                  <span className="font-semibold text-stone-300 block">Senin - Jumat</span>
                  10:00 - 21:00 WIB
                </li>
                <li>
                  <span className="font-semibold text-stone-300 block">Sabtu - Minggu</span>
                  09:00 - 22:00 WIB
                </li>
              </ul>
            </div>

            {/* Kontak & Lokasi */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-accent">Hubungi Kami</h4>
              <ul className="space-y-3 text-stone-400 text-sm">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>
                    Jl. Raya Pajajaran No. 45, Kecamatan Bogor Timur, Kota Bogor, Jawa Barat 16143
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    +62 812-3456-7890 (WhatsApp)
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:halo@rasalokal.dummy" className="hover:text-primary transition-colors">
                    halo@rasalokal.dummy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-500">
            <p>© {new Date().getFullYear()} RasaLokal. Hak Cipta Dilindungi.</p>
            <p>Didesain dengan ❤️ untuk Kuliner Indonesia.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
