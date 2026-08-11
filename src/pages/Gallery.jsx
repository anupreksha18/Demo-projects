import { useState } from 'react';
import { galleryCategories, galleryItems } from '../data/hotelData';
import Lightbox from '../components/Lightbox';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter items based on category
  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-luxury-cream text-luxury-charcoal pt-24 min-h-screen">
      {/* Short Hero Header */}
      <section className="relative py-20 bg-luxury-green text-center text-white border-b border-luxury-gold/30">
        <div className="absolute inset-0 z-0 opacity-15">
          <img 
            src="/images/hero_hotel.jpg" 
            alt="Gallery Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-4">
          <span className="text-xs tracking-[0.25em] text-luxury-gold uppercase font-semibold">Visual Story</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-wide">The House Gallery</h1>
          <p className="text-white/70 max-w-lg mx-auto text-sm font-sans font-light">
            Take a visual tour through our heritage property, spacious rooms, refreshing pool, and dining layouts.
          </p>
        </div>
      </section>

      {/* Filter Categories Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="flex flex-wrap justify-center gap-3 border-b border-luxury-gold/15 pb-6">
          {galleryCategories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setLightboxOpen(false); // Close lightbox if changing category
              }}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm cursor-pointer ${
                activeCategory === category
                  ? 'bg-luxury-green text-luxury-cream border border-luxury-gold'
                  : 'bg-white text-luxury-green border border-luxury-gold/20 hover:border-luxury-gold hover:bg-luxury-cream'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry/Grid Image Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 text-luxury-muted text-sm font-sans">
            No images available in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div 
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative cursor-pointer overflow-hidden border border-luxury-gold/15 bg-white shadow-sm hover:shadow-lg transition-all duration-300 aspect-[4/3] sm:aspect-square"
              >
                {/* Image zoom on hover */}
                <img
                  src={item.image}
                  alt={item.caption || "Gallery item"}
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-103"
                  loading="lazy"
                />

                {/* Elegant overlay card details on hover */}
                <div className="absolute inset-0 bg-luxury-green/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-5 text-luxury-cream border border-luxury-gold/30">
                  <span className="text-[9px] tracking-widest uppercase text-luxury-gold font-bold mb-1">
                    {item.category}
                  </span>
                  <p className="font-serif italic text-sm leading-tight text-white line-clamp-2">
                    {item.caption}
                  </p>
                  <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-luxury-gold mt-3 inline-flex items-center gap-1">
                    Enlarge View +
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal Integration */}
      <Lightbox
        isOpen={lightboxOpen}
        images={filteredItems}
        currentIndex={currentIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
