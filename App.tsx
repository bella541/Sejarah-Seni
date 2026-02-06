
import React, { useState } from 'react';
import { ViewState } from './types';
import { ART_STYLES } from './constants';
import Navbar from './components/Navbar';
import DrawingCanvas from './components/DrawingCanvas';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [selectedArt, setSelectedArt] = useState(ART_STYLES[0]);

  const renderHome = () => (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <img 
          src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1920&q=80" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          alt="Art background"
        />
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <h1 className="text-6xl md:text-8xl text-white mb-8 leading-tight font-serif">
            Arsip Kebudayaan <br/>
            <span className="text-amber-400 italic">Dunia</span>
          </h1>
          <p className="text-xl md:text-2xl text-stone-200 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Perjalanan melintasi waktu untuk memahami bagaimana peradaban manusia mengekspresikan diri melalui garis, warna, dan bentuk.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setView('learn')}
              className="bg-amber-600 text-white px-10 py-5 rounded-full text-lg font-medium hover:bg-amber-700 transition-all shadow-xl hover:-translate-y-1"
            >
              Pelajari Sejarah Seni
            </button>
            <button 
              onClick={() => setView('studio')}
              className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-full text-lg font-medium hover:bg-white/20 transition-all"
            >
              Buka Studio Digital
            </button>
          </div>
        </div>
      </section>

      {/* Featured Countries Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl text-stone-800 mb-4">Eksplorasi Aliran Terkemuka</h2>
            <p className="text-stone-500 text-lg">Dari harmoni Renaissance hingga ledakan warna Pop Art, temukan jati diri seni yang mengubah dunia.</p>
          </div>
          <button 
            onClick={() => setView('learn')}
            className="text-amber-600 font-bold flex items-center gap-2 hover:gap-4 transition-all"
          >
            LIHAT SEMUA ALIRAN <span className="text-xl">&rarr;</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {ART_STYLES.slice(0, 6).map((style) => (
            <div 
              key={style.id} 
              className="group cursor-pointer bg-white rounded-3xl shadow-sm border border-stone-100 hover:shadow-2xl transition-all duration-500"
              onClick={() => {
                setSelectedArt(style);
                setView('learn');
              }}
            >
              <div className="relative h-80 overflow-hidden rounded-t-3xl">
                <img 
                  src={style.imageUrl} 
                  alt={style.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <span className="text-white font-medium border-b border-white">Baca Selengkapnya</span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-[1px] bg-amber-600"></span>
                  <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">{style.country}</span>
                </div>
                <h3 className="text-2xl font-serif text-stone-800 mb-3 group-hover:text-amber-600 transition-colors">{style.name}</h3>
                <p className="text-stone-500 text-sm leading-relaxed line-clamp-3">{style.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-stone-50 py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-6xl text-amber-200 font-serif mb-4 block">"</span>
          <h2 className="text-3xl md:text-4xl font-serif italic text-stone-700 leading-relaxed">
            Setiap anak adalah seniman. Masalahnya adalah bagaimana tetap menjadi seniman setelah ia dewasa.
          </h2>
          <p className="mt-8 text-stone-400 font-medium tracking-widest uppercase text-sm">— Pablo Picasso</p>
        </div>
      </section>
    </div>
  );

  const renderLearn = () => (
    <div className="bg-[#fcfaf7] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar Navigation */}
          <aside className="lg:w-1/4">
            <div className="sticky top-24">
              <h2 className="text-sm font-bold text-stone-400 uppercase tracking-[0.2em] mb-8 border-b border-stone-200 pb-4">
                Katalog Sejarah
              </h2>
              <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                {ART_STYLES.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedArt(style)}
                    className={`w-full text-left px-5 py-4 rounded-2xl transition-all duration-300 flex items-center justify-between group ${
                      selectedArt.id === style.id 
                        ? 'bg-amber-600 text-white shadow-lg translate-x-2' 
                        : 'bg-white text-stone-600 border border-stone-100 hover:border-amber-200 hover:bg-stone-50'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className={`text-[10px] uppercase tracking-widest mb-1 ${selectedArt.id === style.id ? 'text-amber-200' : 'text-stone-400'}`}>
                        {style.country}
                      </span>
                      <span className="font-serif text-base leading-tight">{style.name.split(':')[0]}</span>
                    </div>
                    <span className={`transition-transform duration-300 ${selectedArt.id === style.id ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`}>
                      &rarr;
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <article className="lg:w-3/4 animate-fade-in">
            <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl shadow-stone-200/50 border border-stone-100">
              <div className="relative h-[500px]">
                <img 
                  src={selectedArt.imageUrl} 
                  alt={selectedArt.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-amber-600 text-white px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                      {selectedArt.country}
                    </span>
                    <span className="bg-stone-900/10 backdrop-blur-md text-stone-900 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                      {selectedArt.period}
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-6xl font-serif text-stone-900 font-bold tracking-tight leading-tight">
                    {selectedArt.name}
                  </h1>
                </div>
              </div>

              <div className="px-10 py-16 md:px-20">
                <div className="flex items-center gap-8 mb-12 border-b border-stone-100 pb-8 overflow-x-auto">
                  <div className="text-center min-w-[100px]">
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Era Utama</p>
                    <p className="text-stone-800 font-medium whitespace-nowrap">{selectedArt.period}</p>
                  </div>
                  <div className="w-[1px] h-10 bg-stone-200 shrink-0"></div>
                  <div className="text-center min-w-[100px]">
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Region</p>
                    <p className="text-stone-800 font-medium whitespace-nowrap">{selectedArt.country}</p>
                  </div>
                  <div className="w-[1px] h-10 bg-stone-200 shrink-0"></div>
                  <div className="text-center min-w-[100px]">
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">Status Warisan</p>
                    <p className="text-stone-800 font-medium whitespace-nowrap">Katalog Budaya</p>
                  </div>
                </div>

                <div className="space-y-10">
                  <div className="prose prose-stone prose-xl max-w-none text-stone-700 leading-[1.8] font-light">
                    {selectedArt.description.split('. ').map((para, idx) => (
                      <p key={idx} className={idx === 0 ? "text-2xl font-serif text-stone-900 italic border-l-4 border-amber-600 pl-8 mb-8" : "mb-6"}>
                        {para}.
                      </p>
                    ))}
                  </div>

                  <div className="mt-16 bg-stone-50 rounded-3xl p-10 border border-stone-100">
                    <h4 className="text-lg font-serif text-stone-800 mb-4 flex items-center gap-2">
                      <span className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center text-xs">?</span>
                      Konteks Sejarah & Pengaruh
                    </h4>
                    <p className="text-stone-600 italic leading-relaxed">
                      Aliran ini merefleksikan bagaimana peradaban manusia di {selectedArt.country} menanggapi tantangan zamannya melalui ekspresi visual yang unik. Dari penggunaan material lokal hingga teknik yang diwariskan turun-temurun, {selectedArt.name.split(':')[0]} tetap menjadi inspirasi bagi desainer dan seniman kontemporer hingga saat ini.
                    </p>
                  </div>

                  <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-stone-100">
                    <button 
                      onClick={() => setView('studio')}
                      className="group flex items-center gap-3 text-amber-600 font-bold uppercase text-sm tracking-widest"
                    >
                      Ekspresikan di Studio <span className="text-2xl transition-transform group-hover:translate-x-2">&rarr;</span>
                    </button>
                    <div className="flex gap-4">
                      <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-stone-100 text-stone-500 hover:bg-amber-600 hover:text-white transition-all text-sm font-medium">
                        <span>♥</span> Simpan Ke Galeri
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-stone-100 text-stone-500 hover:bg-amber-600 hover:text-white transition-all text-sm font-medium">
                        <span>⎙</span> Cetak Info
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );

  const renderStudio = () => (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <span className="text-xs font-bold text-amber-600 uppercase tracking-[0.3em] mb-4 block">Ekspresi Kreatif</span>
        <h2 className="text-5xl font-serif text-stone-800 mb-6">Studio Seni Virtual</h2>
        <p className="text-stone-500 max-w-2xl mx-auto text-lg leading-relaxed font-light">
          Gunakan kanvas digital kami untuk mencoba gaya melukis Anda sendiri. Apakah Anda akan menggunakan garis geometris yang presisi atau goresan yang bebas dan emosional?
        </p>
      </div>
      <DrawingCanvas />
    </div>
  );

  return (
    <div className="min-h-screen selection:bg-amber-200 selection:text-amber-900">
      <Navbar currentView={view} setView={setView} />
      
      <main className="transition-all duration-300">
        {view === 'home' && renderHome()}
        {view === 'learn' && renderLearn()}
        {view === 'studio' && renderStudio()}
      </main>

      <footer className="bg-stone-900 text-white py-24 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white font-serif text-2xl">A</div>
                <span className="text-3xl font-serif font-bold tracking-tight">Artesia</span>
              </div>
              <p className="text-stone-400 font-light leading-relaxed text-lg max-w-md">
                Menjembatani warisan seni masa lalu dengan kreativitas masa depan melalui edukasi yang mendalam dan teknologi AI yang inklusif.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-amber-400 mb-8">Eksplorasi</h4>
              <ul className="space-y-4 text-stone-400">
                <li><button onClick={() => setView('home')} className="hover:text-white transition-colors">Beranda Utama</button></li>
                <li><button onClick={() => setView('learn')} className="hover:text-white transition-colors">Arsip Sejarah Seni</button></li>
                <li><button onClick={() => setView('studio')} className="hover:text-white transition-colors">Studio Lukis AI</button></li>
                <li><button className="hover:text-white transition-colors opacity-50 cursor-not-allowed">Galeri Komunitas (Coming Soon)</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-amber-400 mb-8">Hubungi Kami</h4>
              <p className="text-stone-400 font-light mb-2">curator@artesia.edu</p>
              <p className="text-stone-400 font-light">+62 21 8000 9000</p>
              <div className="flex gap-6 mt-10">
                <a href="#" className="text-stone-500 hover:text-white transition-colors text-xl">Instagram</a>
                <a href="#" className="text-stone-500 hover:text-white transition-colors text-xl">Youtube</a>
              </div>
            </div>
          </div>
          <div className="mt-24 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-stone-500 text-xs tracking-widest uppercase">
            <span>&copy; 2024 Artesia Digital Museum. All Rights Reserved.</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Art</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
