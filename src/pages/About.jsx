import { Link } from 'react-router-dom';
import { ShieldCheck, Users2, Building2, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-luxury-cream text-luxury-charcoal pt-24">
      {/* Page Hero Header */}
      <section className="relative py-20 bg-luxury-green text-center text-white border-b border-luxury-gold/30">
        <div className="absolute inset-0 z-0 opacity-15">
          <img 
            src="/images/hero_hotel.jpg" 
            alt="About Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-4">
          <span className="text-xs tracking-[0.25em] text-luxury-gold uppercase font-semibold">Our Ethos</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-wide">A House With Character</h1>
          <p className="text-white/70 max-w-lg mx-auto text-sm font-sans font-light">
            Discover the philosophy, boutique heritage design, and hospitality values behind The Brigadier House.
          </p>
        </div>
      </section>

      {/* Philosophy Split Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-6">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold block">Hospitality Re-imagined</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-luxury-green font-medium leading-tight">
              Where Character, Comfort & Warmth Converge
            </h2>
            <p className="text-luxury-muted text-sm sm:text-base leading-relaxed font-sans">
              Some places are remembered not simply for where they are, but for how they make you feel. The Brigadier House was envisioned as a boutique sanctuary in Civil Lines, Haldwani, designed to offer refined comfort for business travelers and vacationers alike.
            </p>
            <p className="text-luxury-muted text-sm leading-relaxed font-sans">
              Our philosophy centers on attentive, warm Indian hospitality. We believe that guest comfort is built on small, essential details: a clean, spacious room, high-speed connectivity, delicious local and global cuisines, and cooperative staff who treat every visitor like a welcome house guest.
            </p>
            <p className="text-luxury-muted text-sm leading-relaxed font-sans font-light italic border-l-2 border-luxury-gold pl-4">
              "We invite you to experience Haldwani not just as a passing transit town, but as a destination of comfort, heritage-like charm, and heartfelt care."
            </p>
          </div>

          <div className="overflow-hidden border border-luxury-gold/25 shadow-lg">
            <img 
              src="/images/hero_hotel.jpg" 
              alt="The Brigadier House Facade" 
              className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-[2000ms]"
            />
          </div>
        </div>
      </section>

      {/* Brand Pillars */}
      <section className="bg-white border-y border-luxury-gold/15 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Pillars</span>
            <h2 className="font-serif text-3xl text-luxury-green font-medium">Our Hospitality Values</h2>
            <p className="text-luxury-muted text-sm font-sans">The core principles that shape every guest stay and interaction.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Pillar 1 */}
            <div className="p-8 border border-luxury-gold/15 bg-luxury-cream/40 space-y-4 rounded-sm hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 rounded-full bg-luxury-gold/10 flex items-center justify-center border border-luxury-gold/20 mx-auto">
                <ShieldCheck className="w-6 h-6 text-luxury-gold" />
              </div>
              <h3 className="font-serif text-xl font-bold text-luxury-green">Uncompromised Cleanliness</h3>
              <p className="text-luxury-muted font-sans text-xs leading-relaxed">
                We maintain our rooms, corridors, dining tables, and pool to the highest hygiene standards. Our housekeeping is thorough, prompt, and responsive.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-8 border border-luxury-gold/15 bg-luxury-cream/40 space-y-4 rounded-sm hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 rounded-full bg-luxury-gold/10 flex items-center justify-center border border-luxury-gold/20 mx-auto">
                <HeartHandshake className="w-6 h-6 text-luxury-gold" />
              </div>
              <h3 className="font-serif text-xl font-bold text-luxury-green">Attentive Care</h3>
              <p className="text-luxury-muted font-sans text-xs leading-relaxed">
                Our front desk and room service staff are highly cooperative and trained to support guest needs—whether arranging regional transport or adjusting room templates.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-8 border border-luxury-gold/15 bg-luxury-cream/40 space-y-4 rounded-sm hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 rounded-full bg-luxury-gold/10 flex items-center justify-center border border-luxury-gold/20 mx-auto">
                <Building2 className="w-6 h-6 text-luxury-gold" />
              </div>
              <h3 className="font-serif text-xl font-bold text-luxury-green">Uttarakhand Roots</h3>
              <p className="text-luxury-muted font-sans text-xs leading-relaxed">
                We are proud of our location. From introducing Kumaoni spice dishes on our menus to helping you coordinate travels to Nainital, we represent the charm of our state.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-luxury-green text-luxury-cream border-t border-luxury-gold/30 py-20 text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-wide text-white">Experience Warm Hospitality</h2>
          <p className="text-luxury-cream/70 text-sm font-sans max-w-lg mx-auto">
            Our rooms are ready, and our kitchen is cooking. Reserve your stay at The Brigadier House today.
          </p>
          <div className="pt-4 flex gap-4 justify-center">
            <Link 
              to="/contact" 
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-green border border-luxury-gold font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition duration-300 shadow-md"
            >
              BOOK YOUR STAY
            </Link>
            <Link 
              to="/rooms" 
              className="bg-transparent hover:bg-white/10 text-luxury-gold border border-luxury-gold/40 font-bold px-8 py-3.5 text-xs uppercase tracking-widest transition duration-300"
            >
              EXPLORE ROOMS
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
