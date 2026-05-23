import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, Compass } from 'lucide-react';
import SEO from '../components/SEO';
import { asset } from '../utils/asset';

const NotFound = () => {
  return (
    <>
      <SEO title="Page Not Found" path="/404" />
      <section className="min-h-[100vh] grid place-items-center relative overflow-hidden pt-24 pb-32">
        <img src={asset('/1.jpeg')} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/80 to-primary" />
        <div className="container-luxury relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="font-display text-[10rem] md:text-[16rem] leading-none text-gold-gradient">404</div>
            <h1 className="heading-xl text-snow mt-4">Lost in the valley?</h1>
            <p className="text-softgray mt-4 max-w-md mx-auto">The page you're looking for has wandered off. Let's get you back to familiar paths.</p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link to="/" className="btn-primary"><Home className="w-4 h-4" /> Go Home</Link>
              <Link to="/packages" className="btn-outline"><Compass className="w-4 h-4" /> Browse Packages</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
