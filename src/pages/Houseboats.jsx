import { motion } from 'framer-motion';
import { Check, Anchor, Coffee, Wifi, Heart, Music, ArrowUpRight, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import InquiryForm from '../components/InquiryForm';
import { houseboats } from '../data/houseboats';
import { quickWhatsApp } from '../utils/whatsapp';
import CTABanner from '../sections/CTABanner';
import { asset } from '../utils/asset';

const amenities = [
  { icon: Anchor, label: 'Private Dock' },
  { icon: Coffee, label: 'In-house Chef' },
  { icon: Heart, label: 'Romantic Setup' },
  { icon: Wifi, label: 'Wifi & Heating' },
  { icon: Music, label: 'Cultural Evenings' },
  { icon: Check, label: 'Daily Housekeeping' },
];

const Houseboats = () => {
  const formatPrice = (n) => '₹' + n.toLocaleString('en-IN');
  return (
    <>
      <SEO title="Kashmir Houseboat Booking" path="/houseboats" description="Book luxury Dal Lake houseboats — heritage walnut interiors, premium suites, private decks and traditional Kashmiri hospitality." />
      <PageHero
        eyebrow="Houseboats"
        title="Sleep on water, wake in a postcard"
        subtitle="A floating Kashmir tradition — heritage suites carved from walnut, lit by brass lanterns, perfumed by saffron."
        image={asset('/7.jpeg')}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Onboard Amenities" title="A Standard Built for Royalty" />
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {amenities.map((a, i) => (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="card-luxury p-5 text-center"
              >
                <a.icon className="w-6 h-6 text-gold mx-auto mb-3" />
                <div className="text-xs text-snow">{a.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Our Houseboats" title="Choose Your Floating Palace" />
          <div className="mt-16 space-y-12">
            {houseboats.map((h, i) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7 }}
                className={`grid lg:grid-cols-5 gap-8 items-center ${i % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''}`}
              >
                <div className="lg:col-span-3 relative aspect-[16/10] rounded-3xl overflow-hidden">
                  <img src={h.image} alt={h.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                  <div className="absolute top-5 left-5 badge-gold">{h.category}</div>
                </div>
                <div className="lg:col-span-2 space-y-5">
                  <h3 className="font-display text-3xl md:text-4xl text-snow">{h.name}</h3>
                  <p className="text-softgray leading-relaxed">{h.description}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-softgray">Rooms</div>
                      <div className="text-snow">{h.rooms}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-softgray">From</div>
                      <div className="text-gold font-display text-lg">{formatPrice(h.pricePerNight)}<span className="text-xs text-softgray font-body">/night</span></div>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {h.amenities.map((a) => (
                      <li key={a} className="flex items-start gap-2 text-xs text-softgray">
                        <Check className="w-3.5 h-3.5 text-gold mt-0.5 shrink-0" /> {a}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => quickWhatsApp(`Hi, I'd like to book "${h.name}" houseboat. Please share details.`)} className="btn-primary group">
                    Inquire on WhatsApp
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury max-w-3xl">
          <InquiryForm title="Book Your Houseboat" />
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default Houseboats;
