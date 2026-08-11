import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { rooms, verifiedAmenities } from '../data/hotelData';

export default function Rooms() {
  return (
    <div className="bg-luxury-cream text-luxury-charcoal pt-24">
      {/* Short Hero Header */}
      <section className="relative py-20 bg-luxury-green text-center text-white border-b border-luxury-gold/30">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="/images/deluxe_room.jpg" 
            alt="Rooms Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-4">
          <span className="text-xs tracking-[0.25em] text-luxury-gold uppercase font-semibold">Accommodation</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-wide">Rooms & Suites</h1>
          <p className="text-white/70 max-w-lg mx-auto text-sm font-sans font-light">
            Thoughtfully designed spaces for restful stays, combining heritage charm with modern business comforts.
          </p>
        </div>
      </section>

      {/* Rooms List - Alternating layouts for luxury feel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-24">
          {rooms.map((room, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={room.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center border-b border-luxury-gold/10 pb-16 last:border-0 last:pb-0"
              >
                {/* Image Column */}
                <div className={`lg:col-span-6 overflow-hidden border border-luxury-gold/20 shadow-lg ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="w-full h-[350px] md:h-[420px] object-cover hover:scale-105 transition-transform duration-[2000ms] ease-out"
                  />
                </div>

                {/* Details Column */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="space-y-2">
                    <div className="flex justify-between items-baseline">
                      <h2 className="font-serif text-2xl sm:text-3xl text-luxury-green font-medium">
                        {room.name}
                      </h2>
                      <span className="font-serif text-xl text-luxury-gold font-semibold">
                        From {room.pricePlaceholder}<span className="text-xs text-luxury-muted font-sans font-normal">/night</span>
                      </span>
                    </div>
                    <div className="flex gap-4 text-xs font-sans text-luxury-muted tracking-wider uppercase font-semibold">
                      <span>Size: {room.size}</span>
                      <span>•</span>
                      <span>Capacity: {room.capacity}</span>
                    </div>
                  </div>

                  <p className="text-luxury-muted text-sm leading-relaxed font-sans">
                    {room.description}
                  </p>

                  {/* Room Amenities list */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] tracking-widest text-luxury-gold uppercase font-bold block">Room Amenities</span>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                      {room.amenities.map((amenity, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-sans text-luxury-charcoal">
                          <Check className="w-3.5 h-3.5 text-luxury-gold shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Link
                      to={`/contact?checkIn=&checkOut=&adults=2&children=0&rooms=1`}
                      className="bg-luxury-green hover:bg-luxury-green-hover text-luxury-cream text-center text-xs uppercase tracking-widest font-bold py-3 px-6 transition duration-300 border border-luxury-gold/20"
                    >
                      Book This Room
                    </Link>
                    <Link
                      to="/contact"
                      className="border border-luxury-gold/50 text-luxury-green hover:bg-luxury-green hover:text-white hover:border-luxury-green text-center text-xs uppercase tracking-widest font-bold py-3 px-6 transition duration-300"
                    >
                      Enquire Details
                    </Link>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Verified General Amenities */}
      <section className="bg-white border-t border-luxury-gold/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Services & Features</span>
            <h2 className="font-serif text-3xl text-luxury-green font-medium">Hotel Facilities</h2>
            <p className="text-luxury-muted text-sm font-sans">Verified guest amenities provided to make your stay completely effortless.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {verifiedAmenities.map((amenity) => (
              <div 
                key={amenity.id} 
                className="p-6 border border-luxury-gold/15 bg-luxury-cream/50 space-y-3 rounded-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-luxury-gold/10 flex items-center justify-center border border-luxury-gold/20">
                    <Check className="w-4 h-4 text-luxury-gold" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-luxury-green">{amenity.name}</h3>
                </div>
                <p className="text-luxury-muted text-xs leading-relaxed font-sans pl-11">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA Section */}
      <section className="bg-luxury-green text-luxury-cream border-t border-luxury-gold/30 py-16 text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-wide text-white">Experience Seamless Stays</h2>
          <p className="text-luxury-cream/70 text-sm font-sans max-w-lg mx-auto">
            Ready to secure your booking or want a custom group plan? Talk to our reservation specialists today.
          </p>
          <div className="flex gap-4 justify-center pt-2">
            <Link 
              to="/contact" 
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-green border border-luxury-gold font-bold px-6 py-3 text-xs uppercase tracking-widest transition duration-300"
            >
              BOOK YOUR STAY
            </Link>
            <a 
              href="tel:+918686282834"
              className="bg-transparent hover:bg-white/10 text-luxury-gold border border-luxury-gold/40 font-bold px-6 py-3 text-xs uppercase tracking-widest transition duration-300"
            >
              CALL DIRECT
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
