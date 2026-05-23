import { motion } from 'framer-motion';
import { Users, Briefcase, Snowflake, MessageCircle, Check } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import { cars } from '../data/cars';
import { quickWhatsApp } from '../utils/whatsapp';
import CTABanner from '../sections/CTABanner';

const features = [
  { icon: Check, title: 'Verified Drivers', text: 'Local, English-speaking, experienced drivers.' },
  { icon: Snowflake, title: 'Snow Ready', text: 'All vehicles equipped for Kashmir conditions.' },
  { icon: Briefcase, title: 'Airport Pickup', text: 'Seamless airport transfers included on request.' },
  { icon: Users, title: 'Group Sizes', text: 'From sedans to 26-seater coaches.' },
];

const CarRental = () => {
  const formatPrice = (n) => '₹' + n.toLocaleString('en-IN');
  return (
    <>
      <SEO title="Kashmir Cab & Car Rental" path="/car-rental" description="Private SUVs, sedans and tempo travelers for Kashmir trips — verified drivers, snow-ready vehicles, transparent rates." />
      <PageHero
        eyebrow="Car Rental"
        title="Private cabs for every kind of Kashmir journey"
        subtitle="Hand-picked SUVs, sedans and tempo travelers — each with a verified local driver who knows the roads by heart."
        image="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2000&q=85"
        height="short"
      />

      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="card-luxury p-6 text-center"
              >
                <f.icon className="w-7 h-7 text-gold mx-auto mb-3" />
                <h4 className="font-display text-lg text-snow mb-1">{f.title}</h4>
                <p className="text-xs text-softgray">{f.text}</p>
              </motion.div>
            ))}
          </div>

          <SectionTitle eyebrow="Our Fleet" title="Choose Your Vehicle" />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                className="card-luxury overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={c.image} alt={c.name} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="badge-gold w-fit mb-3 !text-[10px]">{c.type}</div>
                  <h3 className="font-display text-2xl text-snow mb-3">{c.name}</h3>
                  <p className="text-xs text-softgray mb-4 italic">Ideal for: {c.ideal}</p>
                  <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
                    <div className="glass rounded-lg px-3 py-2">
                      <div className="text-softgray text-[10px]">Seats</div>
                      <div className="text-snow">{c.seats}</div>
                    </div>
                    <div className="glass rounded-lg px-3 py-2">
                      <div className="text-softgray text-[10px]">Luggage</div>
                      <div className="text-snow">{c.luggage}</div>
                    </div>
                  </div>
                  <ul className="space-y-1.5 mb-6 flex-1">
                    {c.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-softgray">
                        <span className="w-1 h-1 rounded-full bg-gold" /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-softgray">From</div>
                      <div className="font-display text-xl text-gold">{formatPrice(c.pricePerDay)}<span className="text-xs text-softgray font-body">/day</span></div>
                    </div>
                    <button onClick={() => quickWhatsApp(`Hi, I'd like to book a ${c.name} (${c.type}). Please share availability.`)}
                      className="w-10 h-10 grid place-items-center rounded-full bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500 hover:text-white transition-all">
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default CarRental;
