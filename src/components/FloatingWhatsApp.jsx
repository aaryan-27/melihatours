import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { quickWhatsApp } from '../utils/whatsapp';

const FloatingWhatsApp = () => {
  return (
    <motion.button
      onClick={() => quickWhatsApp()}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-24 md:bottom-6 right-5 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-500/40 blur-xl group-hover:blur-2xl transition-all animate-pulse" />
      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30" />
      <span className="relative grid place-items-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-xl shadow-emerald-500/30 group-hover:scale-110 transition-transform">
        <MessageCircle className="w-7 h-7 text-white fill-white/20" />
      </span>
    </motion.button>
  );
};

export default FloatingWhatsApp;
