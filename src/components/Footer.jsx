import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { hotelContact } from '../data/hotelData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-green text-luxury-cream/80 border-t border-luxury-gold/30">
      {/* Upper Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand Intro */}
          <div className="space-y-6">
            <div>
              <span className="font-serif tracking-widest text-2xl font-bold text-luxury-gold block">
                THE BRIGADIER HOUSE
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase font-sans text-luxury-cream/65 block mt-1">
                Business Hotel & Luxury Stay
              </span>
            </div>
            <p className="font-sans text-sm leading-relaxed text-luxury-cream/70">
              Nestled in the heart of Civil Lines, Haldwani, The Brigadier House offers refined hospitality, combining contemporary business comforts with heritage-inspired warmth. Your gateway to Kumaon.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="font-serif text-lg tracking-wider text-luxury-gold font-medium mb-6 uppercase">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-luxury-gold hover:underline transition-all duration-200">Home</Link>
              </li>
              <li>
                <Link to="/rooms" className="hover:text-luxury-gold hover:underline transition-all duration-200">Rooms & Suites</Link>
              </li>
              <li>
                <Link to="/dining" className="hover:text-luxury-gold hover:underline transition-all duration-200">Dining</Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-luxury-gold hover:underline transition-all duration-200">Experiences</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-luxury-gold hover:underline transition-all duration-200">Gallery</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-luxury-gold hover:underline transition-all duration-200">About The House</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Guest Services */}
          <div>
            <h3 className="font-serif text-lg tracking-wider text-luxury-gold font-medium mb-6 uppercase">
              Guest Services
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/contact" className="hover:text-luxury-gold hover:underline transition-all duration-200">Book your Stay</Link>
              </li>
              <li>
                <a href={hotelContact.googleMapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-luxury-gold hover:underline transition-all duration-200">
                  Get Directions
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-luxury-gold hover:underline transition-all duration-200">Contact Hotel</Link>
              </li>
              <li>
                <span className="block text-xs text-luxury-cream/50 mt-4">Check-in: {hotelContact.checkIn}</span>
                <span className="block text-xs text-luxury-cream/50 mt-1">Check-out: {hotelContact.checkOut}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Coordinates */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg tracking-wider text-luxury-gold font-medium mb-6 uppercase">
              Contact Us
            </h3>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
              <span>{hotelContact.address}</span>
            </div>
            <div className="flex items-center gap-3 text-sm pt-2">
              <Phone className="w-5 h-5 text-luxury-gold shrink-0" />
              <a href={hotelContact.phoneLink} className="hover:text-luxury-gold transition duration-200">
                {hotelContact.phone}
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm pt-1">
              <Mail className="w-5 h-5 text-luxury-gold shrink-0" />
              <a href={`mailto:${hotelContact.email}`} className="hover:text-luxury-gold transition duration-200">
                {hotelContact.email}
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-luxury-gold/20 max-w-7xl mx-auto"></div>

      {/* Lower Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div>
          © 2026 {hotelContact.name}. All Rights Reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-luxury-gold transition duration-200">Privacy Policy</a>
          <a href="#" className="hover:text-luxury-gold transition duration-200">Terms & Conditions</a>
          <a href="#" className="hover:text-luxury-gold transition duration-200">Cancellation Policy</a>
        </div>
        <button
          onClick={scrollToTop}
          className="p-2 border border-luxury-gold/40 hover:bg-luxury-gold hover:text-luxury-green transition-all duration-300 rounded-sm"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
