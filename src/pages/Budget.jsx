import { motion } from 'framer-motion';
import { Check, Tag, Wallet, Smile, ShieldCheck, MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import PackageCard from '../components/PackageCard';
import InquiryForm from '../components/InquiryForm';
import { getPackagesByCategory } from '../data/packages';
import CTABanner from '../sections/CTABanner';
import { asset } from '../utils/asset';

const promises = [
  { icon: Tag, title: 'Transparent Pricing', text: 'Every rupee accounted for. No hidden fees, ever.' },
  { icon: Wallet, title: 'Best Value Hotels', text: 'Curated 3★ comfort properties at honest rates.' },
  { icon: ShieldCheck, title: 'Same Local Care', text: 'Budget doesn\'t mean lesser — same Meliha standard.' },
  { icon: MapPin, title: 'All Major Sights', text: 'Srinagar, Gulmarg, Pahalgam — covered comfortably.' },
  { icon: Smile, title: 'Honest Inclusions', text: 'What you see is exactly what you get.' },
  { icon: Check, title: 'Flexible Add-ons', text: 'Upgrade rooms, add nights, customize freely.' },
];

const Budget = () => {
  const pkgs = getPackagesByCategory('budget');
  return (
    <>
      <SEO title="Budget Kashmir Tour Packages" path="/budget" description="Affordable, transparent Kashmir tour packages — honest pricing, comfortable stays, all major destinations covered." />
      <PageHero
        eyebrow="Budget Tours"
        title="Beautiful Kashmir. Honest Prices."
        subtitle="A premium experience doesn't always need a premium price. These trips are built for travelers who want every rupee to work."
        image={asset('/11.jpeg')}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Our Budget Promise" title="Affordable. Honest. Curated." />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {promises.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-luxury p-7"
              >
                <div className="w-12 h-12 rounded-2xl bg-gold/10 border border-gold/30 grid place-items-center mb-5">
                  <p.icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display text-xl text-snow mb-2">{p.title}</h3>
                <p className="text-sm text-softgray leading-relaxed">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Budget Friendly" title="Affordable Kashmir Packages" />
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pkgs.map((p) => <PackageCard key={p.id} pkg={p} />)}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative aspect-[4/5] rounded-3xl overflow-hidden">
            <img src={asset('/11.jpeg')} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
          </motion.div>
          <InquiryForm title="Plan My Budget Trip" />
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default Budget;
