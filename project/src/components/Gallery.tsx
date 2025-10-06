import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const galleryItems = [
  {
    before: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/3422964/pexels-photo-3422964.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Polish & Ceramică Completă'
  },
  {
    before: 'https://images.pexels.com/photos/6873019/pexels-photo-6873019.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/6872664/pexels-photo-6872664.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Curățare Interior Profunzime'
  },
  {
    before: 'https://images.pexels.com/photos/7144222/pexels-photo-7144222.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Restaurare Faruri'
  },
  {
    before: 'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Detailing Exterior Complet'
  }
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBefore, setShowBefore] = useState(true);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
    setShowBefore(true);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
    setShowBefore(true);
  };

  return (
    <section id="gallery" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Portofoliu</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Vezi Diferența
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Rezultate care vorbesc de la sine - transformări complete realizate de echipa noastră
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="relative aspect-video">
              <img
                src={showBefore ? galleryItems[currentIndex].before : galleryItems[currentIndex].after}
                alt={galleryItems[currentIndex].title}
                className="w-full h-full object-cover transition-opacity duration-500"
              />

              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-white font-semibold">
                  {showBefore ? 'ÎNAINTE' : 'DUPĂ'}
                </span>
              </div>

              <button
                onClick={() => setShowBefore(!showBefore)}
                className="absolute top-4 right-4 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 shadow-lg"
              >
                {showBefore ? 'Vezi După' : 'Vezi Înainte'}
              </button>
            </div>

            <div className="p-6 bg-gradient-to-r from-gray-900 to-black border-t border-gray-800">
              <h3 className="text-xl font-bold text-white mb-2">
                {galleryItems[currentIndex].title}
              </h3>
              <div className="flex items-center justify-between">
                <p className="text-gray-400">
                  {currentIndex + 1} / {galleryItems.length}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={prevSlide}
                    className="bg-white/10 hover:bg-orange-600 text-white p-2 rounded-lg transition-all duration-300 border border-white/20 hover:border-orange-500"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="bg-white/10 hover:bg-orange-600 text-white p-2 rounded-lg transition-all duration-300 border border-white/20 hover:border-orange-500"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 mt-8">
            {galleryItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                  setShowBefore(true);
                }}
                className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  currentIndex === index
                    ? 'border-orange-500 shadow-lg shadow-orange-500/50'
                    : 'border-gray-800 hover:border-gray-600'
                }`}
              >
                <img
                  src={item.before}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="bg-white/10 hover:bg-gradient-to-r hover:from-orange-600 hover:to-red-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 border border-white/20 hover:border-transparent">
            Vezi Galeria Completă
          </button>
        </div>
      </div>
    </section>
  );
}
