import React from 'react';
import { ArrowRight, Star, Clock, Leaf } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

// All Pexels image IDs verified 200 OK
const HERO_BG     = 'https://images.pexels.com/photos/9271568/pexels-photo-9271568.jpeg?auto=compress&cs=tinysrgb&w=1400';
const SHOP_INTERIOR = 'https://images.pexels.com/photos/30481953/pexels-photo-30481953.jpeg?auto=compress&cs=tinysrgb&w=1200';

const heroGrid = [
  { src: 'https://images.pexels.com/photos/9271564/pexels-photo-9271564.jpeg?auto=compress&cs=tinysrgb&w=500', alt: 'Classic Milk Tea with boba pearls' },
  { src: 'https://images.pexels.com/photos/12666754/pexels-photo-12666754.jpeg?auto=compress&cs=tinysrgb&w=500', alt: 'Taro milk teas with tapioca pearls' },
  { src: 'https://images.pexels.com/photos/11160113/pexels-photo-11160113.jpeg?auto=compress&cs=tinysrgb&w=500', alt: 'Matcha bubble tea' },
  { src: 'https://images.pexels.com/photos/35727299/pexels-photo-35727299.jpeg?auto=compress&cs=tinysrgb&w=500', alt: 'Brown sugar boba milk tea' },
];

const gallery = [
  { src: 'https://images.pexels.com/photos/6412836/pexels-photo-6412836.jpeg?auto=compress&cs=tinysrgb&w=700', alt: 'Person holding bubble tea', span: 'col-span-1 row-span-2' },
  { src: 'https://images.pexels.com/photos/11160116/pexels-photo-11160116.jpeg?auto=compress&cs=tinysrgb&w=700', alt: 'Strawberry fruit bubble tea', span: 'col-span-1' },
  { src: 'https://images.pexels.com/photos/4071422/pexels-photo-4071422.jpeg?auto=compress&cs=tinysrgb&w=700', alt: 'Mango fruit tea', span: 'col-span-1' },
  { src: 'https://images.pexels.com/photos/14267667/pexels-photo-14267667.jpeg?auto=compress&cs=tinysrgb&w=700', alt: 'Multiple colorful bubble teas on tray', span: 'col-span-2' },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const highlights = [
    { icon: <Star size={20} className="text-amber-500" />, title: 'Premium Quality', desc: 'Fresh ingredients sourced daily for the best flavors.' },
    { icon: <Clock size={20} className="text-amber-500" />, title: 'Made Fresh', desc: 'Every cup prepared fresh to order, not mass-produced.' },
    { icon: <Leaf size={20} className="text-amber-500" />, title: 'Natural Flavors', desc: 'No artificial colors or preservatives in our drinks.' },
  ];

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Full-bleed shop photo background */}
        <div className="absolute inset-0">
          <img
            src={HERO_BG}
            alt="Barista preparing bubble tea"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/85 via-gray-900/60 to-gray-900/20" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span className="inline-block bg-amber-400/20 backdrop-blur-sm border border-amber-400/30 text-amber-300 text-sm font-semibold px-3 py-1 rounded-full mb-5">
              Handcrafted Bubble Tea
            </span>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight">
              Sip the
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                Boba Bliss
              </span>
            </h1>
            <p className="mt-5 text-lg text-gray-300 leading-relaxed max-w-md">
              Handcrafted bubble teas made with love. Creamy milk teas, refreshing fruit teas, classic taro, matcha — and everything in between.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('menu')}
                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-150 shadow-lg hover:shadow-amber-500/25 active:scale-95"
              >
                Explore Menu <ArrowRight size={18} />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl border border-white/20 transition-all duration-150"
              >
                Contact Us
              </button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-1.5">
                <div className="flex -space-x-1">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 border-2 border-gray-900/50" />
                  ))}
                </div>
                <span>200+ happy customers</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                ))}
                <span className="ml-1 text-gray-300">4.9 / 5</span>
              </div>
            </div>
          </div>

          {/* Hero image grid — real bubble tea photos */}
          <div className="hidden md:grid grid-cols-2 gap-3">
            <div className="space-y-3">
              <div className="relative overflow-hidden rounded-2xl shadow-xl h-52">
                <img src={heroGrid[0].src} alt={heroGrid[0].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">Classic Milk Tea</div>
              </div>
              <div className="relative overflow-hidden rounded-2xl shadow-xl h-40">
                <img src={heroGrid[1].src} alt={heroGrid[1].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">Taro Milk Tea</div>
              </div>
            </div>
            <div className="space-y-3 mt-6">
              <div className="relative overflow-hidden rounded-2xl shadow-xl h-40">
                <img src={heroGrid[2].src} alt={heroGrid[2].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">Matcha Bubble Tea</div>
              </div>
              <div className="relative overflow-hidden rounded-2xl shadow-xl h-52">
                <img src={heroGrid[3].src} alt={heroGrid[3].alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">Brown Sugar Boba</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Highlight Strip */}
      <section className="relative h-72 overflow-hidden">
        <img
          src={SHOP_INTERIOR}
          alt="Modern bubble tea shop interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 w-full">
            <p className="text-white/80 text-sm font-medium uppercase tracking-widest mb-1">Our Store</p>
            <h2 className="text-3xl font-bold text-white">Come Visit Boba Bliss</h2>
            <p className="text-gray-300 mt-1 text-sm">Miyapur, Hyderabad — Open daily 10 AM – 10 PM</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose Boba Bliss?</h2>
            <p className="text-gray-500 mt-3 max-w-md mx-auto">We take pride in every cup we craft.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {highlights.map((h, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-amber-50 border border-amber-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto shadow-sm mb-4">
                  {h.icon}
                </div>
                <h3 className="font-semibold text-gray-800 text-lg">{h.title}</h3>
                <p className="text-gray-500 text-sm mt-2 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Our Drinks</h2>
            <p className="text-gray-500 mt-3">Every cup is a work of art.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[200px]">
            {gallery.map((img, i) => (
              <div key={i} className={`${img.span} relative overflow-hidden rounded-2xl shadow-sm group cursor-pointer`}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  style={{} as React.CSSProperties}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-amber-500 to-orange-500">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to Order?</h2>
          <p className="text-amber-100 mt-3 text-lg">Browse our full menu and get your boba fix today.</p>
          <button
            onClick={() => onNavigate('menu')}
            className="mt-6 bg-white text-amber-600 font-semibold px-8 py-3 rounded-xl hover:bg-amber-50 transition-colors shadow-md"
          >
            View Full Menu
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm">&copy; {new Date().getFullYear()} BobaBliss. Made with love for boba lovers.</p>
        </div>
      </footer>
    </div>
  );
}
