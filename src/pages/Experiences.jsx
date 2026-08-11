import { Link } from 'react-router-dom';
import { Compass, Map, Briefcase, ChevronRight } from 'lucide-react';
import { regionalExperiences } from '../data/hotelData';

export default function Experiences() {
  return (
    <div className="bg-luxury-cream text-luxury-charcoal pt-24">
      {/* Short Hero Header */}
      <section className="relative py-20 bg-luxury-green text-center text-white border-b border-luxury-gold/30">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="/images/kumaon_landscape.jpg" 
            alt="Experiences Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-4">
          <span className="text-xs tracking-[0.25em] text-luxury-gold uppercase font-semibold">Uttarakhand</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-wide">Gateway to Kumaon</h1>
          <p className="text-white/70 max-w-lg mx-auto text-sm font-sans font-light">
            Discover Nainital, regional sights, and business conveniences at the junction of the plains and the mountains.
          </p>
        </div>
      </section>

      {/* Haldwani Location Context */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="overflow-hidden border border-luxury-gold/25 shadow-lg">
            <img 
              src="/images/kumaon_landscape.jpg" 
              alt="Beautiful Kumaon Hills" 
              className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-[2000ms]"
            />
          </div>

          <div className="space-y-6 lg:pl-4">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold block">Prime Destination</span>
            <h2 className="font-serif text-3xl text-luxury-green font-medium">Positioned Between Plains & Sights</h2>
            <p className="text-luxury-muted text-sm sm:text-base leading-relaxed font-sans">
              Haldwani is historically referred to as the Gateway to Kumaon. It represents the transition point where the plain roads climb up into the lush, mist-shrouded Kumaon hills of Uttarakhand. 
            </p>
            <p className="text-luxury-muted text-sm leading-relaxed font-sans">
              The Brigadier House, situated in the quiet Civil Lines neighborhood, provides an ideal base. Leisure travellers can make comfortable day trips to Nainital's lakes or quiet mountain paths. Meanwhile, corporate travellers appreciate our convenience, staying connected to commercial institutions in Bhotia Parao while returning to a peaceful stay.
            </p>
            
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex gap-3 text-xs font-semibold uppercase text-luxury-green">
                <ChevronRight className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>Nainital — Accessible via a scenic hill drive</span>
              </div>
              <div className="flex gap-3 text-xs font-semibold uppercase text-luxury-green">
                <ChevronRight className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>Kumaon Region — Pine woods and local cultural sights</span>
              </div>
              <div className="flex gap-3 text-xs font-semibold uppercase text-luxury-green">
                <ChevronRight className="w-4 h-4 text-luxury-gold shrink-0" />
                <span>Civil Lines Commercial Area — Walking distance to key hubs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Cards */}
      <section className="bg-white border-y border-luxury-gold/15 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold">Inspiration</span>
            <h2 className="font-serif text-3xl text-luxury-green font-medium">Regional Highlights</h2>
            <p className="text-luxury-muted text-sm font-sans">Three ways to experience your stay at The Brigadier House.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {regionalExperiences.map((exp) => (
              <div 
                key={exp.id} 
                className="border border-luxury-gold/20 bg-luxury-cream overflow-hidden group shadow-sm flex flex-col justify-between"
              >
                <div className="overflow-hidden h-56 relative">
                  <img 
                    src={exp.image} 
                    alt={exp.title} 
                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-luxury-green">{exp.title}</h3>
                    <p className="text-luxury-muted text-xs leading-relaxed font-sans">
                      {exp.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="text-[10px] tracking-widest text-luxury-gold uppercase font-bold">
                      Explore Sights
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leisure & Corporate Services Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm leading-relaxed">
          <div className="p-8 border border-luxury-gold/15 bg-white space-y-4">
            <div className="w-10 h-10 rounded-full bg-luxury-gold/10 flex items-center justify-center border border-luxury-gold/20">
              <Compass className="w-5 h-5 text-luxury-gold" />
            </div>
            <h3 className="font-serif text-xl font-bold text-luxury-green">Leisure Excursions</h3>
            <p className="text-luxury-muted font-sans text-xs">
              Planning to head up to Nainital, Bhimtal, or Sattal? Our cooperative reception desk can guide you with reliable local taxi coordinates, recommended driving times, and weather tips so you travel safely and comfortably.
            </p>
          </div>

          <div className="p-8 border border-luxury-gold/15 bg-white space-y-4">
            <div className="w-10 h-10 rounded-full bg-luxury-gold/10 flex items-center justify-center border border-luxury-gold/20">
              <Briefcase className="w-5 h-5 text-luxury-gold" />
            </div>
            <h3 className="font-serif text-xl font-bold text-luxury-green">Corporate Travelers</h3>
            <p className="text-luxury-muted font-sans text-xs">
              Stay productive with high-speed Wi-Fi, writing desks in rooms, and reliable backup power. The hotel is within quick driving distance of major banks, government offices, and local commercial landmarks in Haldwani.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-luxury-green text-luxury-cream border-t border-luxury-gold/30 py-16 text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-wide text-white">Start Your Kumaon Journey</h2>
          <p className="text-luxury-cream/70 text-sm font-sans max-w-lg mx-auto">
            Book your base stay with us in Civil Lines, Haldwani, and enjoy comfort before or after your mountain travels.
          </p>
          <div className="pt-2">
            <Link 
              to="/contact" 
              className="bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-green border border-luxury-gold font-bold px-8 py-3 text-xs uppercase tracking-widest transition duration-300 inline-block shadow-md"
            >
              BOOK YOUR STAY
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
