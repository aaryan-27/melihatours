import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Star, ArrowUpRight, MessageCircle } from 'lucide-react';
import { quickWhatsApp } from '../utils/whatsapp';

const PackageCard = ({ pkg, featured = false }) => {
  const formatPrice = (n) => '₹' + n.toLocaleString('en-IN');

  const onWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    quickWhatsApp(
      `Hi Meliha Tour & Travels, I'm interested in the "${pkg.title}" package (${pkg.duration}). Please share more details.`
    );
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="group card-luxury h-full flex flex-col"
    >
      <Link to={`/packages/${pkg.slug}`} className="relative block overflow-hidden">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={pkg.cover}
            alt={pkg.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="badge-gold !text-[10px]">{pkg.category}</span>
        </div>
        <div className="absolute top-4 right-4 glass !backdrop-blur-md rounded-full px-3 py-1.5 flex items-center gap-1 text-xs">
          <Star className="w-3.5 h-3.5 text-gold fill-gold" />
          <span className="text-snow font-medium">{pkg.rating}</span>
          <span className="text-softgray">({pkg.reviews})</span>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-display text-xl md:text-2xl text-snow leading-tight mb-2">{pkg.title}</h3>
          <div className="flex items-center gap-4 text-xs text-softgray">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gold" /> {pkg.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold" /> {pkg.location.split('•')[0].trim()}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {pkg.highlights.slice(0, 3).map((h) => (
            <span key={h} className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-softgray">
              {h}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between gap-4 pt-4 border-t border-white/5">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-softgray mb-1">Starting from</div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl text-gold">{formatPrice(pkg.price)}</span>
              {pkg.originalPrice && (
                <span className="text-xs text-softgray line-through">{formatPrice(pkg.originalPrice)}</span>
              )}
            </div>
            <div className="text-[10px] text-softgray">per person</div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onWhatsApp}
              aria-label="WhatsApp inquire"
              className="w-10 h-10 grid place-items-center rounded-full bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500 hover:text-white transition-all"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
            <Link
              to={`/packages/${pkg.slug}`}
              className="w-10 h-10 grid place-items-center rounded-full bg-gold-gradient text-primary hover:scale-110 transition-transform"
              aria-label="View details"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default PackageCard;
