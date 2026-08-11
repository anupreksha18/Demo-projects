import { Link } from 'react-router-dom';
import { ArrowRight, Check, Star, MessageSquare, ShieldCheck, MapPin } from 'lucide-react';
import BookingWidget from '../components/BookingWidget';
import { rooms, testimonials, hotelContact } from '../data/hotelData';

export default function Home() {
  const exploreSection = () => {
    const section = document.getElementById('introduction');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-luxury-cream text-luxury-charcoal">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-between items-center text-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero_hotel.jpg" 
            alt="The Brigadier House Haldwani" 
            className="w-full h-full object-cover transform scale-100 hover:scale-[1.02] transition-transform duration-10000 ease-out brightness-[0.4]"
          />
        </div>

        {/* Top Spacer to push down content */}
        <div className="h-20"></div>

        {/* Hero Copy (Editorial Layout) */}
        <div className="relative z-10 px-4 max-w-4xl mx-auto flex-grow flex flex-col justify-center items-center">
          <span className="text-xs tracking-[0.3em] text-luxury-gold uppercase font-semibold mb-4 animate-fade-in block">
            Welcome to Haldwani
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-white font-medium leading-[1.1] mb-6 tracking-wide drop-shadow-sm">
            A Heritage Stay,<br />Refined for Today.
          </h1>
          <p className="text-white/80 max-w-xl text-base md:text-lg font-sans font-light leading-relaxed mb-8">
            Discover timeless hospitality, elegant surroundings, and warm Uttarakhand charm at The Brigadier House.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/contact" 
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-green border border-luxury-gold font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition-all duration-300 shadow-lg cursor-pointer"
            >
              BOOK YOUR STAY
            </Link>
            <button 
              onClick={exploreSection}
              className="bg-white/10 hover:bg-white text-white hover:text-luxury-green border border-white/30 font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition-all duration-300 shadow-lg cursor-pointer"
            >
              EXPLORE THE HOUSE
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 hidden md:flex flex-col items-center mb-10 text-white/50 hover:text-white transition duration-300">
          <span className="text-[9px] tracking-widest uppercase mb-2">Scroll Down</span>
          <div className="w-0.5 h-8 bg-luxury-gold/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-luxury-gold animate-bounce"></div>
          </div>
        </div>

        {/* Absolute Booking Widget at the bottom */}
        <div className="relative z-20 w-full max-w-7xl px-4 lg:px-8 mb-[-32px] md:mb-[-40px]">
          <BookingWidget />
        </div>
      </section>

      {/* Extra space below hero to compensate for the overlapping booking widget */}
      <div className="h-16 md:h-24"></div>

      {/* 2. INTRODUCTION SECTION */}
      <section id="introduction" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Beautiful split view image */}
          <div className="overflow-hidden border border-luxury-gold/25 shadow-xl">
            <img 
              src="/images/hero_hotel.jpg" 
              alt="Where Heritage Meets Hospitality" 
              className="w-full h-[450px] object-cover transition-transform duration-[2000ms] hover:scale-105"
            />
          </div>

          {/* Right: Copy with Vertical Gold Divider */}
          <div className="flex gap-6 lg:gap-10">
            <div className="hidden sm:block w-px bg-luxury-gold shrink-0 self-stretch my-4"></div>
            <div className="space-y-6">
              <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold block">
                The Brigadier House
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-luxury-green font-medium leading-tight">
                Where Heritage Meets Hospitality
              </h2>
              <p className="text-luxury-muted font-sans text-sm sm:text-base leading-relaxed">
                Nestled in Civil Lines, Haldwani, The Brigadier House offers a refined stay that combines heritage character with contemporary comfort. Whether you're visiting for business, a family getaway, or embarking on a journey through the scenic Kumaon hills, every stay is crafted around warmth, comfort, and attentive hospitality.
              </p>
              <div className="pt-2">
                <Link 
                  to="/about" 
                  className="font-semibold text-xs tracking-widest uppercase text-luxury-green hover:text-luxury-gold transition-colors duration-200 flex items-center gap-1.5"
                >
                  DISCOVER OUR STORY <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOTEL CREDENTIALS / HIGHLIGHTS */}
      <section className="bg-white border-y border-luxury-gold/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x divide-luxury-gold/20">
            <div className="space-y-1">
              <div className="flex justify-center items-center gap-1.5 text-luxury-green">
                <Star className="w-5 h-5 fill-luxury-gold text-luxury-gold shrink-0" />
                <span className="font-serif text-2xl sm:text-3xl font-semibold">4.6★</span>
              </div>
              <p className="text-[10px] tracking-widest uppercase text-luxury-muted font-medium">Guest Rating</p>
            </div>
            <div className="space-y-1 pt-4 sm:pt-0">
              <div className="flex justify-center items-center gap-1.5 text-luxury-green">
                <MessageSquare className="w-5 h-5 text-luxury-gold shrink-0" />
                <span className="font-serif text-2xl sm:text-3xl font-semibold">140+</span>
              </div>
              <p className="text-[10px] tracking-widest uppercase text-luxury-muted font-medium">Verified Reviews</p>
            </div>
            <div className="space-y-1 pt-4 sm:pt-0">
              <div className="flex justify-center items-center gap-1.5 text-luxury-green">
                <ShieldCheck className="w-5 h-5 text-luxury-gold shrink-0" />
                <span className="font-serif text-2xl sm:text-3xl font-semibold">24/7</span>
              </div>
              <p className="text-[10px] tracking-widest uppercase text-luxury-muted font-medium">Warm Hospitality</p>
            </div>
            <div className="space-y-1 pt-4 sm:pt-0">
              <div className="flex justify-center items-center gap-1.5 text-luxury-green">
                <MapPin className="w-5 h-5 text-luxury-gold shrink-0" />
                <span className="font-serif text-xl sm:text-2xl font-semibold uppercase">Haldwani</span>
              </div>
              <p className="text-[10px] tracking-widest uppercase text-luxury-muted font-medium">Gateway to Kumaon</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ROOMS & SUITES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Accommodation</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-luxury-green font-medium">Stay in Comfort</h2>
          <p className="text-luxury-muted text-sm font-sans">Thoughtfully designed spaces for restful stays, combining classic architecture with modern amenities.</p>
        </div>

        {/* Grid layout for rooms (First 3 rooms) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.slice(0, 3).map((room) => (
            <div 
              key={room.id} 
              className="bg-white border border-luxury-gold/20 overflow-hidden shadow-sm group hover:shadow-xl transition-all duration-300"
            >
              {/* Room Image with slow zoom */}
              <div className="overflow-hidden h-64 relative">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-luxury-green text-luxury-cream text-[10px] tracking-widest uppercase font-semibold px-3 py-1.5 border border-luxury-gold/30">
                  From {room.pricePlaceholder}
                </div>
              </div>

              {/* Room Details */}
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-serif text-xl font-bold text-luxury-green group-hover:text-luxury-gold transition duration-200">
                    {room.name}
                  </h3>
                  <span className="text-[11px] font-mono text-luxury-muted shrink-0 mt-1">{room.size}</span>
                </div>
                
                <p className="text-luxury-muted text-xs leading-relaxed line-clamp-2 h-8 font-sans">
                  {room.description}
                </p>

                {/* Capacity & Core Info */}
                <div className="text-[10px] font-sans tracking-wider uppercase text-luxury-muted/70 flex gap-4 pt-2 border-t border-luxury-gold/10">
                  <span>Capacity: {room.capacity}</span>
                </div>

                {/* View Details / Book buttons */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Link 
                    to="/rooms"
                    className="border border-luxury-gold/50 text-luxury-green hover:bg-luxury-green hover:text-white hover:border-luxury-green text-center text-[10px] tracking-widest uppercase font-bold py-2.5 transition duration-300"
                  >
                    View Details
                  </Link>
                  <Link 
                    to="/contact"
                    className="bg-luxury-green hover:bg-luxury-green-hover text-luxury-cream text-center text-[10px] tracking-widest uppercase font-bold py-2.5 transition duration-300 border border-luxury-gold/20"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Explore All Rooms Link */}
        <div className="text-center mt-12">
          <Link 
            to="/rooms" 
            className="inline-flex items-center gap-1 text-xs uppercase tracking-widest font-semibold text-luxury-green hover:text-luxury-gold transition-colors duration-200"
          >
            EXPLORE ALL ROOMS <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 5. FEATURED ROOM / EXPERIENCE SECTION */}
      <section className="bg-white border-y border-luxury-gold/15 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Details (5 cols) */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-20 flex flex-col justify-center space-y-6">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Your Stay, Your Way</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-luxury-green font-medium leading-tight">
              Curated Amenities for Exceptional Comfort
            </h2>
            <p className="text-luxury-muted text-sm leading-relaxed">
              Every room and common area at The Brigadier House is designed to ensure you feel at home. From fast connectivity for business to refreshing recreational amenities.
            </p>
            
            {/* Tick List */}
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold tracking-wide text-luxury-charcoal uppercase">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>Comfortable Rooms</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>Complimentary Wi-Fi</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>Free Breakfast</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>Secure Parking</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>Air Conditioning</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>Attentive Staff</span>
              </div>
            </div>

            <div className="pt-4">
              <Link 
                to="/about"
                className="bg-luxury-green hover:bg-luxury-green-hover text-luxury-cream border border-luxury-gold/50 text-xs tracking-widest uppercase font-semibold px-6 py-3.5 inline-block transition-all duration-300 shadow"
              >
                VIEW AMENITIES
              </Link>
            </div>
          </div>

          {/* Right Column: Large landscape image (7 cols) */}
          <div className="lg:col-span-7 h-96 lg:h-auto min-h-[400px] relative">
            <img 
              src="/images/swimming_pool.jpg" 
              alt="Outdoor Swimming Pool at The Brigadier House" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. DINING TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Photo Block (7 cols) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="relative group overflow-hidden border border-luxury-gold/25 shadow-xl">
              <img 
                src="/images/dining_dining.jpg" 
                alt="Luxury Dining Experience at The Brigadier House" 
                className="w-full h-[450px] object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition duration-500"></div>
            </div>
          </div>

          {/* Text Block (5 cols) */}
          <div className="lg:col-span-5 space-y-6 order-1 lg:order-2">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Gastronomy</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-luxury-green font-medium">Taste the House</h2>
            <p className="text-luxury-muted text-sm leading-relaxed">
              From comforting Indian classics and local Kumaoni delicacies to global favorites, discover dining options that complement the hospitality and warmth of The Brigadier House. Enjoy clean, spacious dining rooms and personalized, attentive table service.
            </p>
            <div className="pt-2">
              <Link 
                to="/dining" 
                className="bg-luxury-green hover:bg-luxury-green-hover text-luxury-cream border border-luxury-gold/50 text-xs tracking-widest uppercase font-semibold px-6 py-3.5 inline-block transition-all duration-300 shadow"
              >
                EXPLORE DINING
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 7. EXPERIENCES / HALDWANI TEASER */}
      <section className="bg-white border-y border-luxury-gold/15 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Uttarakhand Exploration</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-luxury-green font-medium">Your Gateway to Kumaon</h2>
            <p className="text-luxury-muted text-sm">Haldwani connects the plains to the majestic mountains of Uttarakhand. Step out to explore the wonders nearby.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Nainital Card */}
            <div className="border border-luxury-gold/20 bg-luxury-cream group overflow-hidden flex flex-col justify-between">
              <div className="overflow-hidden h-48 relative">
                <img 
                  src="/images/kumaon_landscape.jpg" 
                  alt="Nainital Lake City" 
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-luxury-green">Nainital</h3>
                  <p className="text-luxury-muted text-xs leading-relaxed font-sans">
                    Explore the lake city, Naini Temple, scenic boating, and timeless mountain charm, located just a scenic mountain drive away.
                  </p>
                </div>
              </div>
            </div>

            {/* Kumaon Card */}
            <div className="border border-luxury-gold/20 bg-luxury-cream group overflow-hidden flex flex-col justify-between">
              <div className="overflow-hidden h-48 relative">
                <img 
                  src="/images/kumaon_landscape.jpg" 
                  alt="Kumaon Hills Landscape" 
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-luxury-green">Kumaon Valley</h3>
                  <p className="text-luxury-muted text-xs leading-relaxed font-sans">
                    Discover local temples, pine forests, pristine valleys, and the quiet scenic beauty of the Kumaon region in Uttarakhand.
                  </p>
                </div>
              </div>
            </div>

            {/* Business Card */}
            <div className="border border-luxury-gold/20 bg-luxury-cream group overflow-hidden flex flex-col justify-between">
              <div className="overflow-hidden h-48 relative">
                <img 
                  src="/images/hero_hotel.jpg" 
                  alt="Business and corporate stays" 
                  className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-luxury-green">Business & Corporate</h3>
                  <p className="text-luxury-muted text-xs leading-relaxed font-sans">
                    Stay conveniently connected and comfortable while taking meetings or hosting enquiries in Haldwani's key business hub.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/experiences" 
              className="inline-flex items-center gap-1 text-xs uppercase tracking-widest font-semibold text-luxury-green hover:text-luxury-gold transition-colors duration-200"
            >
              EXPLORE HALDWANI <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. HERITAGE / STORY SECTION */}
      <section className="relative py-32 overflow-hidden text-center text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero_hotel.jpg" 
            alt="Heritage character background" 
            className="w-full h-full object-cover brightness-[0.3]"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-6">
          <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Our Ethos</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-wide">A House with Character</h2>
          <p className="text-white/80 font-sans font-light leading-relaxed text-sm sm:text-base italic max-w-xl mx-auto">
            "Some places are remembered not simply for where they are, but for how they make you feel. The Brigadier House is envisioned as a place where character, comfort, and hospitality come together."
          </p>
          <div className="pt-4">
            <Link 
              to="/about" 
              className="border border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-green font-bold text-xs tracking-widest uppercase px-6 py-3 inline-block transition-all duration-300"
            >
              READ OUR STORY
            </Link>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Guest Experiences</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-luxury-green font-medium">What Our Guests Say</h2>
          <p className="text-luxury-muted text-sm font-sans">Read reviews from guests who have experienced our hospitality and comfortable stays.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div 
              key={t.id} 
              className="bg-white border border-luxury-gold/20 p-8 space-y-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
            >
              {/* Stars & Text */}
              <div className="space-y-4">
                <div className="flex gap-1 text-luxury-gold">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-luxury-gold" />
                  ))}
                </div>
                <p className="text-luxury-charcoal/90 text-sm font-sans leading-relaxed italic">
                  "{t.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex justify-between items-center pt-4 border-t border-luxury-gold/10 text-xs">
                <div>
                  <span className="font-bold text-luxury-green block">{t.author}</span>
                  <span className="text-luxury-muted text-[10px]">{t.role}</span>
                </div>
                <span className="text-luxury-muted text-[10px] tracking-wider uppercase font-mono">{t.stayDate}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. BOOKING CTA (Dark-green section) */}
      <section className="bg-luxury-green text-luxury-cream border-t border-luxury-gold/30 py-20 relative overflow-hidden">
        {/* Subtle decorative gold line */}
        <div className="absolute top-0 inset-x-0 h-1 bg-luxury-gold"></div>

        <div className="max-w-4xl mx-auto text-center px-4 space-y-8">
          <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-wide">
            Make Your Stay Memorable
          </h2>
          <p className="text-luxury-cream/70 max-w-xl mx-auto text-sm font-sans font-light leading-relaxed">
            Reserve your business stay or family getaway directly with us for priority check-in assistance, custom room adjustments, and dining coordination.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/contact" 
              className="w-full sm:w-auto bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-green border border-luxury-gold font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition-all duration-300 shadow-md"
            >
              BOOK YOUR STAY
            </Link>
            <a 
              href={hotelContact.phoneLink}
              className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-luxury-gold border border-luxury-gold/50 font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition-all duration-300"
            >
              CALL THE HOTEL
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
