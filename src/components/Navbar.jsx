import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { hotelContact } from '../data/hotelData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    if (isHome) {
      window.addEventListener('scroll', handleScroll);
      // Run once in case page loaded scrolled down
      handleScroll();
    } else {
      setIsScrolled(true);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHome]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Rooms & Suites', path: '/rooms' },
    { name: 'Dining', path: '/dining' },
    { name: 'Experiences', path: '/experiences' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  // Classes for transition
  const navBgClass = isScrolled 
    ? 'bg-luxury-cream/95 backdrop-blur-md border-b border-luxury-gold/20 shadow-md text-luxury-charcoal py-4' 
    : 'bg-transparent text-white py-6';

  const linkClass = isScrolled 
    ? 'text-sm uppercase tracking-widest font-medium hover:text-luxury-gold hover-gold-line transition duration-300' 
    : 'text-sm uppercase tracking-widest font-medium text-white/90 hover:text-luxury-gold hover-gold-line transition duration-300';

  const titleClass = isScrolled
    ? 'font-serif tracking-widest text-lg md:text-xl font-bold text-luxury-green'
    : 'font-serif tracking-widest text-lg md:text-xl font-bold text-white';

  const ctaClass = isScrolled
    ? 'bg-luxury-green hover:bg-luxury-green-hover text-luxury-cream border border-luxury-gold/50 px-5 py-2.5 text-xs uppercase tracking-widest font-medium transition-all duration-300 flex items-center gap-1 shadow-sm'
    : 'bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white hover:text-luxury-green text-white px-5 py-2.5 text-xs uppercase tracking-widest font-medium transition-all duration-300 flex items-center gap-1';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <Link to="/" className="flex flex-col" onClick={() => setIsOpen(false)}>
            <span className={titleClass}>THE BRIGADIER HOUSE</span>
            <span className={`text-[9px] tracking-[0.25em] uppercase font-sans ${isScrolled ? 'text-luxury-muted' : 'text-white/70'}`}>
              Business Hotel & Luxury Stay
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={linkClass}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Book CTA */}
          <div className="hidden lg:block">
            <Link to="/contact" className={ctaClass}>
              BOOK YOUR STAY <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md focus:outline-none ${isScrolled ? 'text-luxury-green' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`lg:hidden fixed inset-x-0 top-[70px] bg-luxury-cream border-b border-luxury-gold/20 shadow-xl overflow-hidden transition-all duration-500 ease-in-out z-40 ${
          isOpen ? 'max-h-[calc(100vh-70px)] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3 bg-luxury-cream">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-serif uppercase tracking-widest text-luxury-charcoal border-b border-luxury-gold/10 hover:text-luxury-gold transition duration-200"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 px-3">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full bg-luxury-green hover:bg-luxury-green-hover text-luxury-cream text-center border border-luxury-gold px-4 py-3.5 text-sm uppercase tracking-widest font-semibold transition-all duration-300 block shadow-md"
            >
              BOOK YOUR STAY
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
