import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, ShieldCheck, Star, MapPin, Users } from 'lucide-react';
import { quickWhatsApp } from '../utils/whatsapp';
import { asset } from '../utils/asset';

const destinations = ['Srinagar', 'Gulmarg', 'Pahalgam', 'Sonmarg', 'Doodhpathri'];

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yImage = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div style={{ y: yImage }} className="absolute inset-0 -top-10 -bottom-10">
        <img
          src={asset('/1.jpeg')}
          alt="Snowy Kashmir mountains"
          className="w-full h-full object-cover animate-slow-zoom"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/30 to-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(14,94,85,0.3),transparent_60%)]" />

      <motion.div style={{ y: yText, opacity }} className="relative z-10 h-full container-luxury flex flex-col justify-center pt-24 pb-32 md:pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="badge-gold w-fit mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" /> Crafted Kashmir Journeys Since 2018
        </motion.div>

        <h1 className="heading-display text-snow max-w-5xl text-balance">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="block"
          >
            Discover the
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="block"
          >
            beauty of <span className="text-gold-gradient italic">Kashmir</span>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="block text-3xl md:text-5xl lg:text-6xl font-display mt-3 text-snow/90"
          >
            with Meliha Tour & Travels
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 text-lg md:text-xl text-softgray max-w-2xl"
        >
          Luxury Tours • Houseboats • Honeymoon Trips • Adventure Experiences
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <Link to="/packages" className="btn-primary group">
            Explore Packages
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <button onClick={() => quickWhatsApp()} className="btn-outline group">
            <MessageCircle className="w-4 h-4" />
            WhatsApp Now
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-12 flex flex-wrap gap-2"
        >
          {destinations.map((d, i) => (
            <motion.span
              key={d}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-xs text-snow"
            >
              <MapPin className="w-3 h-3 text-gold" /> {d}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="hidden md:block absolute right-12 bottom-20 max-w-xs"
        >
          <div className="glass-dark rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute inset-0 shimmer-overlay pointer-events-none" />
            <div className="flex items-center gap-3 mb-4">
              <div className="flex -space-x-2">
                {[44, 47, 32].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/80?img=${i}`} alt="" className="w-8 h-8 rounded-full border-2 border-secondary" />
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 text-gold fill-gold" />)}
              </div>
            </div>
            <div className="text-2xl font-display text-snow">500+ Happy Travelers</div>
            <div className="text-xs text-softgray mt-1">Trusted by families & honeymooners worldwide</div>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-4 text-[11px] text-softgray">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-gold" /> Verified Local</span>
              <span className="inline-flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-gold" /> 24/7 Support</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="md:hidden mt-8 glass-dark rounded-2xl p-4 flex items-center gap-3"
        >
          <div className="flex -space-x-2 shrink-0">
            {[44, 47, 32].map((i) => (
              <img key={i} src={`https://i.pravatar.cc/80?img=${i}`} alt="" className="w-8 h-8 rounded-full border-2 border-secondary" />
            ))}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1 mb-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 text-gold fill-gold" />)}
            </div>
            <div className="text-sm font-display text-snow leading-tight">500+ Happy Travelers</div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-softgray z-10"
      >
        <span>Scroll</span>
        <span className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
