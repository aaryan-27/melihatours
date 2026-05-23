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
      <div className="bg-primary/90 backdrop-blur-xl border-t border-gold/20 grid grid-cols-2 gap-px">
        <button
          onClick={callNow}
          className="flex items-center justify-center gap-2 py-4 text-snow text-sm font-medium hover:text-gold transition-colors"
        >
          <Phone className="w-4 h-4 text-gold" />
          Call Now
        </button>
        <button
          onClick={() => quickWhatsApp()}
          className="flex items-center justify-center gap-2 py-4 bg-gold-gradient text-primary text-sm font-semibold"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </button>
      </div>
    </motion.div>
  );
};

export default MobileBottomCTA;
