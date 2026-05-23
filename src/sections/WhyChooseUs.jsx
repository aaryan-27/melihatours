import { motion } from 'framer-motion';
import { Compass, BedDouble, Wand2, ShieldCheck, BadgeIndianRupee, Sparkles } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const features = [
  { icon: Compass, title: 'Local Expertise', text: 'Born-and-raised Kashmiri guides who know every hidden meadow.' },
  { icon: BedDouble, title: 'Premium Hotels', text: 'Curated 4★ and 5★ stays from Dal Lake houseboats to alpine resorts.' },
  { icon: Wand2, title: 'Custom Itineraries', text: 'No copy-paste packages. Every journey is built around you.' },
  { icon: ShieldCheck, title: 'Safe Travel', text: 'Verified vehicles, vetted partners and 24/7 ground support.' },
  { icon: BadgeIndianRupee, title: 'Honest Pricing', text: 'Transparent inclusions. No surprise add-ons. Ever.' },
  { icon: Sparkles, title: 'Luxury Experiences', text: 'Candlelight dinners, private shikara rides, spa evenings.' },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,94,85,0.18),transparent_60%)] -z-10" />
      <div className="container-luxury">
        <SectionTitle
          eyebrow="Why Travel with Meliha"
          title="A Different Kind of Luxury"
          subtitle="We are not a travel website. We are a small team of Kashmiris who shape every detail of your journey by hand."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative glass-dark rounded-2xl p-8 hover:border-gold/40 transition-all"
            >
              <div className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-14 h-14 rounded-2xl bg-gold/10 border border-gold/30 grid place-items-center mb-6 group-hover:bg-gold-gradient group-hover:text-primary transition-all duration-500">
                <f.icon className="w-6 h-6 text-gold group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-display text-2xl text-snow mb-3">{f.title}</h3>
              <p className="text-sm text-softgray leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
