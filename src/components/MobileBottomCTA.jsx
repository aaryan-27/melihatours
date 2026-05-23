import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import { callNow, quickWhatsApp } from '../utils/whatsapp';

const MobileBottomCTA = () => {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="md:hidden fixed bottom-0 inset-x-0 z-30 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="bg-primary border-t border-gold/30 grid grid-cols-2">
        <button
          onClick={callNow}
          className="flex items-center justify-center gap-2 py-4 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white text-sm font-semibold border-r border-primary/40 active:opacity-90 transition-opacity"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </button>
        <button
          onClick={() => quickWhatsApp()}
          className="flex items-center justify-center gap-2 py-4 bg-gold-gradient text-primary text-sm font-semibold active:opacity-90 transition-opacity"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </button>
      </div>
    </motion.div>
  );
};

export default MobileBottomCTA;
