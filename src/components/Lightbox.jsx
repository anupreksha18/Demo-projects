import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ isOpen, images = [], currentIndex, onClose, onPrev, onNext }) {
  
  // Close and navigate with keyboard keys
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    // Prevent scrolling behind lightbox
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen || images.length === 0) return null;

  const currentItem = images[currentIndex];

  return (
    <div className="fixed inset-0 bg-black/95 z-[999] flex flex-col justify-between p-4 md:p-8 select-none animate-fade-in">
      
      {/* Top Bar: Counter & Close */}
      <div className="flex items-center justify-between text-white w-full max-w-7xl mx-auto">
        <span className="text-xs tracking-widest uppercase font-mono">
          Image {currentIndex + 1} of {images.length}
        </span>
        <button
          onClick={onClose}
          className="p-2 border border-white/20 hover:bg-white/10 hover:border-white transition rounded-full cursor-pointer"
          aria-label="Close Lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Area: Image + Navigation */}
      <div className="flex-grow flex items-center justify-between max-w-7xl mx-auto w-full relative">
        
        {/* Left Arrow */}
        <button
          onClick={onPrev}
          className="p-3 bg-black/50 text-white hover:bg-white/10 border border-white/10 hover:border-white transition rounded-full cursor-pointer absolute left-2 md:left-4 z-10 shrink-0"
          aria-label="Previous Image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* The Image */}
        <div className="w-full h-full flex items-center justify-center py-6 px-12">
          <img
            src={currentItem.image}
            alt={currentItem.caption || `Gallery item ${currentIndex + 1}`}
            className="max-w-full max-h-[70vh] md:max-h-[75vh] object-contain border border-luxury-gold/20 shadow-2xl select-none"
          />
        </div>

        {/* Right Arrow */}
        <button
          onClick={onNext}
          className="p-3 bg-black/50 text-white hover:bg-white/10 border border-white/10 hover:border-white transition rounded-full cursor-pointer absolute right-2 md:right-4 z-10 shrink-0"
          aria-label="Next Image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

      </div>

      {/* Bottom Bar: Caption */}
      <div className="text-center text-white/90 max-w-2xl mx-auto w-full pb-4">
        {currentItem.caption && (
          <p className="font-serif italic text-base md:text-lg text-luxury-gold">
            {currentItem.caption}
          </p>
        )}
        {currentItem.category && (
          <span className="inline-block mt-2 px-3 py-1 bg-white/10 text-[10px] tracking-widest uppercase rounded-sm">
            {currentItem.category}
          </span>
        )}
      </div>

    </div>
  );
}
