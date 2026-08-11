import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Navigation, MessageSquare } from 'lucide-react';
import { hotelContact } from '../data/hotelData';

export default function Contact() {
  const [searchParams] = useSearchParams();

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [message, setMessage] = useState('');

  // UI Flow States
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Populate form fields from query parameters if present
  useEffect(() => {
    const qCheckIn = searchParams.get('checkIn');
    const qCheckOut = searchParams.get('checkOut');
    const qAdults = searchParams.get('adults');
    const qChildren = searchParams.get('children');
    const qRooms = searchParams.get('rooms');

    if (qCheckIn) setCheckIn(qCheckIn);
    if (qCheckOut) setCheckOut(qCheckOut);
    if (qAdults) setAdults(Number(qAdults));
    if (qChildren) setChildren(Number(qChildren));
    if (qRooms) setRooms(Number(qRooms));

    if (qCheckIn && qCheckOut) {
      setMessage(`Hello, I would like to check availability and book a stay from ${qCheckIn} to ${qCheckOut}.`);
    }
  }, [searchParams]);

  // Date helpers
  const formatDate = (date) => {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
  };

  const getTomorrow = (dateStr) => {
    const baseDate = dateStr ? new Date(dateStr) : new Date();
    const tomorrow = new Date(baseDate);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return formatDate(tomorrow);
  };

  const handleCheckInChange = (e) => {
    const newCheckIn = e.target.value;
    setCheckIn(newCheckIn);
    if (checkOut && new Date(checkOut) <= new Date(newCheckIn)) {
      setCheckOut(getTomorrow(newCheckIn));
    }
    setError('');
  };

  const handleCheckOutChange = (e) => {
    const newCheckOut = e.target.value;
    if (checkIn && new Date(newCheckOut) <= new Date(checkIn)) {
      setError('Check-out must be after check-in.');
    } else {
      setError('');
      setCheckOut(newCheckOut);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Final validations
    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
      setError('Check-out date must fall after check-in date.');
      return;
    }

    if (!phone || phone.length < 10) {
      setError('Please provide a valid contact number.');
      return;
    }

    setError('');
    setSubmitted(true);
    // Scroll to top of success card
    window.scrollTo({ top: 150, behavior: 'smooth' });
  };

  return (
    <div className="bg-luxury-cream text-luxury-charcoal pt-24 min-h-screen">
      {/* Short Hero Header */}
      <section className="relative py-20 bg-luxury-green text-center text-white border-b border-luxury-gold/30">
        <div className="absolute inset-0 z-0 opacity-15">
          <img 
            src="/images/hero_hotel.jpg" 
            alt="Contact Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-4">
          <span className="text-xs tracking-[0.25em] text-luxury-gold uppercase font-semibold">Reservations</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-wide">Contact & Booking</h1>
          <p className="text-white/70 max-w-lg mx-auto text-sm font-sans font-light">
            Plan your stay, check room availability, or request special arrangements at The Brigadier House.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Coordinates (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold block">Coordinates</span>
              <h2 className="font-serif text-3xl text-luxury-green font-medium">The Brigadier House</h2>
              <p className="text-luxury-muted text-sm font-sans">
                Located in Haldwani's quiet Civil Lines area, keeping you connected to Nainital roads and local commerce.
              </p>
            </div>

            {/* Contact list details */}
            <div className="space-y-6 pt-4">
              {/* Address */}
              <div className="flex gap-4">
                <MapPin className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-luxury-green text-sm uppercase tracking-wide">Location</h4>
                  <p className="text-xs text-luxury-muted mt-1 leading-relaxed">{hotelContact.address}</p>
                  <a 
                    href={hotelContact.googleMapsLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1.5 text-[10px] tracking-widest uppercase font-bold text-luxury-gold hover:text-luxury-green transition-colors mt-2"
                  >
                    <Navigation className="w-3 h-3" /> Get Directions
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <Phone className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-luxury-green text-sm uppercase tracking-wide">Phone Assistance</h4>
                  <a href={hotelContact.phoneLink} className="text-sm text-luxury-muted mt-1 block hover:text-luxury-gold transition duration-200">
                    {hotelContact.phone}
                  </a>
                  <a href={hotelContact.phoneLink} className="text-[10px] tracking-widest uppercase font-bold text-luxury-gold hover:text-luxury-green transition-colors mt-1 block">
                    Call Direct Now
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <Mail className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-luxury-green text-sm uppercase tracking-wide">Email Inquiries</h4>
                  <a href={`mailto:${hotelContact.email}`} className="text-sm text-luxury-muted mt-1 block hover:text-luxury-gold transition duration-200">
                    {hotelContact.email}
                  </a>
                </div>
              </div>

              {/* Schedule */}
              <div className="flex gap-4">
                <Clock className="w-5 h-5 text-luxury-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-luxury-green text-sm uppercase tracking-wide">Stay Timings</h4>
                  <p className="text-xs text-luxury-muted mt-1">Check-In: {hotelContact.checkIn}</p>
                  <p className="text-xs text-luxury-muted mt-0.5">Check-Out: {hotelContact.checkOut}</p>
                </div>
              </div>
            </div>

            {/* Quick Action Cards */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-luxury-gold/15">
              <a 
                href={hotelContact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-green-200 bg-green-50 hover:bg-green-100/50 flex flex-col items-center text-center space-y-2 transition-all duration-300"
              >
                <MessageSquare className="w-5 h-5 text-[#25D366]" />
                <span className="text-[10px] tracking-widest uppercase font-bold text-green-800">WhatsApp Booking</span>
              </a>
              <a 
                href={hotelContact.phoneLink}
                className="p-4 border border-luxury-gold/20 bg-white hover:bg-luxury-cream flex flex-col items-center text-center space-y-2 transition-all duration-300"
              >
                <Phone className="w-5 h-5 text-luxury-burgundy" />
                <span className="text-[10px] tracking-widest uppercase font-bold text-luxury-green">Call Desk</span>
              </a>
            </div>
          </div>

          {/* Right Column: Inquiry Form / Success Screen (7 cols) */}
          <div className="lg:col-span-7">
            {submitted ? (
              /* Success Screen */
              <div className="bg-white border border-luxury-gold/30 p-8 md:p-12 text-center space-y-6 shadow-md fade-up">
                <CheckCircle className="w-16 h-16 text-luxury-green mx-auto" />
                <div className="space-y-2">
                  <h3 className="font-serif text-3xl text-luxury-green font-medium">Inquiry Received</h3>
                  <p className="text-luxury-muted text-sm font-sans max-w-md mx-auto">
                    Thank you for contacting The Brigadier House, {name}. A reservations coordinator has been notified and will call or email you shortly.
                  </p>
                </div>
                
                {/* Details Summary Card */}
                <div className="bg-luxury-cream border border-luxury-gold/15 p-6 text-left text-xs space-y-3 font-sans max-w-md mx-auto rounded-sm">
                  <span className="font-bold text-luxury-green tracking-wide uppercase block pb-2 border-b border-luxury-gold/10">Inquiry Summary</span>
                  <div className="flex justify-between">
                    <span className="text-luxury-muted">Contact Phone:</span>
                    <span className="font-semibold text-luxury-charcoal">{phone}</span>
                  </div>
                  {checkIn && (
                    <div className="flex justify-between">
                      <span className="text-luxury-muted">Dates Selected:</span>
                      <span className="font-semibold text-luxury-charcoal">{checkIn} to {checkOut}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-luxury-muted">Guests:</span>
                    <span className="font-semibold text-luxury-charcoal">{adults} Adults {children > 0 && `, ${children} Children`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-luxury-muted">Rooms requested:</span>
                    <span className="font-semibold text-luxury-charcoal">{rooms}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => {
                      setSubmitted(false);
                      // Clear form
                      setName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="border border-luxury-gold/50 text-luxury-green hover:bg-luxury-green hover:text-white hover:border-luxury-green text-xs uppercase tracking-widest font-bold py-3 px-6 transition duration-300 cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              /* Regular Inquiry Form */
              <div className="bg-white border border-luxury-gold/25 p-6 md:p-8 shadow-md space-y-6">
                <div>
                  <h3 className="font-serif text-2xl text-luxury-green font-medium">Send Booking Enquiry</h3>
                  <p className="text-luxury-muted text-xs font-sans mt-1">Provide your dates and preferences; our desk will check room slots and reach back.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-muted">Full Name *</label>
                      <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        placeholder="Amit Sharma"
                        className="w-full bg-luxury-cream/40 text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-muted">Phone Number *</label>
                      <input 
                        type="tel" 
                        value={phone} 
                        onChange={(e) => setPhone(e.target.value)} 
                        placeholder="086862 82834"
                        className="w-full bg-luxury-cream/40 text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-muted">Email Address *</label>
                    <input 
                      type="email" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)} 
                      placeholder="amit@gmail.com"
                      className="w-full bg-luxury-cream/40 text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200"
                      required
                    />
                  </div>

                  {/* Check-In and Check-Out Dates */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-muted">Check-In</label>
                      <input 
                        type="date" 
                        value={checkIn} 
                        min={formatDate(new Date())}
                        onChange={handleCheckInChange} 
                        className="w-full bg-luxury-cream/40 text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-muted">Check-Out</label>
                      <input 
                        type="date" 
                        value={checkOut} 
                        min={checkIn ? getTomorrow(checkIn) : formatDate(new Date())}
                        onChange={handleCheckOutChange} 
                        className="w-full bg-luxury-cream/40 text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200"
                      />
                    </div>
                  </div>

                  {/* Guests & Rooms Selectors */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-muted">Adults</label>
                      <select 
                        value={adults} 
                        onChange={(e) => setAdults(Number(e.target.value))}
                        className="w-full bg-luxury-cream/40 text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200"
                      >
                        {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-muted">Children</label>
                      <select 
                        value={children} 
                        onChange={(e) => setChildren(Number(e.target.value))}
                        className="w-full bg-luxury-cream/40 text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200"
                      >
                        {[0, 1, 2, 3, 4].map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-muted">Rooms</label>
                      <select 
                        value={rooms} 
                        onChange={(e) => setRooms(Number(e.target.value))}
                        className="w-full bg-luxury-cream/40 text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200"
                      >
                        {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-muted">Additional Messages / Requests</label>
                    <textarea 
                      rows="4" 
                      value={message} 
                      onChange={(e) => setMessage(e.target.value)} 
                      placeholder="Note any specific adjustments e.g. room category selection, catering preference, group visit instructions."
                      className="w-full bg-luxury-cream/40 text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200 font-sans"
                    ></textarea>
                  </div>

                  {/* Error Notification */}
                  {error && (
                    <p className="text-xs text-red-600 font-semibold font-sans">{error}</p>
                  )}

                  {/* Submit button */}
                  <div>
                    <button
                      type="submit"
                      className="w-full bg-luxury-green hover:bg-luxury-green-hover text-luxury-cream border border-luxury-gold/50 font-bold text-xs uppercase tracking-widest py-3.5 px-4 transition-all duration-300 shadow flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" /> SEND ENQUIRY
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Embedded Map Section */}
      <section className="bg-white border-t border-luxury-gold/20 py-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <span className="text-xs tracking-widest text-luxury-gold uppercase font-bold block">Map Coordinates</span>
            <h2 className="font-serif text-3xl text-luxury-green font-medium">How to Find Us</h2>
            <p className="text-luxury-muted text-sm font-sans max-w-md mx-auto">
              Behind Bajrang Lifestyle on Bareilly–Nainital Road in Haldwani. Perfect stopover before climbing up to Nainital.
            </p>
          </div>

          {/* Interactive Map Visual Placeholder */}
          <div className="max-w-4xl mx-auto h-[350px] border border-luxury-gold/20 shadow-lg relative overflow-hidden flex items-center justify-center bg-luxury-cream">
            <div className="absolute inset-0 z-0 opacity-40">
              <img 
                src="/images/hero_hotel.jpg" 
                alt="Map Background" 
                className="w-full h-full object-cover blur-sm"
              />
            </div>
            <div className="relative z-10 p-8 bg-white/95 border border-luxury-gold/30 text-center max-w-sm space-y-4">
              <MapPin className="w-8 h-8 text-luxury-gold mx-auto" />
              <h4 className="font-serif text-xl font-bold text-luxury-green">Bareilly–Nainital Road</h4>
              <p className="text-xs text-luxury-muted leading-relaxed font-sans">
                Behind Bajrang Lifestyle, Civil Lines, Bhotia Parao, Haldwani, Uttarakhand 263139
              </p>
              <a 
                href={hotelContact.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-luxury-green hover:bg-luxury-green-hover text-luxury-cream font-bold text-[10px] tracking-widest uppercase px-5 py-2.5 inline-block transition-all duration-300 shadow"
              >
                OPEN IN GOOGLE MAPS
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
