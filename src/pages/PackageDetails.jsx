import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Star, Check, X, ChevronDown, BedDouble, Car, Utensils, Camera, MessageCircle, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import InquiryForm from '../components/InquiryForm';
import SectionTitle from '../components/SectionTitle';
import PackageCard from '../components/PackageCard';
import { getPackageBySlug, packages } from '../data/packages';
import { quickWhatsApp, callNow } from '../utils/whatsapp';

const PackageDetails = () => {
  const { slug } = useParams();
  const pkg = getPackageBySlug(slug);
  const [openFaq, setOpenFaq] = useState(0);

  if (!pkg) return <Navigate to="/packages" replace />;

  const formatPrice = (n) => '₹' + n.toLocaleString('en-IN');

  const overviewItems = [
    { icon: Clock, label: 'Duration', value: pkg.duration },
    { icon: MapPin, label: 'Destinations', value: pkg.location },
    { icon: BedDouble, label: 'Accommodation', value: pkg.accommodation },
    { icon: Car, label: 'Transport', value: pkg.transport },
    { icon: Utensils, label: 'Meals', value: pkg.meals },
    { icon: Camera, label: 'Sightseeing', value: pkg.sightseeing },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pkg.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const related = packages.filter((p) => p.id !== pkg.id).slice(0, 3);

  return (
    <>
      <SEO
        title={pkg.title}
        path={`/packages/${pkg.slug}`}
        description={`${pkg.title} — ${pkg.duration} Kashmir tour covering ${pkg.location}. Starting from ${formatPrice(pkg.price)}. ${pkg.highlights.join(', ')}.`}
        image={pkg.cover}
        schema={faqSchema}
      />

      <section className="relative h-[70vh] min-h-[520px] overflow-hidden">
        <img src={pkg.cover} alt={pkg.title} className="absolute inset-0 w-full h-full object-cover animate-slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-primary" />
        <div className="container-luxury relative z-10 h-full flex flex-col justify-end pb-14">
          <Link to="/packages" className="text-xs text-softgray hover:text-gold inline-flex items-center gap-2 mb-4 uppercase tracking-[0.3em]">
            ← All Packages
          </Link>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="badge-gold">{pkg.category}</span>
            <span className="glass rounded-full px-3 py-1 inline-flex items-center gap-1.5 text-xs">
              <Star className="w-3.5 h-3.5 text-gold fill-gold" /> {pkg.rating} • {pkg.reviews} reviews
            </span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="heading-display text-snow max-w-4xl text-balance"
          >
            {pkg.title}
          </motion.h1>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-softgray">
            <span className="inline-flex items-center gap-2"><Clock className="w-4 h-4 text-gold" /> {pkg.duration}</span>
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-gold" /> {pkg.location}</span>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-16">
            <div>
              <SectionTitle eyebrow="Overview" title="What's included in this journey" align="left" />
              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {overviewItems.map((o) => (
                  <div key={o.label} className="card-luxury p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 grid place-items-center shrink-0">
                      <o.icon className="w-4 h-4 text-gold" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.2em] text-softgray mb-1">{o.label}</div>
                      <div className="text-sm text-snow">{o.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionTitle eyebrow="Day by Day" title="Your Itinerary" align="left" />
              <div className="mt-10 relative">
                <div className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-gold/60 via-gold/20 to-transparent" />
                <div className="space-y-6">
                  {pkg.itinerary.map((d, i) => (
                    <motion.div
                      key={d.day}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className="relative pl-14 md:pl-20"
                    >
                      <div className="absolute left-0 top-0 w-9 h-9 md:w-12 md:h-12 rounded-full bg-gold-gradient text-primary grid place-items-center font-display text-sm md:text-base shadow-gold-glow">
                        D{d.day}
                      </div>
                      <div className="card-luxury p-6">
                        <h3 className="font-display text-xl md:text-2xl text-snow mb-2">{d.title}</h3>
                        <p className="text-sm text-softgray leading-relaxed">{d.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <SectionTitle eyebrow="The Fine Print" title="Inclusions & Exclusions" align="left" />
              <div className="mt-10 grid md:grid-cols-2 gap-6">
                <div className="card-luxury p-7">
                  <div className="font-display text-xl text-snow mb-4 inline-flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 grid place-items-center text-xs">✓</span>
                    Included
                  </div>
                  <ul className="space-y-3">
                    {pkg.inclusions.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-sm text-softgray">
                        <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card-luxury p-7">
                  <div className="font-display text-xl text-snow mb-4 inline-flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-red-500/20 text-red-400 grid place-items-center text-xs">✕</span>
                    Excluded
                  </div>
                  <ul className="space-y-3">
                    {pkg.exclusions.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-sm text-softgray">
                        <X className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle eyebrow="Through Our Lens" title="Gallery" align="left" />
              <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {pkg.gallery.map((src, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className={`relative overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 row-span-2 aspect-[4/5]' : 'aspect-square'}`}
                  >
                    <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <SectionTitle eyebrow="Questions" title="Frequently Asked" align="left" />
              <div className="mt-10 space-y-3">
                {pkg.faqs.map((f, i) => (
                  <div key={i} className="card-luxury overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      className="w-full text-left p-6 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                    >
                      <span className="font-display text-lg text-snow">{f.q}</span>
                      <ChevronDown className={`w-5 h-5 text-gold shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 text-sm text-softgray leading-relaxed">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-1 lg:sticky lg:top-28 self-start space-y-6">
            <div className="card-luxury p-7">
              <div className="text-[10px] uppercase tracking-[0.2em] text-softgray">Starting from</div>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="font-display text-4xl text-gold-gradient">{formatPrice(pkg.price)}</span>
                {pkg.originalPrice && (
                  <span className="text-sm text-softgray line-through">{formatPrice(pkg.originalPrice)}</span>
                )}
              </div>
              <div className="text-xs text-softgray mb-6">per person on twin share</div>
              <div className="flex gap-2 mb-6">
                <button onClick={() => quickWhatsApp(`Hi, I'd like to book the "${pkg.title}" (${pkg.duration}).`)} className="btn-primary flex-1 justify-center !text-xs">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </button>
                <button onClick={callNow} className="btn-outline flex-1 justify-center !text-xs">
                  <Phone className="w-4 h-4" /> Call
                </button>
              </div>
              <div className="pt-6 border-t border-white/10 space-y-2 text-xs text-softgray">
                <div className="flex justify-between"><span>Trip length</span><span className="text-snow">{pkg.duration}</span></div>
                <div className="flex justify-between"><span>Rating</span><span className="text-snow">★ {pkg.rating}</span></div>
                <div className="flex justify-between"><span>Customizable</span><span className="text-snow">Yes</span></div>
                <div className="flex justify-between"><span>Group size</span><span className="text-snow">Any</span></div>
              </div>
            </div>

            <InquiryForm compact defaultPackage={pkg.title} title="Inquire About This Package" />
          </aside>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
        <div className="container-luxury">
          <SectionTitle eyebrow="You may also love" title="More Journeys to Explore" />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {related.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PackageDetails;
