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
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-24 md:bottom-6 right-5 z-40 grid place-items-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-900/30"
    >
      <MessageCircle className="w-7 h-7 text-white" />
    </motion.button>
  );
};

export default FloatingWhatsApp;
