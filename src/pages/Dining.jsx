import { Link } from 'react-router-dom';
import { ChefHat, Coffee, Award, UtensilsCrossed } from 'lucide-react';
import { diningExperiences } from '../data/hotelData';

export default function Dining() {
  return (
    <div className="bg-luxury-cream text-luxury-charcoal pt-24">
      {/* Page Hero Header */}
      <section className="relative py-20 bg-luxury-green text-center text-white border-b border-luxury-gold/30">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="/images/dining_dining.jpg" 
            alt="Dining Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-4">
          <span className="text-xs tracking-[0.25em] text-luxury-gold uppercase font-semibold">Gastronomy</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-wide">Taste the House</h1>
          <p className="text-white/70 max-w-lg mx-auto text-sm font-sans font-light">
            Indulge in carefully curated flavors, highlighting rich local Kumaoni culinary traditions alongside popular global cuisines.
          </p>
        </div>
      </section>

      {/* Main Dining Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold block">Hospitality Dining</span>
            <h2 className="font-serif text-3xl text-luxury-green font-medium">Delicious Food, Warm Ambience</h2>
            <p className="text-luxury-muted text-sm sm:text-base leading-relaxed font-sans">
              At The Brigadier House, dining is more than just a meal—it is an extension of our hospitality. Our clean, spacious dining rooms welcome you with a calming heritage ambiance, while our attentive staff ensures every request is accommodated. 
            </p>
            <p className="text-luxury-muted text-sm leading-relaxed font-sans">
              Guests frequently highlight the exceptional variety, cleanliness, and the authentic taste of our dishes. Whether enjoying your complimentary hot breakfast buffet in the morning, taking an executive business lunch, or requesting in-room dining services, we promise absolute quality.
            </p>
            
            {/* Short credentials grid */}
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-luxury-gold/10">
              <div className="flex gap-3">
                <Coffee className="w-5 h-5 text-luxury-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-bold text-luxury-green">Hot Buffet</h4>
                  <p className="text-xs text-luxury-muted">Complimentary breakfast with hot options daily.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <ChefHat className="w-5 h-5 text-luxury-gold shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-bold text-luxury-green">Local Spices</h4>
                  <p className="text-xs text-luxury-muted">Authentic Kumaoni lentils, gravies and breads.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden border border-luxury-gold/25 shadow-lg">
            <img 
              src="/images/dining_dining.jpg" 
              alt="Dining Table Setting" 
              className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-[2000ms]"
            />
          </div>
        </div>
      </section>

      {/* Dining Cards */}
      <section className="bg-white border-y border-luxury-gold/15 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Options</span>
            <h2 className="font-serif text-3xl text-luxury-green font-medium">Culinary Experiences</h2>
            <p className="text-luxury-muted text-sm font-sans">Explore dining settings designed to fit your schedule and cravings.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {diningExperiences.map((dining) => (
              <div 
                key={dining.id} 
                className="border border-luxury-gold/20 bg-luxury-cream overflow-hidden group shadow-sm flex flex-col justify-between"
              >
                <div className="overflow-hidden h-56 relative">
                  <img 
                    src={dining.image} 
                    alt={dining.name} 
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-luxury-green">{dining.name}</h3>
                    <p className="text-luxury-muted text-xs leading-relaxed font-sans">
                      {dining.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="text-[10px] tracking-widest text-luxury-gold uppercase font-bold">
                      Available Daily
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Table Reservation Enquiry CTA */}
      <section className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <UtensilsCrossed className="w-8 h-8 text-luxury-gold mx-auto" />
        <h2 className="font-serif text-3xl text-luxury-green font-medium">Table Reservations & Catering</h2>
        <p className="text-luxury-muted text-sm font-sans max-w-lg mx-auto">
          Hosting a business meal, family dinner, or looking to customize a group event menu? Send us an inquiry to organize catering and layouts.
        </p>
        <div className="pt-4">
          <Link 
            to="/contact" 
            className="bg-luxury-green hover:bg-luxury-green-hover text-luxury-cream border border-luxury-gold/50 font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition duration-300 inline-block shadow-md"
          >
            SEND DINING ENQUIRY
          </Link>
        </div>
      </section>
    </div>
  );
}
