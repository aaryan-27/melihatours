import { motion } from 'framer-motion';
import { Crown, Plane, Sparkles, Coffee, Gem, BedDouble } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import PackageCard from '../components/PackageCard';
import InquiryForm from '../components/InquiryForm';
import { getPackagesByCategory } from '../data/packages';
import CTABanner from '../sections/CTABanner';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { asset } from '../utils/asset';

const offerings = [
  { icon: BedDouble, title: '5★ Resort Stays', text: 'Khyber, Vivanta, The Lalit Grand Palace and beyond.' },
  { icon: Plane, title: 'Helicopter Transfers', text: 'On-request scenic transfers to Pahalgam, Gulmarg & Sonmarg.' },
  { icon: Gem, title: 'Heritage Houseboats', text: 'Walnut-carved suites, brass interiors, private chefs.' },
  { icon: Crown, title: 'Personal Concierge', text: 'One traveler, one curator — dedicated to your every preference.' },
  { icon: Coffee, title: 'Private Wazwan Dinners', text: 'A 36-course royal feast in heritage venues.' },
  { icon: Sparkles, title: 'Bespoke Experiences', text: 'Pashmina ateliers, saffron harvests, candlelight cruises.' },
];

const Luxury = () => {
  const pkgs = getPackagesByCategory('luxury');
  return (
    <>
      <SEO title="Luxury Kashmir Tours" path="/luxury" description="Bespoke luxury Kashmir vacations — 5 star resorts, heritage houseboats, helicopter transfers and private guides." />

      <section className="relative h-[80vh] min-h-[560px] overflow-hidden flex items-end">
        <img src={asset('/1.jpeg')} alt="" className="absolute inset-0 w-full h-full object-cover animate-slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/30 to-primary" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(212,175,55,0.3),transparent_50%)]" />
        <div className="container-luxury relative z-10 pb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="badge-gold mb-6">
            <Crown className="w-3 h-3" /> The Luxury Wing
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="heading-display text-snow max-w-5xl text-balance">
            For travelers who want <span className="text-gold-gradient italic">nothing less than extraordinary</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-6 text-lg text-softgray max-w-2xl">
            Helicopter transfers, heritage suites, private chefs and personal concierges — Kashmir at its most refined.
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-primary via-secondary to-primary">
        <div className="container-luxury">
          <SectionTitle eyebrow="The Meliha Luxury Standard" title="Every Detail. Every Indulgence." />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {offerings.map((o, i) => (
              <motion.div
                key={o.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative card-luxury p-8 border-gold/20 hover:!border-gold/60 group"
              >
                <div className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />
                <div className="w-14 h-14 rounded-2xl bg-gold-gradient text-primary grid place-items-center mb-6 shadow-gold-glow">
                  <o.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl text-snow mb-3">{o.title}</h3>
                <p className="text-sm text-softgray leading-relaxed">{o.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Signature Packages" title="Our Luxury Journeys" />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pkgs.map((p) => <PackageCard key={p.id} pkg={p} />)}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle eyebrow="Speak to a Concierge" title="Tailor a Journey That's Yours Alone" align="left" subtitle="From the suite layout to the saffron in your kahwa — we build it precisely as you wish." />
            <Link to="/contact" className="btn-primary mt-8 group">
              Begin the Conversation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <InquiryForm title="Bespoke Luxury Inquiry" />
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default Luxury;
