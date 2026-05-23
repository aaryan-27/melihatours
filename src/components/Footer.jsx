import { Link } from 'react-router-dom';
import { Instagram, Phone, MessageCircle, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../utils/whatsapp';
import logo from '../assets/logo.png';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/packages', label: 'All Packages' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

const packageLinks = [
  { to: '/honeymoon', label: 'Honeymoon Tours' },
  { to: '/luxury', label: 'Luxury Vacations' },
  { to: '/family', label: 'Family Trips' },
  { to: '/budget', label: 'Budget Packages' },
  { to: '/houseboats', label: 'Houseboat Booking' },
  { to: '/car-rental', label: 'Cab Rentals' },
];

const Footer = () => {
  return (
    <footer className="relative mt-20 pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-luxury-gradient opacity-90 -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_50%)] -z-10" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="container-luxury">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <img src={logo} alt="Meliha" className="h-14 w-auto" />
              <div>
                <div className="font-display text-2xl text-snow">Meliha</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Tour & Travels</div>
              </div>
            </Link>
            <p className="text-softgray text-sm leading-relaxed mb-6">
              Hand-crafted Kashmir journeys by local experts — from royal honeymoons to family adventures, every detail tailored to you.
            </p>
            <div className="flex items-center gap-3">
              <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-10 h-10 grid place-items-center glass rounded-full hover:border-gold/60 hover:text-gold transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={BRAND.instagramFounder} target="_blank" rel="noopener noreferrer" aria-label="Founder Instagram"
                className="w-10 h-10 grid place-items-center glass rounded-full hover:border-gold/60 hover:text-gold transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={`tel:+91${BRAND.phone}`} aria-label="Phone"
                className="w-10 h-10 grid place-items-center glass rounded-full hover:border-gold/60 hover:text-gold transition-all">
                <Phone className="w-4 h-4" />
              </a>
              <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="w-10 h-10 grid place-items-center glass rounded-full hover:border-gold/60 hover:text-gold transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Explore</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-softgray hover:text-gold transition-colors text-sm inline-flex items-center gap-1 group">
                    {l.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Journeys</h4>
            <ul className="space-y-3">
              {packageLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-softgray hover:text-gold transition-colors text-sm inline-flex items-center gap-1 group">
                    {l.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold mb-5">Reach Us</h4>
            <ul className="space-y-4 text-sm text-softgray">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <span>{BRAND.address}</span>
              </li>
              <li>
                <a href={`tel:+91${BRAND.phone}`} className="flex items-start gap-3 hover:text-gold transition-colors">
                  <Phone className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                  <span>{BRAND.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-gold transition-colors">
                  <MessageCircle className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="flex items-start gap-3 hover:text-gold transition-colors">
                  <Mail className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-softgray/80">
          <p>© {new Date().getFullYear()} {BRAND.name}. Crafted with love in Kashmir.</p>
          <p className="flex items-center gap-2">
            <span className="gold-line !w-8" /> Premium Kashmir Tourism Since 2018
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
