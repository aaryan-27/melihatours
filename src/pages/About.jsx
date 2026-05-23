import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, Award, Sparkles, Quote, Instagram } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/SectionTitle';
import CTABanner from '../sections/CTABanner';
import { BRAND } from '../utils/whatsapp';
import { asset } from '../utils/asset';

const timeline = [
  { year: '2018', title: 'A Houseboat, A Dream', text: 'Mehraj begins guiding travelers on his family\'s heritage houseboat in Dal Lake.' },
  { year: '2020', title: 'Meliha is Born', text: 'The boutique brand launches with a promise — slow, curated, intimate Kashmir.' },
  { year: '2022', title: '200+ Stories', text: 'Hundreds of honeymooners and families return home with new memories.' },
  { year: '2024', title: 'Luxury Wing Launched', text: 'Premium 5★ partnerships and signature private experiences introduced.' },
  { year: '2026', title: 'A Global Family', text: 'Welcoming travelers from over 35 countries — and counting.' },
];

const trust = [
  { icon: Users, title: 'Local Born', text: 'Born and raised on the banks of Dal Lake.' },
  { icon: Award, title: 'Verified Partners', text: 'Only the most trusted hotels, drivers and guides.' },
  { icon: Heart, title: 'Personal Touch', text: 'Every itinerary signed off by Mehraj himself.' },
  { icon: Sparkles, title: 'Curated Always', text: 'No mass-market packages. Only crafted journeys.' },
];

const gallery = [
  asset('/1.jpeg'),
  asset('/18.jpeg'),
  asset('/10.jpeg'),
  asset('/11.jpeg'),
  asset('/8.jpeg'),
  asset('/17.jpeg'),
];

const About = () => {
  return (
    <>
      <SEO title="Our Story" path="/about" description="Meet the local Kashmiri team behind Meliha Tour & Travels — born and raised in the valley, designing the most personal Kashmir journeys." />
      <PageHero
        eyebrow="Our Story"
        title="Born in Kashmir. Crafted for the world."
        subtitle="A small Kashmiri family, a heritage houseboat, and a quiet promise to show travelers the valley we love."
        image={asset('/10.jpeg')}
      />

      <section className="section-padding">
        <div className="container-luxury grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                <img src={asset('/18.jpeg')} alt="Dal Lake" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-5">
                  <Quote className="w-8 h-8 text-gold mb-2" />
                  <p className="text-snow text-sm leading-relaxed italic">"To us, Kashmir is not a destination. It is home. And we treat every traveler like a guest in our own home."</p>
                  <div className="text-xs text-gold mt-3 uppercase tracking-wider">— Mehraj Wani, Founder</div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-8">
            <SectionTitle eyebrow="Our Journey" title="From a Family Houseboat to a Global Tourism Brand" align="left" />
            <div className="space-y-5 text-softgray leading-relaxed">
              <p>Meliha Tour & Travels was born from a single, simple idea — that Kashmir deserves to be shown by Kashmiris. Not from a brochure. Not from a corporate office. But from the people who grew up watching the seasons paint the valley.</p>
              <p>Our founder Mehraj spent his earliest years on his family's heritage houseboat on Dal Lake, watching travelers arrive in awe and leave with tears in their eyes. He believed every traveler deserved that same depth — not just a sightseeing tour.</p>
              <p>Today, we curate journeys for honeymooners, families, photographers, adventurers and luxury seekers — but the heart remains the same. Slow. Intimate. Honest. Crafted.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 mt-8">
              <div className="card-luxury p-6">
                <Target className="w-8 h-8 text-gold mb-3" />
                <h3 className="font-display text-xl mb-2 text-snow">Our Mission</h3>
                <p className="text-sm text-softgray">To craft Kashmir journeys that go beyond sightseeing — touching the heart, honoring the land, and supporting the people who call it home.</p>
              </div>
              <div className="card-luxury p-6">
                <Eye className="w-8 h-8 text-gold mb-3" />
                <h3 className="font-display text-xl mb-2 text-snow">Our Vision</h3>
                <p className="text-sm text-softgray">To become the most trusted luxury Kashmir travel brand — where every itinerary feels personal and every traveler returns family.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
        <div className="container-luxury">
          <SectionTitle eyebrow="Why Travelers Trust Meliha" title="Built on Honesty. Carried by Hospitality." />
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {trust.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-luxury p-6 text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-full bg-gold/10 border border-gold/30 grid place-items-center mb-4">
                  <t.icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display text-xl text-snow mb-2">{t.title}</h3>
                <p className="text-xs text-softgray">{t.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Our Journey" title="From 2018 to Today" />
          <div className="mt-16 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent -translate-x-px" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex md:items-center gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-gold-gradient -translate-x-[5px] z-10 shadow-gold-glow" />
                  <div className="hidden md:block flex-1" />
                  <div className="ml-12 md:ml-0 flex-1">
                    <div className="card-luxury p-6">
                      <div className="text-xs text-gold uppercase tracking-[0.3em]">{item.year}</div>
                      <h3 className="font-display text-2xl text-snow mt-2 mb-2">{item.title}</h3>
                      <p className="text-sm text-softgray">{item.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden"
            >
              <img src={asset('/13.jpeg')} alt="Mehraj Wani" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/70 to-transparent" />
              <div className="absolute bottom-6 left-6 glass-gold rounded-xl px-4 py-2 text-xs uppercase tracking-[0.2em] text-gold">Founder & Curator</div>
            </motion.div>
            <div>
              <div className="badge-gold mb-6">Meet the Founder</div>
              <h2 className="heading-xl text-snow mb-6">Mehraj Wani</h2>
              <div className="space-y-4 text-softgray leading-relaxed">
                <p>Born and raised in Srinagar, Mehraj grew up between Dal Lake and the meadows of Pahalgam. After studying hospitality and traveling across India, he returned home to build the kind of travel experience he himself would want — slow, personal, beautiful.</p>
                <p>He still personally signs off on every itinerary, and is often the first voice you'll hear on a Meliha trip.</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={BRAND.instagramFounder} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Instagram className="w-4 h-4" /> Follow Mehraj
                </a>
                <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <Instagram className="w-4 h-4" /> @meliha_tour.n.travel
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-luxury">
          <SectionTitle eyebrow="Through Our Lens" title="A Visual Diary of Kashmir" />
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
            {gallery.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`relative overflow-hidden rounded-2xl ${i === 0 || i === 5 ? 'aspect-[4/5] md:row-span-2 md:aspect-auto' : 'aspect-square'}`}
              >
                <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default About;
