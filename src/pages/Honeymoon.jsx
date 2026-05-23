import { motion } from 'framer-motion';
import { Heart, Wine, Sparkles, Moon, Camera, Flower2 } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import PackageCard from '../components/PackageCard';
import InquiryForm from '../components/InquiryForm';
import { getPackagesByCategory } from '../data/packages';
import CTABanner from '../sections/CTABanner';
import { asset } from '../utils/asset';

const experiences = [
  { icon: Wine, title: 'Candlelight Dinner', text: 'A private candlelit dinner on a houseboat or beneath the deodars.' },
  { icon: Moon, title: 'Sunset Shikara Rides', text: 'Drift through golden hour on Dal Lake — just the two of you.' },
  { icon: Flower2, title: 'Petal-Decorated Suites', text: 'Walk in to fragrance, flower trails and chilled champagne.' },
  { icon: Sparkles, title: 'Couple Spa Session', text: 'Kashmiri herbal therapies in candlelit suites.' },
  { icon: Camera, title: 'Photographer for a Day', text: 'A private photographer in Pahalgam or Gulmarg.' },
  { icon: Heart, title: 'Saffron Field Visit', text: 'Walk together through the only saffron fields in India.' },
];

const Honeymoon = () => {
  const pkgs = getPackagesByCategory('honeymoon');
  return (
    <>
      <SEO title="Kashmir Honeymoon Packages" path="/honeymoon" description="Romantic Kashmir honeymoon packages — luxury houseboats, candlelight dinners, private shikara rides and curated couple experiences." keywords="Kashmir honeymoon, romantic Kashmir trip, honeymoon packages Kashmir, Dal Lake honeymoon" />
      <PageHero
        eyebrow="Honeymoon Tours"
        title="Begin forever in the valley of love"
        subtitle="Soft snow, golden sunsets, candlelit suites and a thousand little moments to make your own."
        image={asset('/8.jpeg')}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Crafted for Two" title="Romantic Experiences Curated for Couples" subtitle="Every honeymoon is hand-shaped around your story. These are the moments our newlyweds remember most." />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {experiences.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="card-luxury p-7 group"
              >
                <div className="w-12 h-12 rounded-full bg-pink-500/10 border border-pink-500/30 grid place-items-center mb-5 group-hover:bg-pink-500/20 transition-colors">
                  <e.icon className="w-5 h-5 text-pink-300" />
                </div>
                <h3 className="font-display text-xl text-snow mb-2">{e.title}</h3>
                <p className="text-sm text-softgray leading-relaxed">{e.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Honeymoon Packages" title="Curated Just for You" />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pkgs.map((p) => <PackageCard key={p.id} pkg={p} />)}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative aspect-[4/5] rounded-3xl overflow-hidden">
            <img src={asset('/7.jpeg')} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-8 right-8 w-16 h-16 rounded-full bg-pink-500/30 backdrop-blur-xl grid place-items-center">
              <Heart className="w-7 h-7 text-pink-200 fill-pink-300" />
            </motion.div>
          </motion.div>
          <InquiryForm title="Plan Our Honeymoon" />
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default Honeymoon;
