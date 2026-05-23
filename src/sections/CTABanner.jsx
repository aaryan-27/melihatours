import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import { quickWhatsApp, callNow } from '../utils/whatsapp';
import { asset } from '../utils/asset';

const CTABanner = () => {
  return (
    <section className="section-padding relative">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[2rem] overflow-hidden"
        >
          <img src={asset('/10.jpeg')} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.2),transparent_50%)]" />
          <div className="absolute inset-0 shimmer-overlay opacity-40 pointer-events-none" />

          <div className="relative p-10 md:p-16 lg:p-24 grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3">
              <div className="badge-gold mb-6">Limited Slots — Spring 2026</div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-snow leading-[1.1] text-balance">
                Plan Your Dream <span className="text-gold-gradient italic">Kashmir Trip</span> Today
              </h2>
              <p className="mt-6 text-softgray max-w-xl text-base md:text-lg leading-relaxed">
                A short conversation, a beautiful proposal, a journey you will never forget. Talk to our local travel concierge — instantly.
              </p>
            </div>
            <div className="lg:col-span-2 flex flex-col gap-3">
              <button onClick={callNow} className="btn-outline justify-center w-full !py-4">
                <Phone className="w-4 h-4" /> Call Now
              </button>
              <button onClick={() => quickWhatsApp()} className="btn-primary justify-center w-full !py-4">
                <MessageCircle className="w-4 h-4" /> WhatsApp Inquiry
              </button>
              <div className="text-center text-xs text-softgray mt-3">Replies in under 5 minutes • 9 AM – 10 PM IST</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
