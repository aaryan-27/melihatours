import { motion } from 'framer-motion';

const PageHero = ({ eyebrow, title, subtitle, image, height = 'tall' }) => {
  const heightCls = height === 'tall' ? 'min-h-[60vh] md:min-h-[68vh]' : 'min-h-[48vh] md:min-h-[55vh]';
  const headingCls = height === 'tall'
    ? 'font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight'
    : 'font-display text-4xl sm:text-5xl md:text-6xl leading-[1.1] tracking-tight';

  return (
    <section className={`relative ${heightCls} flex items-end overflow-hidden`}>
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img src={image} alt="" className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/40 to-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(8,17,32,0.7))]" />

      <div className="container-luxury relative z-10 pt-16 md:pt-20 pb-14 md:pb-20">
        {eyebrow && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="badge-gold mb-5"
          >
            {eyebrow}
          </motion.div>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className={`${headingCls} text-snow max-w-4xl text-balance`}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-5 text-base md:text-lg lg:text-xl text-softgray max-w-2xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
