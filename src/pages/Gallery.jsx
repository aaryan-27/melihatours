import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { galleryImages, galleryCategories } from '../data/gallery';
import { asset } from '../utils/asset';

const Gallery = () => {
  const [active, setActive] = useState('all');
  const [openIdx, setOpenIdx] = useState(-1);

  const filtered = useMemo(
    () => (active === 'all' ? galleryImages : galleryImages.filter((i) => i.category === active)),
    [active]
  );

  const open = (i) => setOpenIdx(i);
  const close = () => setOpenIdx(-1);
  const prev = () => setOpenIdx((i) => (i - 1 + filtered.length) % filtered.length);
  const next = () => setOpenIdx((i) => (i + 1) % filtered.length);

  return (
    <>
      <SEO title="Photo Gallery" path="/gallery" description="A visual journey through Kashmir — snow, houseboats, mountains, honeymoons and adventures captured by Meliha Tour & Travels." />
      <PageHero
        eyebrow="Gallery"
        title="A visual diary of Kashmir"
        subtitle="Through the lens of locals and travelers — every shade, every season, every story."
        image={asset('/1.jpeg')}
        height="short"
      />

      <section className="section-padding">
        <div className="container-luxury">
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {galleryCategories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2.5 rounded-full text-sm capitalize transition-all duration-300 ${
                  active === c
                    ? 'bg-gold-gradient text-primary font-semibold shadow-gold-glow'
                    : 'glass-dark text-snow/85 hover:border-gold/40'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
          >
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.button
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => open(i)}
                  className={`group relative overflow-hidden rounded-2xl ${img.tall ? 'row-span-2 aspect-[3/5]' : 'aspect-square'}`}
                >
                  <img src={img.src} alt={img.caption} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <div className="font-display text-snow text-base md:text-lg leading-tight">{img.caption}</div>
                    <div className="text-[10px] text-gold uppercase tracking-[0.2em] mt-1 capitalize">{img.category}</div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {openIdx >= 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-primary/95 backdrop-blur-xl grid place-items-center p-4"
            onClick={close}
          >
            <button className="absolute top-5 right-5 w-12 h-12 rounded-full glass grid place-items-center text-snow hover:text-gold" onClick={close} aria-label="Close">
              <X className="w-5 h-5" />
            </button>
            <button className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass grid place-items-center text-snow hover:text-gold" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass grid place-items-center text-snow hover:text-gold" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">
              <ChevronRight className="w-5 h-5" />
            </button>
            <motion.div
              key={openIdx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={filtered[openIdx].src} alt={filtered[openIdx].caption} className="w-full max-h-[78vh] object-contain rounded-2xl" />
              <div className="text-center mt-4">
                <div className="font-display text-2xl text-snow">{filtered[openIdx].caption}</div>
                <div className="text-xs text-gold uppercase tracking-[0.2em] mt-1 capitalize">{filtered[openIdx].category}</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
