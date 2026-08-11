import { Phone, MessageCircle } from 'lucide-react';
import { hotelContact } from '../data/hotelData';

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40 select-none">
      {/* Phone Call (Hidden on Desktop, Visible on Mobile/Tablet) */}
      <a
        href={hotelContact.phoneLink}
        className="lg:hidden flex items-center justify-center w-12 h-12 rounded-full bg-luxury-burgundy text-white hover:bg-opacity-90 shadow-lg border border-luxury-gold/30 hover:scale-105 transition-all duration-300"
        title="Call The Brigadier House"
        aria-label="Call The Brigadier House"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* WhatsApp Chat (Visible everywhere) */}
      <a
        href={hotelContact.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3 rounded-full lg:rounded-l-full shadow-lg border border-white/20 hover:scale-[1.03] transition-all duration-300"
        title="Chat with us on WhatsApp"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 text-white shrink-0 fill-white" />
        <span className="hidden lg:inline text-xs font-semibold tracking-wider uppercase pr-2 max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap">
          Chat with us
        </span>
      </a>
    </div>
  );
}
