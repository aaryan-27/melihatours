import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, Heart, Crown, Users, Tag, Mountain } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import PackageCard from '../components/PackageCard';
import { packages, categories } from '../data/packages';
import CTABanner from '../sections/CTABanner';
import { asset } from '../utils/asset';

const iconMap = { Compass, Heart, Crown, Users, Tag, Mountain };

const Packages = () => {
  const [active, setActive] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let result = active === 'all' ? packages : packages.filter((p) => p.category === active);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    }
    return result;
  }, [active, search]);

  return (
    <>
      <SEO title="Tour Packages" path="/packages" description="Browse all Kashmir tour packages — honeymoon, luxury, family, budget and adventure journeys curated by Meliha Tour & Travels." />
      <PageHero
        eyebrow="All Journeys"
        title="Find the Kashmir trip of your dreams"
        subtitle="Filter by mood, budget or moment. Every package is fully customizable — just say the word."
        image={asset('/1.jpeg')}
      />

      <section className="section-padding">
        <div className="container-luxury">
          <div className="flex flex-col gap-6 mb-12">
            <div className="relative max-w-2xl mx-auto w-full">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-softgray" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="search"
                placeholder="Search by destination, package or experience…"
                className="input-luxury !pl-12 !py-4 text-base"
              />
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((c) => {
                const Icon = iconMap[c.icon];
                const isActive = active === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActive(c.id)}
                    className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-all duration-300 ${
                      isActive
                        ? 'bg-gold-gradient text-primary font-semibold shadow-gold-glow'
                        : 'glass-dark text-snow/85 hover:border-gold/40'
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-sm text-softgray mb-6">
            Showing <span className="text-gold font-medium">{filtered.length}</span> journeys
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active + search}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-softgray">
              <p className="text-lg">No packages match your search. Try a different keyword or category.</p>
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
};

export default Packages;
