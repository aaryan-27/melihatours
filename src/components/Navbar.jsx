import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { useScrolled } from '../hooks/useScrolled';
import { useScrollLock } from '../hooks/useScrollLock';
import { BRAND, quickWhatsApp, callNow } from '../utils/whatsapp';
import logo from '../assets/logo.png';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/packages', label: 'Packages' },
  { to: '/houseboats', label: 'Houseboats' },
  { to: '/car-rental', label: 'Car Rental' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(40);
  const location = useLocation();
  useScrollLock(open);

  const onHome = location.pathname === '/';

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 bg-white/95 backdrop-blur-xl border-b border-primary/10 ${
          scrolled || !onHome ? 'py-2.5 shadow-[0_4px_24px_rgba(8,17,32,0.06)]' : 'py-4'
        }`}
      >
        <div className="container-luxury flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gold/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img src={logo} alt="Meliha Tour & Travels" className="relative h-12 md:h-14 w-auto object-contain" />
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="font-display text-xl md:text-2xl text-primary tracking-wide">Meliha</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold-dark">Tour & Travels</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 flex-nowrap">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `relative px-2.5 xl:px-3.5 py-2 text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-300 ${
                    isActive ? 'text-gold-dark' : 'text-primary/75 hover:text-gold-dark'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{l.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-2.5 right-2.5 xl:left-3 xl:right-3 bottom-1 h-0.5 rounded-full bg-gold-gradient"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={callNow}
              className="hidden md:inline-flex items-center gap-2 text-sm text-primary/80 hover:text-gold-dark transition-colors"
              aria-label="Call us"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">{BRAND.phoneFormatted}</span>
            </button>
            <button
              onClick={() => quickWhatsApp()}
              className="hidden md:inline-flex btn-primary !py-2.5 !px-5 !text-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Inquire</span>
            </button>
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden p-2 text-primary hover:text-gold-dark transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] lg:hidden bg-primary/95 backdrop-blur-2xl flex flex-col"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_55%)] pointer-events-none" />
            <div className="relative container-luxury flex items-center justify-between py-5 border-b border-white/10">
              <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
                <span className="relative grid place-items-center w-14 h-14 rounded-full bg-white/95 backdrop-blur shadow-luxury">
                  <img src={logo} alt="" className="h-11 w-auto" />
                </span>
                <div className="leading-tight">
                  <div className="font-display text-xl text-snow">Meliha</div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Tour & Travels</div>
                </div>
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="p-2 bg-transparent border-0 text-snow hover:text-gold active:text-gold transition-colors outline-none focus:outline-none"
                style={{ WebkitTapHighlightColor: 'transparent', WebkitAppearance: 'none' }}
              >
                <X className="w-7 h-7" />
              </button>
            </div>
            <nav className="relative flex-1 flex flex-col justify-center container-luxury">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                >
                  <NavLink
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-4 font-display text-3xl border-b border-white/10 ${
                        isActive ? 'text-gold' : 'text-snow hover:text-gold'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="relative container-luxury py-8 grid grid-cols-2 gap-3 border-t border-white/10">
              <button onClick={callNow} className="btn-outline justify-center">
                <Phone className="w-4 h-4" /> Call
              </button>
              <button onClick={() => quickWhatsApp()} className="btn-primary justify-center">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
