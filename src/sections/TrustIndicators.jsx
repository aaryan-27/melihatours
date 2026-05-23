import { motion } from 'framer-motion';
import { Users, Headphones, MapPin, Sparkles } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const stats = [
  { icon: Users, end: 500, suffix: '+', label: 'Happy Travelers' },
  { icon: Headphones, end: 24, suffix: '/7', label: 'Customer Support' },
  { icon: MapPin, end: 7, suffix: '+', label: 'Years Local Expertise' },
  { icon: Sparkles, end: 100, suffix: '%', label: 'Customized Packages' },
];

const TrustIndicators = () => {
  return (
    <section className="relative py-20 md:py-28">
      <div className="absolute inset-0 bg-luxury-gradient opacity-30 -z-10" />
      <div className="container-luxury">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative glass-dark rounded-2xl p-6 md:p-8 text-center group hover:border-gold/40 transition-all"
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
              <div className="w-12 h-12 mx-auto mb-4 grid place-items-center rounded-full bg-gold/10 border border-gold/20 group-hover:bg-gold/20 transition-all">
                <s.icon className="w-5 h-5 text-gold" />
              </div>
              <div className="font-display text-4xl md:text-5xl text-gold-gradient">
                <AnimatedCounter end={s.end} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs md:text-sm uppercase tracking-[0.2em] text-softgray">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
