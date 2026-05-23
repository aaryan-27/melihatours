import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Anchor, Wifi, Coffee, Heart } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { asset } from '../utils/asset';

const amenities = [
  { icon: Anchor, label: 'Private Dock' },
  { icon: Coffee, label: 'In-house Chef' },
  { icon: Heart, label: 'Romantic Setup' },
  { icon: Wifi, label: 'Modern Amenities' },
];

const HouseboatShowcase = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={asset('/7.jpeg')} alt="" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/80 to-primary" />
      </div>
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <SectionTitle
              eyebrow="Floating Palaces"
              title="Sleep on Dal Lake in a Houseboat Built for Royalty"
              subtitle="Walnut-carved ceilings, brass lanterns, Persian rugs and the gentle lap of water — a Kashmir tradition lived in the most beautiful way."
              align="left"
            />

            <div className="grid grid-cols-2 gap-3 mt-8 max-w-md">
              {amenities.map((a) => (
                <motion.div
                  key={a.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 glass-dark rounded-xl p-3"
                >
                  <a.icon className="w-4 h-4 text-gold shrink-0" />
                  <span className="text-sm text-snow">{a.label}</span>
                </motion.div>
              ))}
            </div>

            <ul className="mt-8 space-y-3">
              {['Curated 3★ to 7★ premium houseboats', 'Sunset shikara on arrival', 'Traditional Kashmiri kahwa included', 'Choice of veg, non-veg or fusion menus'].map((it) => (
                <li key={it} className="flex items-start gap-3 text-sm text-softgray">
                  <Check className="w-4 h-4 text-gold mt-1 shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>

            <Link to="/houseboats" className="btn-primary mt-10 group">
              Explore Houseboats
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden"
            >
              <img src={asset('/7.jpeg')} alt="Luxury houseboat" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
              <div className="absolute inset-0 shimmer-overlay pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-5">
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-1">Featured Stay</div>
                <div className="font-display text-2xl text-snow">The Pearl of Dal</div>
                <div className="text-xs text-softgray mt-1">Century-old heritage • 3 Premium Suites</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="hidden md:block absolute -bottom-8 -left-12 w-56 aspect-square rounded-3xl overflow-hidden border-4 border-primary shadow-luxury"
            >
              <img src={asset('/19.jpeg')} alt="" className="w-full h-full object-cover" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="hidden md:block absolute -top-4 -right-4 w-40 aspect-square rounded-2xl overflow-hidden border-4 border-primary shadow-luxury"
            >
              <img src={asset('/8.jpeg')} alt="" className="w-full h-full object-cover" />
            </motion.div>
          </div>

          <div className="md:hidden grid grid-cols-2 gap-3 -mt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-square rounded-2xl overflow-hidden border-2 border-primary shadow-luxury"
            >
              <img src={asset('/19.jpeg')} alt="Houseboat detail" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="aspect-square rounded-2xl overflow-hidden border-2 border-primary shadow-luxury"
            >
              <img src={asset('/8.jpeg')} alt="Romantic shikara" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HouseboatShowcase;
