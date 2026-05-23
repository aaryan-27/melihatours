import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { destinations } from '../data/destinations';

const PopularDestinations = () => {
  return (
    <section className="section-padding relative">
      <div className="container-luxury">
        <SectionTitle
          eyebrow="Where We Go"
          title="Iconic Destinations of Kashmir"
          subtitle="Each valley carries a story — sip kahwa with locals, walk through saffron fields, and stand where emperors once stood."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
          {destinations.map((d, i) => {
            const tall = i === 0 || i === 3;
            return (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className={`group relative overflow-hidden rounded-2xl ${tall ? 'md:row-span-2 min-h-[400px] md:min-h-[600px]' : 'min-h-[300px] md:min-h-[290px]'}`}
              >
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-luxury/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative h-full flex flex-col justify-end p-7">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold mb-2 opacity-90">{d.tagline}</div>
                  <h3 className="font-display text-3xl md:text-4xl text-snow mb-3">{d.name}</h3>
                  <p className="text-sm text-softgray max-w-md opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500">
                    {d.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {d.highlights.slice(0, 2).map((h) => (
                        <span key={h} className="text-[10px] px-2.5 py-1 rounded-full bg-white/10 backdrop-blur border border-white/15 text-snow/90">
                          {h}
                        </span>
                      ))}
                    </div>
                    <Link to="/packages" aria-label={`Explore ${d.name}`}
                      className="w-10 h-10 rounded-full bg-gold-gradient text-primary grid place-items-center opacity-90 group-hover:scale-110 transition-transform">
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
