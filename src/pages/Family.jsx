import { motion } from 'framer-motion';
import { ShieldCheck, Baby, BedDouble, Utensils, Mountain, Camera } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import PackageCard from '../components/PackageCard';
import InquiryForm from '../components/InquiryForm';
import { getPackagesByCategory } from '../data/packages';
import CTABanner from '../sections/CTABanner';
import { asset } from '../utils/asset';

const benefits = [
  { icon: ShieldCheck, title: '100% Safe Travel', text: 'Verified vehicles, vetted drivers and 24/7 ground support.' },
  { icon: Baby, title: 'Kid-Friendly Planning', text: 'Snow play, pony rides, easy walking trails. Built around little ones.' },
  { icon: BedDouble, title: 'Family Rooms & Houseboats', text: 'Connected rooms, extra beds, peaceful properties.' },
  { icon: Utensils, title: 'Diet-Aware Menus', text: 'Veg, Jain, low-spice and elderly-friendly options handled.' },
  { icon: Mountain, title: 'Gentle Itineraries', text: 'No rushing. We build in rest days for grandparents.' },
  { icon: Camera, title: 'Family Photoshoot', text: 'Capture your trip with a private Kashmir photographer.' },
];

const Family = () => {
  const pkgs = getPackagesByCategory('family');
  return (
    <>
      <SEO title="Kashmir Family Tour Packages" path="/family" description="Safe, comfortable, fun-filled family tours of Kashmir — built for kids, parents and grandparents." />
      <PageHero
        eyebrow="Family Trips"
        title="Memories you'll talk about for years"
        subtitle="From toddlers to grandparents — comfortable, safe and joyful trips made for the whole family."
        image={asset('/10.jpeg')}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Why Family Travelers Love Meliha" title="Comfort, Safety & Joy — In Every Detail" />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-luxury p-7"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-luxury/20 border border-emerald-luxury/40 grid place-items-center mb-5">
                  <b.icon className="w-5 h-5 text-emerald-300" />
                </div>
                <h3 className="font-display text-xl text-snow mb-2">{b.title}</h3>
                <p className="text-sm text-softgray leading-relaxed">{b.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Family Packages" title="Trips Designed Around Your Family" />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pkgs.map((p) => <PackageCard key={p.id} pkg={p} />)}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury grid lg:grid-cols-2 gap-12 items-center">
          <InquiryForm title="Plan Our Family Trip" />
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative aspect-[4/5] rounded-3xl overflow-hidden">
            <img src={asset('/10.jpeg')} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default Family;
