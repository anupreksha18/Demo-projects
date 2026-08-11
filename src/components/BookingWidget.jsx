import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Home, AlertCircle } from 'lucide-react';

export default function BookingWidget({ dark = false }) {
  const navigate = useNavigate();

  // Helper to format date to YYYY-MM-DD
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

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [error, setError] = useState('');

  // Set default dates on load
  useEffect(() => {
    const todayStr = formatDate(new Date());
    setCheckIn(todayStr);
    setCheckOut(getTomorrow(todayStr));
  }, []);

  const handleCheckInChange = (e) => {
    const newCheckIn = e.target.value;
    setCheckIn(newCheckIn);
    
    // Automatically shift check-out if it becomes invalid
    if (new Date(checkOut) <= new Date(newCheckIn)) {
      setCheckOut(getTomorrow(newCheckIn));
    }
    setError('');
  };

  const handleCheckOutChange = (e) => {
    const newCheckOut = e.target.value;
    if (new Date(newCheckOut) <= new Date(checkIn)) {
      setError('Check-out must be after check-in.');
    } else {
      setError('');
      setCheckOut(newCheckOut);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Please select valid check-in and check-out dates.');
      return;
    }

    const queryParams = new URLSearchParams({
      checkIn,
      checkOut,
      adults: adults.toString(),
      children: children.toString(),
      rooms: rooms.toString()
    });

    navigate(`/contact?${queryParams.toString()}`);
  };

  const containerStyle = dark 
    ? 'bg-luxury-green border border-luxury-gold/30 text-luxury-cream p-6 lg:p-8 shadow-2xl'
    : 'bg-luxury-cream border border-luxury-gold/30 text-luxury-charcoal p-6 lg:p-8 shadow-2xl';

  const labelClass = dark ? 'text-luxury-cream/70' : 'text-luxury-muted';
  const inputClass = dark
    ? 'w-full bg-luxury-green-hover text-luxury-cream border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200'
    : 'w-full bg-white text-luxury-charcoal border border-luxury-gold/20 focus:border-luxury-gold p-3 text-sm focus:outline-none transition duration-200';

  return (
    <div className={`${containerStyle} relative w-full`}>
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end">
        {/* Check In */}
        <div className="space-y-2">
          <label className={`block text-xs uppercase tracking-widest font-semibold flex items-center gap-2 ${labelClass}`}>
            <Calendar className="w-3.5 h-3.5 text-luxury-gold" /> Check-In
          </label>
          <input 
            type="date" 
            value={checkIn}
            min={formatDate(new Date())}
            onChange={handleCheckInChange}
            className={inputClass}
            required
          />
        </div>

        {/* Check Out */}
        <div className="space-y-2">
          <label className={`block text-xs uppercase tracking-widest font-semibold flex items-center gap-2 ${labelClass}`}>
            <Calendar className="w-3.5 h-3.5 text-luxury-gold" /> Check-Out
          </label>
          <input 
            type="date" 
            value={checkOut}
            min={getTomorrow(checkIn)}
            onChange={handleCheckOutChange}
            className={inputClass}
            required
          />
        </div>

        {/* Guests Selection */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className={`block text-xs uppercase tracking-widest font-semibold flex items-center gap-1.5 ${labelClass}`}>
              <Users className="w-3.5 h-3.5 text-luxury-gold" /> Adults
            </label>
            <select 
              value={adults} 
              onChange={(e) => setAdults(Number(e.target.value))}
              className={inputClass}
            >
              {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className={`block text-xs uppercase tracking-widest font-semibold flex items-center gap-1.5 ${labelClass}`}>
              <Users className="w-3.5 h-3.5 text-luxury-gold" /> Children
            </label>
            <select 
              value={children} 
              onChange={(e) => setChildren(Number(e.target.value))}
              className={inputClass}
            >
              {[0, 1, 2, 3, 4].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>

        {/* Rooms Selection */}
        <div className="space-y-2">
          <label className={`block text-xs uppercase tracking-widest font-semibold flex items-center gap-2 ${labelClass}`}>
            <Home className="w-3.5 h-3.5 text-luxury-gold" /> Rooms
          </label>
          <select 
            value={rooms} 
            onChange={(e) => setRooms(Number(e.target.value))}
            className={inputClass}
          >
            {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full bg-luxury-gold hover:bg-luxury-gold-dark text-luxury-green font-bold text-xs uppercase tracking-widest py-3.5 px-4 transition-all duration-300 shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
          >
            CHECK AVAILABILITY
          </button>
        </div>
      </form>

      {/* Date Warning */}
      {error && (
        <div className="absolute left-6 right-6 -bottom-12 md:-bottom-8 flex items-center gap-2 bg-red-950/90 text-red-200 border border-red-800 text-xs py-2 px-3 rounded shadow-md z-10 transition duration-300">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
